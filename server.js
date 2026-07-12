import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import Stripe from 'stripe';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import crypto from 'crypto';
import {
  getShippingRates,
  getShippoRates,
  createShipment,
  trackShipment,
  validateAddress,
} from './src/services/shippingService.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
const dbPath = path.join(dataDir, 'store.sqlite');

fs.mkdirSync(dataDir, { recursive: true });

// Database connection - supports both local SQLite and Turso
let db;
const isDevelopment = process.env.ENVIRONMENT !== 'production';

if (isDevelopment || !process.env.DATABASE_URL) {
  // Local SQLite for development
  db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });
  console.log('✅ Connected to local SQLite database');
} else {
  // Turso for production
  try {
    const { createClient } = await import('@libsql/client');
    const libsqlDb = createClient({
      url: process.env.DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
    
    // Wrap Turso client to match sqlite interface
    db = {
      run: async (sql, params) => {
        return await libsqlDb.execute({ sql, args: params });
      },
      get: async (sql, params) => {
        const result = await libsqlDb.execute({ sql, args: params });
        return result.rows[0];
      },
      all: async (sql, params) => {
        const result = await libsqlDb.execute({ sql, args: params });
        return result.rows;
      },
      exec: async (sql) => {
        return await libsqlDb.execute(sql);
      },
    };
    console.log('✅ Connected to Turso database');
  } catch (err) {
    console.error('Failed to connect to Turso:', err.message);
    // Fallback to local SQLite
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    console.log('⚠️  Falling back to local SQLite');
  }
}

console.log('Loading Stripe with key length:', process.env.STRIPE_SECRET_KEY ? process.env.STRIPE_SECRET_KEY.length : 0);
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2026-06-24.dahlia',
});

const mailer = (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS)
  ? nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT || 587),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  : {
      sendMail: async (mail) => {
        console.log('Email fallback - message content:', mail);
        return { accepted: [mail.to] };
      },
    };

await db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    originalPrice REAL,
    image TEXT NOT NULL,
    category TEXT NOT NULL,
    gender TEXT NOT NULL,
    isNew INTEGER NOT NULL DEFAULT 0,
    isBestseller INTEGER NOT NULL DEFAULT 0,
    isTrending INTEGER NOT NULL DEFAULT 0,
    rating REAL NOT NULL,
    reviews INTEGER NOT NULL,
    colors TEXT NOT NULL,
    sizes TEXT NOT NULL,
    description TEXT NOT NULL,
    material TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    name TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    image TEXT NOT NULL,
    alt TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    rating INTEGER NOT NULL,
    date TEXT NOT NULL,
    text TEXT NOT NULL,
    product TEXT NOT NULL,
    verified INTEGER NOT NULL,
    avatar TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    wishlist TEXT NOT NULL,
    notifyDeals INTEGER NOT NULL DEFAULT 1,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer'
  );
`);

const existingUserColumns = await db.all("PRAGMA table_info(users)");
const existingColumnNames = existingUserColumns.map((column) => column.name);
if (!existingColumnNames.includes('password')) {
  await db.run('ALTER TABLE users ADD COLUMN password TEXT');
}
if (!existingColumnNames.includes('role')) {
  await db.run("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'customer'");
}
await db.run("UPDATE users SET role = 'customer' WHERE role IS NULL");
await db.run("UPDATE users SET password = ? WHERE password IS NULL OR password = ''", hashPassword('password'));

await db.exec(`
  CREATE TABLE IF NOT EXISTS carts (
    id INTEGER PRIMARY KEY,
    userId INTEGER NOT NULL,
    items TEXT NOT NULL,
    updatedAt TEXT NOT NULL,
    UNIQUE(userId)
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    orderNumber TEXT NOT NULL,
    userId INTEGER NOT NULL,
    status TEXT NOT NULL,
    total REAL NOT NULL,
    shipping REAL NOT NULL,
    shippingMethod TEXT,
    shippingMethodName TEXT,
    items TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS deals (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    createdAt TEXT NOT NULL
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS shipments (
    id INTEGER PRIMARY KEY,
    orderId INTEGER NOT NULL,
    orderNumber TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    carrier TEXT NOT NULL,
    service TEXT NOT NULL,
    trackingNumber TEXT,
    labelUrl TEXT,
    estimatedDelivery TEXT,
    actualDelivery TEXT,
    weight REAL,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL,
    FOREIGN KEY(orderId) REFERENCES orders(id)
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS tracking_events (
    id INTEGER PRIMARY KEY,
    shipmentId INTEGER NOT NULL,
    timestamp TEXT NOT NULL,
    status TEXT NOT NULL,
    location TEXT,
    details TEXT,
    createdAt TEXT NOT NULL,
    FOREIGN KEY(shipmentId) REFERENCES shipments(id)
  );
`);

await db.exec(`
  CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY,
    userId INTEGER NOT NULL,
    name TEXT NOT NULL,
    street1 TEXT NOT NULL,
    street2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    zip TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT 'US',
    isDefault INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL,
    FOREIGN KEY(userId) REFERENCES users(id)
  );
`);

const products = [
  {
    id: 1,
    name: "Structured Linen Blazer",
    price: 485,
    image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format",
    category: "Blazers",
    gender: "Women",
    isNew: true,
    isTrending: true,
    rating: 4.8,
    reviews: 127,
    colors: ["#111111", "#D4C5B0", "#8B7355"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A modern take on the classic blazer, crafted from premium European linen with a relaxed yet structured silhouette. Features subtle peak lapels and a single-button closure that balances tailored precision with effortless ease.",
    material: "100% European Linen",
  },
  {
    id: 2,
    name: "Cashmere Ribbed Turtleneck",
    price: 320,
    image: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format",
    category: "Knitwear",
    gender: "Women",
    isBestseller: true,
    rating: 4.9,
    reviews: 89,
    colors: ["#F5F3F0", "#111111", "#C4A882"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Luxuriously soft Grade-A Mongolian cashmere in a timeless ribbed construction. The elevated turtleneck creates a sleek, polished silhouette that transitions seamlessly from day to evening.",
    material: "100% Grade-A Mongolian Cashmere",
  },
  {
    id: 3,
    name: "Wide-Leg Wool Trousers",
    price: 275,
    originalPrice: 395,
    image: "https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format",
    category: "Trousers",
    gender: "Women",
    isBestseller: true,
    rating: 4.7,
    reviews: 54,
    colors: ["#111111", "#6B6B6B", "#D4C5B0"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Impeccably tailored wide-leg trousers in a premium Italian wool blend. High-rise with pressed front creases, side pockets, and a concealed zip closure for a refined, uninterrupted line.",
    material: "72% Wool, 28% Polyester",
  },
  {
    id: 4,
    name: "Silk Slip Midi Dress",
    price: 595,
    image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format",
    category: "Dresses",
    gender: "Women",
    isNew: true,
    isTrending: true,
    rating: 4.9,
    reviews: 203,
    colors: ["#8B0000", "#111111", "#F5F3F0"],
    sizes: ["XS", "S", "M", "L"],
    description: "Fluid 100% mulberry silk charmeuse with an adjustable spaghetti-strap silhouette. Bias-cut construction drapes beautifully, catching light with a luminous finish that demands attention.",
    material: "100% Mulberry Silk",
  },
  {
    id: 5,
    name: "Vegetable-Tanned Leather Tote",
    price: 445,
    image: "https://images.unsplash.com/photo-1589363463135-e811e08d8ace?w=600&h=800&fit=crop&auto=format",
    category: "Bags",
    gender: "Unisex",
    isNew: true,
    rating: 4.6,
    reviews: 312,
    colors: ["#D4C5B0", "#111111", "#8B7355"],
    sizes: ["One Size"],
    description: "Handcrafted from full-grain Italian vegetable-tanned leather that develops a rich patina over time. Interior zip pocket, magnetic closure, and rolled top handles with optional shoulder strap.",
    material: "Full-Grain Italian Leather",
  },
  {
    id: 6,
    name: "Leather Chelsea Boots",
    price: 720,
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format",
    category: "Footwear",
    gender: "Unisex",
    isNew: true,
    isTrending: true,
    rating: 4.8,
    reviews: 176,
    colors: ["#111111", "#8B7355"],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    description: "Handcrafted in Portugal from premium calfskin leather. Pull-on elastic gusset panels, leather-lined interior for breathability, and a durable leather sole with rubber heel insert for all-day comfort.",
    material: "Premium Calfskin Leather, Leather Sole",
  },
  {
    id: 7,
    name: "Gold Minimalist Watch",
    price: 890,
    image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format",
    category: "Watches",
    gender: "Unisex",
    isBestseller: true,
    rating: 4.9,
    reviews: 98,
    colors: ["#D4AF37", "#C0C0C0"],
    sizes: ["36mm", "40mm"],
    description: "Swiss-movement automatic timepiece with a 36-hour power reserve. Sapphire crystal glass, 5ATM water resistance, and premium Milanese mesh bracelet with a butterfly clasp.",
    material: "316L Stainless Steel, Sapphire Crystal",
  },
  {
    id: 8,
    name: "Tortoise Frame Sunglasses",
    price: 195,
    originalPrice: 265,
    image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format",
    category: "Eyewear",
    gender: "Unisex",
    rating: 4.5,
    reviews: 67,
    colors: ["#8B6914", "#111111"],
    sizes: ["One Size"],
    description: "Handcrafted Italian acetate frames with premium CR-39 polarized lenses offering UV400 protection. Classic clubmaster silhouette with a contemporary proportional twist — understated, instantly recognizable.",
    material: "Italian Acetate, CR-39 Polarized Lenses",
  },
];

const categories = [
  { name: "Women", count: 284, image: "https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format", alt: "Elegant woman in white dress" },
  { name: "Men", count: 196, image: "https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600&h=800&fit=crop&auto=format", alt: "Man in tailored black suit" },
  { name: "New Arrivals", count: 48, image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format", alt: "Fashion editorial woman in blazer" },
  { name: "Accessories", count: 127, image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format", alt: "Luxury fashion accessories" },
  { name: "Footwear", count: 89, image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format", alt: "Premium leather boots" },
  { name: "Collections", count: 12, image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format", alt: "Fashion collection editorial" },
];

const reviews = [
  {
    id: 1,
    name: "Isabelle M.",
    location: "Paris, France",
    rating: 5,
    date: "March 2026",
    text: "The Structured Linen Blazer is absolutely impeccable. The quality surpasses anything I've found at this price point — the linen is breathable yet structured, and the tailoring is exceptional. I've worn it to three client dinners and received compliments every time.",
    product: "Structured Linen Blazer",
    verified: 1,
    avatar: "IM",
  },
  {
    id: 2,
    name: "Camille A.",
    location: "New York, USA",
    rating: 5,
    date: "February 2026",
    text: "I was hesitant to spend this much on a turtleneck, but the cashmere quality is genuinely remarkable. Ultra-soft against the skin, doesn't pill, and has held its shape perfectly after a dozen wears. Worth every penny.",
    product: "Cashmere Ribbed Turtleneck",
    verified: 1,
    avatar: "CA",
  },
  {
    id: 3,
    name: "Marcus T.",
    location: "London, UK",
    rating: 5,
    date: "January 2026",
    text: "MU-Commerce has become my go-to for investment pieces. The leather tote arrived beautifully packaged — the craftsmanship is extraordinary, you can feel the quality in every stitch. Shipping was faster than expected too.",
    product: "Vegetable-Tanned Leather Tote",
    verified: 1,
    avatar: "MT",
  },
];

const users = [
  {
    id: 1,
    name: "Jane Doe",
    email: "jane.doe@email.com",
    wishlist: [1, 4, 8],
    notifyDeals: 1,
    role: 'customer',
    password: 'password',
  },
];

const orders = [
  {
    id: 1,
    orderNumber: "#MU-2847",
    userId: 1,
    status: "Delivered",
    total: 805,
    shipping: 0,
    items: JSON.stringify([
      { product: { id: 1, name: "Structured Linen Blazer", image: "https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format", price: 485 }, quantity: 1 },
      { product: { id: 2, name: "Cashmere Ribbed Turtleneck", image: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format", price: 320 }, quantity: 1 },
    ]),
    createdAt: "2026-03-12",
  },
  {
    id: 2,
    orderNumber: "#MU-2641",
    userId: 1,
    status: "Delivered",
    total: 595,
    shipping: 0,
    items: JSON.stringify([
      { product: { id: 4, name: "Silk Slip Midi Dress", image: "https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format", price: 595 }, quantity: 1 },
    ]),
    createdAt: "2026-02-03",
  },
  {
    id: 3,
    orderNumber: "#MU-2390",
    userId: 1,
    status: "Delivered",
    total: 1360,
    shipping: 0,
    items: JSON.stringify([
      { product: { id: 6, name: "Leather Chelsea Boots", image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format", price: 720 }, quantity: 1 },
      { product: { id: 7, name: "Gold Minimalist Watch", image: "https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format", price: 890 }, quantity: 1 },
    ]),
    createdAt: "2026-01-18",
  },
];

const deals = [
  {
    id: 1,
    title: "Summer launch bonus",
    description: "Get 10% off selected new arrivals for a limited time.",
    active: 1,
    createdAt: "2026-06-01T08:00:00.000Z",
  },
];

const hasProducts = await db.get('SELECT COUNT(*) AS count FROM products');
if (!hasProducts || !hasProducts.count) {
  const productInsert = await db.prepare(`
    INSERT OR REPLACE INTO products (
      id, name, price, originalPrice, image, category, gender, isNew,
      isBestseller, isTrending, rating, reviews, colors, sizes, description, material
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const product of products) {
    await productInsert.run(
      product.id,
      product.name,
      product.price,
      product.originalPrice ?? null,
      product.image,
      product.category,
      product.gender,
      product.isNew ? 1 : 0,
      product.isBestseller ? 1 : 0,
      product.isTrending ? 1 : 0,
      product.rating,
      product.reviews,
      JSON.stringify(product.colors),
      JSON.stringify(product.sizes),
      product.description,
      product.material
    );
  }
  await productInsert.finalize();

  const categoryInsert = await db.prepare(`
    INSERT OR REPLACE INTO categories (name, count, image, alt) VALUES (?, ?, ?, ?)
  `);
  for (const category of categories) {
    await categoryInsert.run(category.name, category.count, category.image, category.alt);
  }
  await categoryInsert.finalize();

  const reviewInsert = await db.prepare(`
    INSERT OR REPLACE INTO reviews (id, name, location, rating, date, text, product, verified, avatar) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const review of reviews) {
    await reviewInsert.run(
      review.id,
      review.name,
      review.location,
      review.rating,
      review.date,
      review.text,
      review.product,
      review.verified,
      review.avatar
    );
  }
  await reviewInsert.finalize();
}

const hasUsers = await db.get('SELECT COUNT(*) AS count FROM users');
if (!hasUsers || !hasUsers.count) {
  const userInsert = await db.prepare(`
    INSERT OR REPLACE INTO users (id, name, email, wishlist, notifyDeals, password, role) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  for (const user of users) {
    await userInsert.run(
      user.id,
      user.name,
      user.email,
      JSON.stringify(user.wishlist),
      user.notifyDeals,
      hashPassword(user.password),
      user.role
    );
  }
  await userInsert.finalize();
}

const adminEmail = process.env.ADMIN_EMAIL || 'admin@mu-commerce.com';
const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
const adminExists = await db.get('SELECT id FROM users WHERE role = ? LIMIT 1', 'admin');
if (!adminExists) {
  await db.run(
    'INSERT INTO users (name, email, wishlist, notifyDeals, password, role) VALUES (?, ?, ?, ?, ?, ?)',
    'Admin',
    adminEmail,
    JSON.stringify([]),
    1,
    hashPassword(adminPassword),
    'admin'
  );
}

const hasOrders = await db.get('SELECT COUNT(*) AS count FROM orders');
if (!hasOrders || !hasOrders.count) {
  const orderInsert = await db.prepare(`
    INSERT OR REPLACE INTO orders (id, orderNumber, userId, status, total, shipping, items, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const order of orders) {
    await orderInsert.run(order.id, order.orderNumber, order.userId, order.status, order.total, order.shipping, order.items, order.createdAt);
  }
  await orderInsert.finalize();
}

const hasDeals = await db.get('SELECT COUNT(*) AS count FROM deals');
if (!hasDeals || !hasDeals.count) {
  const dealInsert = await db.prepare(`
    INSERT OR REPLACE INTO deals (id, title, description, active, createdAt) VALUES (?, ?, ?, ?, ?)
  `);
  for (const deal of deals) {
    await dealInsert.run(deal.id, deal.title, deal.description, deal.active, deal.createdAt);
  }
  await dealInsert.finalize();
}

function normalizeProduct(row) {
  return {
    ...row,
    isNew: Boolean(row.isNew),
    isBestseller: Boolean(row.isBestseller),
    isTrending: Boolean(row.isTrending),
    colors: JSON.parse(row.colors),
    sizes: JSON.parse(row.sizes),
  };
}

function normalizeReview(row) {
  return {
    ...row,
    verified: Boolean(row.verified),
  };
}

function normalizeUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    wishlist: JSON.parse(row.wishlist),
    notifyDeals: Boolean(row.notifyDeals),
    role: row.role || 'customer',
  };
}

function normalizeOrder(row) {
  return {
    ...row,
    items: JSON.parse(row.items),
    shippingMethod: row.shippingMethod || 'standard',
    shippingMethodName: row.shippingMethodName || 'Standard Shipping',
  };
}

function normalizeDeal(row) {
  return {
    ...row,
    active: Boolean(row.active),
  };
}

const sessions = new Map();
const jwtSecret = process.env.JWT_SECRET || 'supersecret';

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.pbkdf2Sync(password, salt, 310000, 32, 'sha256').toString('hex');
  return `${salt}:${derivedKey}`;
}

function verifyPassword(password, stored) {
  if (!stored) return false;
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const derivedKey = crypto.pbkdf2Sync(password, salt, 310000, 32, 'sha256').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derivedKey, 'hex'));
}

function createSessionToken() {
  return crypto.randomBytes(32).toString('hex');
}

async function getCurrentUser(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.replace('Bearer ', '').trim();
  const userId = sessions.get(token);
  if (!userId) {
    return null;
  }

  const row = await db.get('SELECT * FROM users WHERE id = ?', userId);
  return row ? normalizeUser(row) : null;
}

function requireAdmin(req, res) {
  return new Promise(async (resolve) => {
    const user = await getCurrentUser(req);
    if (!user) {
      res.status(401).json({ error: 'Unauthorized' });
      return resolve(null);
    }
    if (user.role !== 'admin') {
      res.status(403).json({ error: 'Forbidden' });
      return resolve(null);
    }
    resolve(user);
  });
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/products', async (req, res) => {
  const filters = [];
  const params = [];

  if (req.query.gender) {
    filters.push('gender = ?');
    params.push(req.query.gender);
  }
  if (req.query.category) {
    filters.push('category = ?');
    params.push(req.query.category);
  }

  const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : '';
  const rows = await db.all(`SELECT * FROM products${where} ORDER BY id`, params);
  res.json(rows.map(normalizeProduct));
});

app.get('/api/products/:id', async (req, res) => {
  const row = await db.get('SELECT * FROM products WHERE id = ?', Number(req.params.id));
  if (!row) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(normalizeProduct(row));
});

app.get('/api/categories', async (_req, res) => {
  const rows = await db.all('SELECT * FROM categories ORDER BY name');
  res.json(rows);
});

app.get('/api/reviews', async (_req, res) => {
  const rows = await db.all('SELECT * FROM reviews ORDER BY id');
  res.json(rows.map(normalizeReview));
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const existing = await db.get('SELECT * FROM users WHERE email = ?', email);
  if (existing) {
    return res.status(409).json({ error: 'Email already in use' });
  }

  const result = await db.run(
    'INSERT INTO users (name, email, wishlist, notifyDeals, password, role) VALUES (?, ?, ?, ?, ?, ?)',
    name,
    email,
    JSON.stringify([]),
    1,
    hashPassword(password),
    'customer'
  );
  const newUser = await db.get('SELECT * FROM users WHERE id = ?', result.lastID);
  const token = createSessionToken();
  sessions.set(token, newUser.id);

  res.status(201).json({ token, user: normalizeUser(newUser) });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const row = await db.get('SELECT * FROM users WHERE email = ?', email);
  if (!row || !verifyPassword(password, row.password)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = createSessionToken();
  sessions.set(token, row.id);
  res.json({ token, user: normalizeUser(row) });
});

app.get('/api/auth/me', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json(user);
});

app.get('/api/user', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json(user);
});

app.put('/api/user/preferences', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { notifyDeals } = req.body;
  if (typeof notifyDeals !== 'boolean') {
    return res.status(400).json({ error: 'notifyDeals must be a boolean' });
  }
  await db.run('UPDATE users SET notifyDeals = ? WHERE id = ?', notifyDeals ? 1 : 0, user.id);
  const row = await db.get('SELECT * FROM users WHERE id = ?', user.id);
  res.json(normalizeUser(row));
});

// Cart endpoints
app.get('/api/cart', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const row = await db.get('SELECT * FROM carts WHERE userId = ?', user.id);
  if (!row) {
    // Create empty cart if it doesn't exist
    await db.run(
      'INSERT INTO carts (userId, items, updatedAt) VALUES (?, ?, ?)',
      user.id,
      JSON.stringify([]),
      new Date().toISOString()
    );
    return res.json({ items: [] });
  }

  res.json({ items: JSON.parse(row.items) });
});

app.put('/api/cart', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { items } = req.body;
  if (!Array.isArray(items)) {
    return res.status(400).json({ error: 'Items must be an array' });
  }

  // Validate cart items structure
  for (const item of items) {
    if (!item.product || !item.quantity || !item.size || !item.color) {
      return res.status(400).json({ error: 'Invalid cart item structure' });
    }
  }

  const now = new Date().toISOString();
  const result = await db.run(
    'INSERT OR REPLACE INTO carts (userId, items, updatedAt) VALUES (?, ?, ?)',
    user.id,
    JSON.stringify(items),
    now
  );

  res.json({ success: true, updatedAt: now });
});

// Wishlist endpoints
app.get('/api/wishlist', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const row = await db.get('SELECT wishlist FROM users WHERE id = ?', user.id);
  if (!row) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ wishlist: JSON.parse(row.wishlist) });
});

app.put('/api/wishlist', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { wishlist } = req.body;
  if (!Array.isArray(wishlist)) {
    return res.status(400).json({ error: 'Wishlist must be an array' });
  }

  // Validate wishlist contains only numbers (product IDs)
  for (const item of wishlist) {
    if (typeof item !== 'number') {
      return res.status(400).json({ error: 'Wishlist must contain only product IDs' });
    }
  }

  await db.run(
    'UPDATE users SET wishlist = ? WHERE id = ?',
    JSON.stringify(wishlist),
    user.id
  );

  res.json({ success: true, wishlist });
});

app.get('/api/orders', async (req, res) => {
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const rows = await db.all('SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC', user.id);
  res.json(rows.map(normalizeOrder));
});

app.get('/api/deals', async (_req, res) => {
  const rows = await db.all('SELECT * FROM deals WHERE active = 1 ORDER BY createdAt DESC');
  res.json(rows.map(normalizeDeal));
});

app.post('/api/products', async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const {
    name,
    price,
    originalPrice,
    image,
    category,
    gender,
    isNew,
    isBestseller,
    isTrending,
    rating,
    reviews,
    colors,
    sizes,
    description,
    material,
  } = req.body;

  if (!name || !price || !image || !category || !gender || !description || !material) {
    return res.status(400).json({ error: 'Missing required product fields' });
  }

  const result = await db.run(
    `INSERT INTO products (name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    name,
    price,
    originalPrice ?? null,
    image,
    category,
    gender,
    isNew ? 1 : 0,
    isBestseller ? 1 : 0,
    isTrending ? 1 : 0,
    rating ?? 4.5,
    reviews ?? 0,
    JSON.stringify(colors || []),
    JSON.stringify(sizes || []),
    description,
    material
  );

  const row = await db.get('SELECT * FROM products WHERE id = ?', result.lastID);
  res.status(201).json(normalizeProduct(row));
});

app.put('/api/products/:id', async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const id = Number(req.params.id);
  const existing = await db.get('SELECT * FROM products WHERE id = ?', id);
  if (!existing) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const {
    name,
    price,
    originalPrice,
    image,
    category,
    gender,
    isNew,
    isBestseller,
    isTrending,
    rating,
    reviews,
    colors,
    sizes,
    description,
    material,
  } = req.body;

  await db.run(
    `UPDATE products SET name = ?, price = ?, originalPrice = ?, image = ?, category = ?, gender = ?, isNew = ?, isBestseller = ?, isTrending = ?, rating = ?, reviews = ?, colors = ?, sizes = ?, description = ?, material = ? WHERE id = ?`,
    name ?? existing.name,
    price ?? existing.price,
    originalPrice ?? existing.originalPrice,
    image ?? existing.image,
    category ?? existing.category,
    gender ?? existing.gender,
    typeof isNew === 'boolean' ? (isNew ? 1 : 0) : existing.isNew,
    typeof isBestseller === 'boolean' ? (isBestseller ? 1 : 0) : existing.isBestseller,
    typeof isTrending === 'boolean' ? (isTrending ? 1 : 0) : existing.isTrending,
    rating ?? existing.rating,
    reviews ?? existing.reviews,
    JSON.stringify(colors ?? JSON.parse(existing.colors)),
    JSON.stringify(sizes ?? JSON.parse(existing.sizes)),
    description ?? existing.description,
    material ?? existing.material,
    id
  );

  const row = await db.get('SELECT * FROM products WHERE id = ?', id);
  res.json(normalizeProduct(row));
});

app.delete('/api/products/:id', async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const id = Number(req.params.id);
  const result = await db.run('DELETE FROM products WHERE id = ?', id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json({ success: true });
});

app.post('/api/deals', async (req, res) => {
  const admin = await requireAdmin(req, res);
  if (!admin) return;

  const { title, description, notify } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Missing deal title or description' });
  }

  const result = await db.run(
    'INSERT INTO deals (title, description, active, createdAt) VALUES (?, ?, 1, ?)',
    title,
    description,
    new Date().toISOString()
  );

  if (notify) {
    const subscribers = await db.all('SELECT email FROM users WHERE notifyDeals = 1');
    await Promise.all(subscribers.map((subscriber) => mailer.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@example.com',
      to: subscriber.email,
      subject: `New deal: ${title}`,
      text: `${description}\n\nVisit the store to shop the deal.`,
    })));
  }

  const row = await db.get('SELECT * FROM deals WHERE id = ?', result.lastID);
  res.status(201).json(normalizeDeal(row));
});

app.post('/api/shipping/rates', async (req, res) => {
  try {
    const { cartItems, postalCode, country } = req.body;

    if (!Array.isArray(cartItems) || !postalCode || !country) {
      return res.status(400).json({ error: 'Missing required shipping parameters' });
    }

    // Calculate package weight and dimensions (example)
    const totalWeight = cartItems.reduce((sum, item) => sum + (item.quantity * 0.5), 0); // Assume 0.5 lbs per item

    // Simulated shipping rates based on carrier
    const shippingRates = [
      {
        id: 'usps_standard',
        carrier: 'USPS',
        service: 'Priority Mail',
        estimatedDays: '2-3',
        price: 8.99,
        description: 'Standard USPS Priority Mail'
      },
      {
        id: 'usps_express',
        carrier: 'USPS',
        service: 'Priority Mail Express',
        estimatedDays: '1-2',
        price: 24.99,
        description: 'Express USPS Priority Mail Express'
      },
      {
        id: 'ups_ground',
        carrier: 'UPS',
        service: 'Ground',
        estimatedDays: '3-5',
        price: 12.50,
        description: 'Standard UPS Ground Shipping'
      },
      {
        id: 'ups_2day',
        carrier: 'UPS',
        service: '2-Day Air',
        estimatedDays: '2',
        price: 34.99,
        description: 'Fast UPS 2-Day Air'
      },
      {
        id: 'fedex_ground',
        carrier: 'FedEx',
        service: 'Ground',
        estimatedDays: '3-5',
        price: 13.99,
        description: 'Standard FedEx Ground'
      },
      {
        id: 'fedex_overnight',
        carrier: 'FedEx',
        service: 'Overnight',
        estimatedDays: '1',
        price: 49.99,
        description: 'FedEx Overnight Delivery'
      }
    ];

    res.json(shippingRates);
  } catch (error) {
    console.error('Shipping rates error:', error);
    res.status(500).json({ error: 'Unable to calculate shipping rates' });
  }
});

app.post('/api/shipping/create-label', async (req, res) => {
  try {
    const { shippingMethodId, recipientAddress, items } = req.body;

    if (!shippingMethodId || !recipientAddress || !items) {
      return res.status(400).json({ error: 'Missing required label creation parameters' });
    }

    // Simulated shipping label creation
    const trackingNumber = `1Z${Math.random().toString(36).substring(2, 11).toUpperCase()}`;

    res.json({
      success: true,
      trackingNumber,
      shippingMethodId,
      labelUrl: `https://example.com/label/${trackingNumber}`,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      message: 'Shipping label created successfully'
    });
  } catch (error) {
    console.error('Create label error:', error);
    res.status(500).json({ error: 'Unable to create shipping label' });
  }
});

// Shipping methods endpoint (real shipping calculations)
app.post('/api/shipping/calculate', async (req, res) => {
  try {
    const { cartItems, country, postalCode } = req.body;
    
    if (!Array.isArray(cartItems) || !country) {
      return res.status(400).json({ error: 'Cart items and country are required' });
    }

    // Calculate cart total and item count
    const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    
    // Real shipping calculations based on cart value, item count, and destination
    let shippingMethods = [];
    
    // Standard shipping
    let standardPrice = 5.99;
    if (cartTotal > 100) standardPrice = 0; // Free shipping over $100
    else if (cartTotal > 50) standardPrice = 3.99; // Reduced shipping over $50
    
    shippingMethods.push({
      id: 'standard',
      name: 'Standard Shipping',
      price: standardPrice,
      estimatedDays: '3-5 business days',
      description: 'Standard ground shipping',
      freeThreshold: 100,
      isFree: cartTotal >= 100
    });
    
    // Express shipping
    let expressPrice = 12.99;
    if (country !== 'US') expressPrice = 24.99; // International express
    if (itemCount > 5) expressPrice += 5; // Additional items
    
    shippingMethods.push({
      id: 'express',
      name: 'Express Shipping',
      price: expressPrice,
      estimatedDays: '1-2 business days',
      description: 'Expedited shipping',
      international: country !== 'US'
    });
    
    // Overnight shipping (US only)
    if (country === 'US') {
      let overnightPrice = 24.99;
      if (postalCode && postalCode.startsWith('9')) {
        overnightPrice = 19.99; // Discount for West Coast
      }
      
      shippingMethods.push({
        id: 'overnight',
        name: 'Overnight Shipping',
        price: overnightPrice,
        estimatedDays: 'Next business day',
        description: 'Overnight delivery',
        available: true
      });
    }
    
    // Priority shipping for business customers
    shippingMethods.push({
      id: 'priority',
      name: 'Priority Shipping',
      price: 8.99,
      estimatedDays: '2-3 business days',
      description: 'Priority mail with tracking',
      includesTracking: true
    });
    
    res.json({
      shippingMethods,
      cartTotal,
      itemCount,
      country,
      calculatedAt: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error calculating shipping:', error);
    res.status(500).json({ error: 'Unable to calculate shipping' });
  }
});

// Shipping methods endpoint (for compatibility with frontend)
app.get('/shipping-methods', async (req, res) => {
  try {
    // Return default shipping methods for initial display
    const shippingMethods = [
      {
        id: 'standard',
        name: 'Standard Shipping',
        price: 5.99,
        estimatedDays: '3-5 business days',
        description: 'Standard ground shipping',
        freeThreshold: 100
      },
      {
        id: 'express',
        name: 'Express Shipping',
        price: 12.99,
        estimatedDays: '1-2 business days',
        description: 'Expedited shipping'
      },
      {
        id: 'overnight',
        name: 'Overnight Shipping',
        price: 24.99,
        estimatedDays: 'Next business day',
        description: 'Overnight delivery',
        available: true
      },
      {
        id: 'priority',
        name: 'Priority Shipping',
        price: 8.99,
        estimatedDays: '2-3 business days',
        description: 'Priority mail with tracking',
        includesTracking: true
      }
    ];
    res.json(shippingMethods);
  } catch (error) {
    console.error('Error getting shipping methods:', error);
    res.status(500).json({ error: 'Unable to get shipping methods' });
  }
});

// Product API endpoint (for compatibility with frontend)
app.get('/product-api', async (req, res) => {
  try {
    const rows = await db.all('SELECT * FROM products ORDER BY id');
    res.json(rows.map(normalizeProduct));
  } catch (error) {
    console.error('Error getting products:', error);
    res.status(500).json({ error: 'Unable to get products' });
  }
});

// Checkout endpoint with shipping method support
app.post('/api/checkout', async (req, res) => {
  const { items, shippingMethodId, shippingAddress } = req.body;
  
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }
  
  if (!shippingMethodId) {
    return res.status(400).json({ error: 'Shipping method is required' });
  }
  
  if (!shippingAddress || !shippingAddress.country) {
    return res.status(400).json({ error: 'Shipping address is required' });
  }

  // Check if Stripe is properly configured
  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.trim() === '') {
    console.error('Stripe secret key is missing or empty in .env file');
    return res.status(500).json({ 
      error: 'Stripe is not configured. Please set STRIPE_SECRET_KEY in your .env file.' 
    });
  }

  console.log('Stripe key found, length:', process.env.STRIPE_SECRET_KEY.length);
  console.log('Creating checkout for', items.length, 'items');
  
  // Get current user for order creation
  const user = await getCurrentUser(req);
  if (!user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  // Calculate shipping cost based on selected method
  let shippingCost = 0;
  let shippingMethodName = '';
  
  // Calculate cart total for shipping
  const cartTotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  
  // Determine shipping cost based on selected method
  switch (shippingMethodId) {
    case 'standard':
      shippingCost = cartTotal >= 100 ? 0 : (cartTotal >= 50 ? 3.99 : 5.99);
      shippingMethodName = 'Standard Shipping (3-5 business days)';
      break;
    case 'express':
      shippingCost = shippingAddress.country !== 'US' ? 24.99 : 12.99;
      if (itemCount > 5) shippingCost += 5;
      shippingMethodName = 'Express Shipping (1-2 business days)';
      break;
    case 'overnight':
      shippingCost = 24.99;
      if (shippingAddress.postalCode && shippingAddress.postalCode.startsWith('9')) {
        shippingCost = 19.99;
      }
      shippingMethodName = 'Overnight Shipping (Next business day)';
      break;
    case 'priority':
      shippingCost = 8.99;
      shippingMethodName = 'Priority Shipping (2-3 business days)';
      break;
    default:
      return res.status(400).json({ error: 'Invalid shipping method' });
  }
  
  // Calculate total including shipping
  const totalWithShipping = cartTotal + shippingCost;
  
  // Create order record in database
  const orderNumber = `MU-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const orderItems = JSON.stringify(items);
  
  // Create the order in database
  const orderResult = await db.run(
    'INSERT INTO orders (orderNumber, userId, status, total, shipping, shippingMethod, shippingMethodName, items, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    orderNumber,
    user.id,
    'pending',
    totalWithShipping,
    shippingCost,
    shippingMethodId,
    shippingMethodName,
    orderItems,
    new Date().toISOString()
  );
  
  const orderId = orderResult.lastID;
  
  // Send notification about shipping selection
  try {
    await mailer.sendMail({
      from: process.env.EMAIL_FROM || 'store@example.com',
      to: user.email,
      subject: `Shipping Method Selected for Order ${orderNumber}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Shipping Method Confirmation</h2>
          <p>Hello ${user.name},</p>
          <p>Your order <strong>${orderNumber}</strong> has been created with the following shipping details:</p>
          
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3>Shipping Details</h3>
            <p><strong>Method:</strong> ${shippingMethodName}</p>
            <p><strong>Cost:</strong> $${shippingCost.toFixed(2)}</p>
            <p><strong>Address:</strong> ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.postalCode}, ${shippingAddress.country}</p>
          </div>
          
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <h3>Order Summary</h3>
            <p><strong>Items Total:</strong> $${cartTotal.toFixed(2)}</p>
            <p><strong>Shipping:</strong> $${shippingCost.toFixed(2)}</p>
            <p><strong>Total:</strong> $${totalWithShipping.toFixed(2)}</p>
          </div>
          
          <p>Please proceed with payment to complete your order.</p>
          <p>Thank you for shopping with us!</p>
        </div>
      `
    });
    console.log(`Shipping notification sent to ${user.email} for order ${orderNumber}`);
  } catch (emailError) {
    console.error('Failed to send shipping notification:', emailError);
    // Continue with checkout even if email fails
  }

  // Create Stripe line items including shipping as a separate line item
  const line_items = items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.product.name,
        images: [item.product.image],
      },
      unit_amount: Math.round(item.product.price * 100),
    },
    quantity: item.quantity,
  }));
  
  // Add shipping as a separate line item
  if (shippingCost > 0) {
    line_items.push({
      price_data: {
        currency: 'usd',
        product_data: {
          name: shippingMethodName,
        },
        unit_amount: Math.round(shippingCost * 100),
      },
      quantity: 1,
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${req.protocol}://${req.get('host')}/?success=1&orderId=${orderId}`,
      cancel_url: `${req.protocol}://${req.get('host')}/?canceled=1&orderId=${orderId}`,
      metadata: {
        orderId: orderId.toString(),
        orderNumber: orderNumber,
        shippingMethod: shippingMethodId,
        shippingMethodName: shippingMethodName,
        userId: user.id.toString()
      }
    });
    
    // Update order with Stripe session ID
    await db.run(
      'UPDATE orders SET status = ? WHERE id = ?',
      'processing',
      orderId
    );
    
    res.json({ 
      url: session.url,
      orderId,
      orderNumber,
      shipping: {
        method: shippingMethodId,
        name: shippingMethodName,
        cost: shippingCost
      },
      totals: {
        subtotal: cartTotal,
        shipping: shippingCost,
        total: totalWithShipping
      }
    });
  } catch (error) {
    console.error('Full Stripe error details:', JSON.stringify(error, null, 2));
    
    // Provide more helpful error messages
    let errorMessage = 'Unable to create checkout session';
    
    if (error.type === 'StripeAuthenticationError') {
      errorMessage = 'Stripe authentication failed. Please check your API keys in the .env file.';
    } else if (error.message && error.message.includes('api_key')) {
      errorMessage = 'Invalid or missing Stripe API key. Please check your .env file.';
    } else if (error.raw && error.raw.message) {
      // Use the actual Stripe error message
      errorMessage = `Stripe error: ${error.raw.message}`;
    } else if (error.message) {
      errorMessage = `Payment error: ${error.message}`;
    }
    
    console.error('Sending error to client:', errorMessage);
    res.status(500).json({ error: errorMessage });
  }
});

if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// ==================== REAL SHIPPING INTEGRATION ====================

// Real shipping rates endpoint
app.post('/api/shipping/rates', async (req, res) => {
  try {
    const { cartItems, toZip = '10001', toCity = 'New York', toState = 'NY', toCountry = 'US', weight = 32 } = req.body;

    // Validate address
    if (!toZip || !toCountry) {
      return res.status(400).json({ error: 'Destination ZIP and country are required' });
    }

    // Get rates from shipping service
    const rates = await getShippingRates({
      cartItems,
      toZip,
      toCountry,
      toCity,
      toState,
      weight,
    });

    res.json(rates);
  } catch (error) {
    console.error('Error fetching shipping rates:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch shipping rates' });
  }
});

// Shippo rates endpoint (alternative)
app.post('/api/shipping/rates/shippo', async (req, res) => {
  try {
    const { cartItems, toZip, toCity, toState, toCountry, weight } = req.body;
    const rates = await getShippoRates({
      cartItems,
      toZip,
      toCountry,
      toCity,
      toState,
      weight,
    });
    res.json(rates);
  } catch (error) {
    console.error('Error fetching Shippo rates:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch shipping rates' });
  }
});

// Validate shipping address
app.post('/api/shipping/validate-address', async (req, res) => {
  try {
    const { address } = req.body;
    if (!address || !address.zip || !address.country) {
      return res.status(400).json({ error: 'Address, ZIP, and country are required' });
    }

    const result = await validateAddress(address);
    res.json(result);
  } catch (error) {
    console.error('Error validating address:', error);
    res.status(500).json({ error: error.message || 'Failed to validate address' });
  }
});

// Create shipment and generate label
app.post('/api/shipping/create-label', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { orderId, carrier, service, toAddress, weight } = req.body;
    if (!orderId || !carrier || !service) {
      return res.status(400).json({ error: 'Order ID, carrier, and service are required' });
    }

    // Get order details
    const order = await db.get('SELECT * FROM orders WHERE id = ? AND userId = ?', orderId, user.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Create shipment
    const shipment = await createShipment({
      orderId,
      orderNumber: order.orderNumber,
      toAddress,
      fromAddress: {
        name: 'MU Commerce',
        street1: '123 Main St',
        city: 'New York',
        state: 'NY',
        zip: process.env.SHIPPING_ORIGIN_ZIP || '10001',
        country: 'US',
      },
      carrier,
      service,
      weight,
    });

    // Save shipment to database
    await db.run(
      'INSERT INTO shipments (orderId, orderNumber, status, carrier, service, trackingNumber, labelUrl, estimatedDelivery, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      orderId,
      order.orderNumber,
      shipment.status,
      carrier,
      service,
      shipment.trackingNumber,
      shipment.labelUrl,
      shipment.estimatedDelivery,
      new Date().toISOString(),
      new Date().toISOString()
    );

    // Update order status
    await db.run('UPDATE orders SET status = ? WHERE id = ?', 'shipped', orderId);

    // Send shipment email
    try {
      await mailer.sendMail({
        from: process.env.EMAIL_FROM || 'store@example.com',
        to: user.email,
        subject: `Your Order ${order.orderNumber} Has Shipped`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Your Order Has Shipped!</h2>
            <p>Hello ${user.name},</p>
            <p>Great news! Your order <strong>${order.orderNumber}</strong> has been shipped.</p>
            
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <h3>Tracking Information</h3>
              <p><strong>Carrier:</strong> ${carrier}</p>
              <p><strong>Service:</strong> ${service}</p>
              <p><strong>Tracking Number:</strong> ${shipment.trackingNumber}</p>
              <p><strong>Estimated Delivery:</strong> ${new Date(shipment.estimatedDelivery).toLocaleDateString()}</p>
            </div>
            
            <p><a href="${shipment.labelUrl}" style="display: inline-block; padding: 10px 20px; background: #111; color: white; text-decoration: none; border-radius: 4px;">Download Label</a></p>
            
            <p>You can track your package using the tracking number above on the ${carrier} website.</p>
            <p>Thank you for your order!</p>
          </div>
        `
      });
    } catch (emailError) {
      console.error('Failed to send shipment email:', emailError);
    }

    res.json(shipment);
  } catch (error) {
    console.error('Error creating shipment:', error);
    res.status(500).json({ error: error.message || 'Failed to create shipment' });
  }
});

// Track shipment
app.get('/api/shipping/track/:trackingNumber', async (req, res) => {
  try {
    const { trackingNumber } = req.params;
    const { carrier } = req.query;

    if (!trackingNumber || !carrier) {
      return res.status(400).json({ error: 'Tracking number and carrier are required' });
    }

    const tracking = await trackShipment(trackingNumber, carrier);
    res.json(tracking);
  } catch (error) {
    console.error('Error tracking shipment:', error);
    res.status(500).json({ error: error.message || 'Failed to track shipment' });
  }
});

// Get order shipment details
app.get('/api/orders/:orderId/shipment', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { orderId } = req.params;
    const shipment = await db.get(
      'SELECT s.*, o.orderNumber FROM shipments s JOIN orders o ON s.orderId = o.id WHERE s.orderId = ? AND o.userId = ?',
      orderId,
      user.id
    );

    if (!shipment) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    // Get tracking events
    const events = await db.all(
      'SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC',
      shipment.id
    );

    res.json({ ...shipment, events });
  } catch (error) {
    console.error('Error fetching shipment:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch shipment' });
  }
});

// ==================== ADDRESS MANAGEMENT ====================

// Save customer address
app.post('/api/addresses', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { name, street1, street2, city, state, zip, country = 'US', isDefault = false } = req.body;
    if (!name || !street1 || !city || !state || !zip) {
      return res.status(400).json({ error: 'Missing required address fields' });
    }

    // If marking as default, unset others
    if (isDefault) {
      await db.run('UPDATE addresses SET isDefault = 0 WHERE userId = ?', user.id);
    }

    const result = await db.run(
      'INSERT INTO addresses (userId, name, street1, street2, city, state, zip, country, isDefault, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      user.id,
      name,
      street1,
      street2 || null,
      city,
      state,
      zip,
      country,
      isDefault ? 1 : 0,
      new Date().toISOString()
    );

    res.status(201).json({
      id: result.lastID,
      userId: user.id,
      name,
      street1,
      street2,
      city,
      state,
      zip,
      country,
      isDefault,
    });
  } catch (error) {
    console.error('Error saving address:', error);
    res.status(500).json({ error: error.message || 'Failed to save address' });
  }
});

// Get user addresses
app.get('/api/addresses', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const addresses = await db.all(
      'SELECT * FROM addresses WHERE userId = ? ORDER BY isDefault DESC, createdAt DESC',
      user.id
    );

    res.json(addresses.map(addr => ({
      ...addr,
      isDefault: Boolean(addr.isDefault),
    })));
  } catch (error) {
    console.error('Error fetching addresses:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch addresses' });
  }
});

// Delete address
app.delete('/api/addresses/:addressId', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { addressId } = req.params;
    const address = await db.get('SELECT * FROM addresses WHERE id = ? AND userId = ?', addressId, user.id);
    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    await db.run('DELETE FROM addresses WHERE id = ?', addressId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting address:', error);
    res.status(500).json({ error: error.message || 'Failed to delete address' });
  }
});

// ============================================================

// Admin Analytics Endpoints
app.get('/api/admin/dashboard', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { getDashboardMetrics, getRecentOrders, getOrderStatusBreakdown, getRevenueMetrics, getShippingMetrics } = await import('./src/services/adminService.js');

    const [metrics, recentOrders, statusBreakdown, revenue, shipping] = await Promise.all([
      getDashboardMetrics(db),
      getRecentOrders(db, 5),
      getOrderStatusBreakdown(db),
      getRevenueMetrics(db),
      getShippingMetrics(db),
    ]);

    res.json({
      metrics: metrics.metrics,
      recentOrders,
      orderStatus: statusBreakdown,
      revenue,
      shipping,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching admin dashboard:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch dashboard data' });
  }
});

app.get('/api/admin/products/performance', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { getProductPerformance } = await import('./src/services/adminService.js');
    const products = await getProductPerformance(db);

    res.json(products);
  } catch (error) {
    console.error('Error fetching product performance:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch product performance' });
  }
});

app.get('/api/admin/sales/trends', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { getSalesTrends } = await import('./src/services/adminService.js');
    const trends = await getSalesTrends(db);

    res.json(trends);
  } catch (error) {
    console.error('Error fetching sales trends:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch sales trends' });
  }
});

app.get('/api/admin/customers/metrics', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { getCustomerMetrics } = await import('./src/services/adminService.js');
    const metrics = await getCustomerMetrics(db);

    res.json(metrics);
  } catch (error) {
    console.error('Error fetching customer metrics:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch customer metrics' });
  }
});

app.get('/api/admin/revenue', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { getRevenueMetrics } = await import('./src/services/adminService.js');
    const revenue = await getRevenueMetrics(db);

    res.json(revenue);
  } catch (error) {
    console.error('Error fetching revenue metrics:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch revenue metrics' });
  }
});

app.get('/api/admin/shipping', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { getShippingMetrics } = await import('./src/services/adminService.js');
    const shipping = await getShippingMetrics(db);

    res.json(shipping);
  } catch (error) {
    console.error('Error fetching shipping metrics:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch shipping metrics' });
  }
});

app.get('/api/admin/orders/:orderId/fulfill', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { orderId } = req.params;
    const order = await db.get('SELECT * FROM orders WHERE id = ?', orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      items: JSON.parse(order.items),
      total: order.total,
      shipping: order.shipping,
      shippingMethod: order.shippingMethod,
      shippingMethodName: order.shippingMethodName,
      createdAt: order.createdAt,
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch order' });
  }
});

app.post('/api/admin/orders/:orderId/update-status', async (req, res) => {
  try {
    const admin = await requireAdmin(req, res);
    if (!admin) return;

    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    await db.run('UPDATE orders SET status = ? WHERE id = ?', status, orderId);
    const order = await db.get('SELECT * FROM orders WHERE id = ?', orderId);

    res.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
      },
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: error.message || 'Failed to update order' });
  }
});

// ==================== USER DASHBOARD ENDPOINTS ====================

// Get user's orders with tracking
app.get('/api/user/orders', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { getUserOrders } = await import('./src/services/userService.js');
    const orders = await getUserOrders(db, user.id);

    res.json(orders);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch orders' });
  }
});

// Get single order with full tracking
app.get('/api/user/orders/:orderId', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { orderId } = req.params;
    const { getOrderWithTracking } = await import('./src/services/userService.js');
    const order = await getOrderWithTracking(db, orderId, user.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch order' });
  }
});

// Get tracking timeline for order
app.get('/api/user/orders/:orderId/tracking', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { orderId } = req.params;
    
    // Verify order belongs to user
    const order = await db.get(
      'SELECT id FROM orders WHERE id = ? AND userId = ?',
      orderId,
      user.id
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const { getTrackingTimeline } = await import('./src/services/userService.js');
    const timeline = await getTrackingTimeline(db, orderId);

    res.json(timeline);
  } catch (error) {
    console.error('Error fetching tracking timeline:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch tracking' });
  }
});

// Get user's order statistics
app.get('/api/user/stats', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { getUserOrderStats } = await import('./src/services/userService.js');
    const stats = await getUserOrderStats(db, user.id);

    res.json(stats);
  } catch (error) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch stats' });
  }
});

// Get recently shipped orders
app.get('/api/user/recently-shipped', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { getRecentlyShippedOrders } = await import('./src/services/userService.js');
    const orders = await getRecentlyShippedOrders(db, user.id);

    res.json(orders);
  } catch (error) {
    console.error('Error fetching recently shipped orders:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch orders' });
  }
});

// Get user's activity timeline
app.get('/api/user/activity', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { getUserActivityTimeline } = await import('./src/services/userService.js');
    const activity = await getUserActivityTimeline(db, user.id);

    res.json(activity);
  } catch (error) {
    console.error('Error fetching user activity:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch activity' });
  }
});

// Check return eligibility for order
app.get('/api/user/orders/:orderId/return-eligibility', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { orderId } = req.params;
    const { checkReturnEligibility } = await import('./src/services/userService.js');
    const eligibility = await checkReturnEligibility(db, orderId, user.id);

    res.json(eligibility);
  } catch (error) {
    console.error('Error checking return eligibility:', error);
    res.status(500).json({ error: error.message || 'Failed to check eligibility' });
  }
});

// Get user's wishlist items with product details
app.get('/api/user/wishlist-items', async (req, res) => {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const { getUserWishlist } = await import('./src/services/userService.js');
    const wishlistItems = await getUserWishlist(db, user.id);

    res.json(wishlistItems);
  } catch (error) {
    console.error('Error fetching wishlist items:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch wishlist' });
  }
});

// ============================================================

// Stripe webhook endpoint for payment success
app.post('/api/webhook/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Verify webhook signature
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test_secret'
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    try {
      // Update order status to paid
      await db.run(
        'UPDATE orders SET status = ? WHERE id = ?',
        'paid',
        session.metadata.orderId
      );
      
      console.log(`Order ${session.metadata.orderNumber} marked as paid`);
      
      // Send order confirmation email
      const order = await db.get('SELECT * FROM orders WHERE id = ?', session.metadata.orderId);
      const user = await db.get('SELECT * FROM users WHERE id = ?', session.metadata.userId);
      
      if (user && order) {
        await mailer.sendMail({
          from: process.env.EMAIL_FROM || 'store@example.com',
          to: user.email,
          subject: `Order Confirmation - ${session.metadata.orderNumber}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2>Order Confirmed!</h2>
              <p>Hello ${user.name},</p>
              <p>Thank you for your order! Your payment has been successfully processed.</p>
              
              <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <h3>Order Details</h3>
                <p><strong>Order Number:</strong> ${session.metadata.orderNumber}</p>
                <p><strong>Status:</strong> Paid</p>
                <p><strong>Shipping Method:</strong> ${session.metadata.shippingMethodName}</p>
                <p><strong>Total Amount:</strong> $${(session.amount_total / 100).toFixed(2)}</p>
              </div>
              
              <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <h3>Shipping Information</h3>
                <p>Your order will be shipped via <strong>${session.metadata.shippingMethodName}</strong>.</p>
                <p>You will receive tracking information once your order ships.</p>
              </div>
              
              <p>You can view your order details in your account.</p>
              <p>Thank you for shopping with us!</p>
            </div>
          `
        });
        console.log(`Order confirmation sent to ${user.email}`);
      }
      
    } catch (error) {
      console.error('Error processing webhook:', error);
    }
  }

  res.json({ received: true });
});

// Update order status endpoint (for frontend to check after redirect)
app.get('/api/order/:id/status', async (req, res) => {
  try {
    const order = await db.get('SELECT * FROM orders WHERE id = ?', req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      shippingMethod: order.shippingMethod,
      shippingMethodName: order.shippingMethodName,
      total: order.total,
      shipping: order.shipping,
      createdAt: order.createdAt
    });
  } catch (error) {
    console.error('Error getting order status:', error);
    res.status(500).json({ error: 'Unable to get order status' });
  }
});

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Backend server listening on http://localhost:${port}`);
  console.log('Environment loaded:');
  console.log('- PORT:', process.env.PORT);
  console.log('- STRIPE_SECRET_KEY length:', process.env.STRIPE_SECRET_KEY ? process.env.STRIPE_SECRET_KEY.length : 'NOT SET');
  console.log('- STRIPE_SECRET_KEY starts with:', process.env.STRIPE_SECRET_KEY ? process.env.STRIPE_SECRET_KEY.substring(0, 10) + '...' : 'NOT SET');
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Please stop the existing server or use a different port.`);
    console.error('You can change the port in the .env file (PORT=4001)');
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});
