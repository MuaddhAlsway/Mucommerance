import Stripe from 'stripe';
import {
  getShippingRates,
  getShippoRates,
  createShipment,
  trackShipment,
  validateAddress,
  createDraftShipment,
} from './src/services/shippingService.js';
import {
  getDashboardMetrics,
  getRecentOrders,
  getOrderStatusBreakdown,
  getRevenueMetrics,
  getShippingMetrics,
  getProductPerformance,
  getSalesTrends,
  getCustomerMetrics,
} from './src/services/adminService.js';
import {
  getUserOrders,
  getOrderWithTracking,
  getTrackingTimeline,
  getUserOrderStats,
  getRecentlyShippedOrders,
  getUserActivityTimeline,
  checkReturnEligibility,
  getUserWishlist,
} from './src/services/userService.js';

// ─── D1 Compatibility Wrapper ────────────────────────────────────────────────
function createDb(d1) {
  return {
    get: async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      return params.length ? await stmt.bind(...params).first() : await stmt.first();
    },
    all: async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      const result = params.length ? await stmt.bind(...params).all() : await stmt.all();
      return result.results || [];
    },
    run: async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      const result = params.length ? await stmt.bind(...params).run() : await stmt.run();
      return { lastID: result.meta?.last_row_id, changes: result.meta?.changes };
    },
  };
}

// ─── Password Hashing (Web Crypto PBKDF2) ───────────────────────────────────
async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltHex = [...salt].map(b => b.toString(16).padStart(2, '0')).join('');
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw', encoder.encode(password), { name: 'PBKDF2' }, false, ['deriveBits']
  );
  const derivedBits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial, 256
  );
  const keyHex = [...new Uint8Array(derivedBits)].map(b => b.toString(16).padStart(2, '0')).join('');
  return `${saltHex}:${keyHex}`;
}

async function verifyPassword(password, stored) {
  if (!stored) return false;
  const [saltHex, keyHex] = stored.split(':');
  if (!saltHex || !keyHex) return false;
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map(b => parseInt(b, 16)));
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw', encoder.encode(password), { name: 'PBKDF2' }, false, ['deriveBits']
  );
  const derivedBits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial, 256
  );
  const derivedHex = [...new Uint8Array(derivedBits)].map(b => b.toString(16).padStart(2, '0')).join('');
  // Constant-time comparison
  if (derivedHex.length !== keyHex.length) return false;
  let result = 0;
  for (let i = 0; i < derivedHex.length; i++) {
    result |= derivedHex.charCodeAt(i) ^ keyHex.charCodeAt(i);
  }
  return result === 0;
}

function getAramexCredentials(env) {
  return {
    userName: env.ARAMEX_USER_NAME,
    password: env.ARAMEX_PASSWORD,
    version: env.ARAMEX_VERSION || 'v1.0',
    accountNumber: env.ARAMEX_ACCOUNT_NUMBER,
    accountPin: env.ARAMEX_ACCOUNT_PIN,
    accountEntity: env.ARAMEX_ACCOUNT_ENTITY,
    accountCountryCode: env.ARAMEX_ACCOUNT_COUNTRY_CODE,
  };
}

function createSessionToken() {
  return [...crypto.getRandomValues(new Uint8Array(32))]
    .map(b => b.toString(16).padStart(2, '0')).join('');
}

// ─── Session Management (KV) ─────────────────────────────────────────────────
async function getSessionUser(request, env) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;
  const token = authHeader.replace('Bearer ', '').trim();
  const userId = await env.SESSION_KV.get(`session:${token}`);
  if (!userId) return null;
  const db = createDb(env.DB);
  const row = await db.get('SELECT * FROM users WHERE id = ?', Number(userId));
  return row ? normalizeUser(row) : null;
}

async function requireAdmin(request, env) {
  const user = await getSessionUser(request, env);
  if (!user) return { error: 'Unauthorized', status: 401 };
  if (user.role !== 'admin') return { error: 'Forbidden', status: 403 };
  return { user };
}

// ─── Data Normalization ──────────────────────────────────────────────────────
function normalizeProduct(row) {
  let images = [];
  try { images = row.images ? JSON.parse(row.images) : []; } catch { images = []; }
  if (!images.length && row.image) images = [row.image, row.image, row.image, row.image];
  return {
    ...row,
    isNew: Boolean(row.isNew),
    isBestseller: Boolean(row.isBestseller),
    isTrending: Boolean(row.isTrending),
    colors: JSON.parse(row.colors),
    sizes: JSON.parse(row.sizes),
    images,
  };
}

function normalizeReview(row) {
  return { ...row, verified: Boolean(row.verified) };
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
  return { ...row, active: Boolean(row.active) };
}

// ─── Seed Data ───────────────────────────────────────────────────────────────
const SEED_PRODUCTS = [
  { id:1,name:"Structured Linen Blazer",price:485,image:"https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format",category:"Blazers",gender:"Women",isNew:1,isBestseller:0,isTrending:1,rating:4.8,reviews:127,colors:'["#111111","#D4C5B0","#8B7355"]',sizes:'["XS","S","M","L","XL"]',description:"A modern take on the classic blazer, crafted from premium European linen with a relaxed yet structured silhouette.",material:"100% European Linen",originalPrice:null },
  { id:2,name:"Cashmere Ribbed Turtleneck",price:320,image:"https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format",category:"Knitwear",gender:"Women",isNew:0,isBestseller:1,isTrending:0,rating:4.9,reviews:89,colors:'["#F5F3F0","#111111","#C4A882"]',sizes:'["XS","S","M","L","XL"]',description:"Luxuriously soft Grade-A Mongolian cashmere in a timeless ribbed construction.",material:"100% Grade-A Mongolian Cashmere",originalPrice:null },
  { id:3,name:"Wide-Leg Wool Trousers",price:275,image:"https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format",category:"Trousers",gender:"Women",isNew:0,isBestseller:1,isTrending:0,rating:4.7,reviews:54,colors:'["#111111","#6B6B6B","#D4C5B0"]',sizes:'["XS","S","M","L","XL"]',description:"Impeccably tailored wide-leg trousers in a premium Italian wool blend.",material:"72% Wool, 28% Polyester",originalPrice:395 },
  { id:4,name:"Silk Slip Midi Dress",price:595,image:"https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format",category:"Dresses",gender:"Women",isNew:1,isBestseller:0,isTrending:1,rating:4.9,reviews:203,colors:'["#8B0000","#111111","#F5F3F0"]',sizes:'["XS","S","M","L"]',description:"Fluid 100% mulberry silk charmeuse with an adjustable spaghetti-strap silhouette.",material:"100% Mulberry Silk",originalPrice:null },
  { id:5,name:"Vegetable-Tanned Leather Tote",price:445,image:"https://images.unsplash.com/photo-1589363463135-e811e08d8ace?w=600&h=800&fit=crop&auto=format",category:"Bags",gender:"Unisex",isNew:1,isBestseller:0,isTrending:0,rating:4.6,reviews:312,colors:'["#D4C5B0","#111111","#8B7355"]',sizes:'["One Size"]',description:"Handcrafted from full-grain Italian vegetable-tanned leather that develops a rich patina over time.",material:"Full-Grain Italian Leather",originalPrice:null },
  { id:6,name:"Leather Chelsea Boots",price:720,image:"https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format",category:"Footwear",gender:"Unisex",isNew:1,isBestseller:0,isTrending:1,rating:4.8,reviews:176,colors:'["#111111","#8B7355"]',sizes:'["36","37","38","39","40","41","42","43"]',description:"Handcrafted in Portugal from premium calfskin leather.",material:"Premium Calfskin Leather, Leather Sole",originalPrice:null },
  { id:7,name:"Gold Minimalist Watch",price:890,image:"https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format",category:"Watches",gender:"Unisex",isNew:0,isBestseller:1,isTrending:0,rating:4.9,reviews:98,colors:'["#D4AF37","#C0C0C0"]',sizes:'["36mm","40mm"]',description:"Swiss-movement automatic timepiece with a 36-hour power reserve.",material:"316L Stainless Steel, Sapphire Crystal",originalPrice:null },
  { id:8,name:"Tortoise Frame Sunglasses",price:195,image:"https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format",category:"Eyewear",gender:"Unisex",isNew:0,isBestseller:0,isTrending:0,rating:4.5,reviews:67,colors:'["#8B6914","#111111"]',sizes:'["One Size"]',description:"Handcrafted Italian acetate frames with premium CR-39 polarized lenses.",material:"Italian Acetate, CR-39 Polarized Lenses",originalPrice:265 },
];

const SEED_CATEGORIES = [
  { name:"Women",count:284,image:"https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format",alt:"Elegant woman in white dress" },
  { name:"Men",count:196,image:"https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600&h=800&fit=crop&auto=format",alt:"Man in tailored black suit" },
  { name:"New Arrivals",count:48,image:"https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format",alt:"Fashion editorial woman in blazer" },
  { name:"Accessories",count:127,image:"https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format",alt:"Luxury fashion accessories" },
  { name:"Footwear",count:89,image:"https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format",alt:"Premium leather boots" },
  { name:"Collections",count:12,image:"https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format",alt:"Fashion collection editorial" },
];

const SEED_REVIEWS = [
  { id:1,name:"Isabelle M.",location:"Paris, France",rating:5,date:"March 2026",text:"The Structured Linen Blazer is absolutely impeccable.",product:"Structured Linen Blazer",verified:1,avatar:"IM" },
  { id:2,name:"Camille A.",location:"New York, USA",rating:5,date:"February 2026",text:"I was hesitant to spend this much on a turtleneck, but the cashmere quality is genuinely remarkable.",product:"Cashmere Ribbed Turtleneck",verified:1,avatar:"CA" },
  { id:3,name:"Marcus T.",location:"London, UK",rating:5,date:"January 2026",text:"MU-Commerce has become my go-to for investment pieces.",product:"Vegetable-Tanned Leather Tote",verified:1,avatar:"MT" },
];

const SEED_USERS = [
  { id:1,name:"Jane Doe",email:"jane.doe@email.com",wishlist:'[1,4,8]',notifyDeals:1,role:'customer',password:'password' },
];

const SEED_ORDERS = [
  { id:1,orderNumber:"#MU-2847",userId:1,status:"Delivered",total:805,shipping:0,shippingMethod:null,shippingMethodName:null,items:JSON.stringify([{product:{id:1,name:"Structured Linen Blazer",image:"https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format",price:485},quantity:1},{product:{id:2,name:"Cashmere Ribbed Turtleneck",image:"https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format",price:320},quantity:1}]),createdAt:"2026-03-12" },
  { id:2,orderNumber:"#MU-2641",userId:1,status:"Delivered",total:595,shipping:0,shippingMethod:null,shippingMethodName:null,items:JSON.stringify([{product:{id:4,name:"Silk Slip Midi Dress",image:"https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format",price:595},quantity:1}]),createdAt:"2026-02-03" },
  { id:3,orderNumber:"#MU-2390",userId:1,status:"Delivered",total:1360,shipping:0,shippingMethod:null,shippingMethodName:null,items:JSON.stringify([{product:{id:6,name:"Leather Chelsea Boots",image:"https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format",price:720},quantity:1},{product:{id:7,name:"Gold Minimalist Watch",image:"https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format",price:890},quantity:1}]),createdAt:"2026-01-18" },
];

const SEED_DEALS = [
  { id:1,title:"Summer launch bonus",description:"Get 10% off selected new arrivals for a limited time.",active:1,createdAt:"2026-06-01T08:00:00.000Z" },
];

async function seedDatabase(db, env) {
  const hasProducts = await db.get('SELECT COUNT(*) AS count FROM products');
  const hasUsers = await db.get('SELECT COUNT(*) AS count FROM users');

  if (!hasProducts || !hasProducts.count) {
    for (const p of SEED_PRODUCTS) {
      await db.run(
        'INSERT OR IGNORE INTO products (id,name,price,originalPrice,image,category,gender,isNew,isBestseller,isTrending,rating,reviews,colors,sizes,description,material) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
        p.id,p.name,p.price,p.originalPrice,p.image,p.category,p.gender,p.isNew,p.isBestseller,p.isTrending,p.rating,p.reviews,p.colors,p.sizes,p.description,p.material
      );
    }
    for (const c of SEED_CATEGORIES) {
      await db.run('INSERT OR IGNORE INTO categories (name,count,image,alt) VALUES (?,?,?,?)', c.name,c.count,c.image,c.alt);
    }
    for (const r of SEED_REVIEWS) {
      await db.run('INSERT OR IGNORE INTO reviews (id,name,location,rating,date,text,product,verified,avatar) VALUES (?,?,?,?,?,?,?,?,?)', r.id,r.name,r.location,r.rating,r.date,r.text,r.product,r.verified,r.avatar);
    }
  }
  if (!hasUsers || !hasUsers.count) {
    for (const u of SEED_USERS) {
      const hashedPw = await hashPassword(u.password);
      await db.run('INSERT OR IGNORE INTO users (id,name,email,wishlist,notifyDeals,password,role) VALUES (?,?,?,?,?,?,?)', u.id,u.name,u.email,u.wishlist,u.notifyDeals,hashedPw,u.role);
    }
    const adminEmail = env.ADMIN_EMAIL || 'admin@mu-commerce.com';
    const adminPassword = env.ADMIN_PASSWORD || 'admin123';
    const adminExists = await db.get('SELECT id FROM users WHERE role = ? LIMIT 1', 'admin');
    if (!adminExists) {
      const hashedPw = await hashPassword(adminPassword);
      await db.run('INSERT INTO users (name,email,wishlist,notifyDeals,password,role) VALUES (?,?,?,?,?,?)', 'Admin',adminEmail,'[]',1,hashedPw,'admin');
    }
  }
  const hasOrders = await db.get('SELECT COUNT(*) AS count FROM orders');
  if (!hasOrders || !hasOrders.count) {
    for (const o of SEED_ORDERS) {
      await db.run('INSERT OR IGNORE INTO orders (id,orderNumber,userId,status,total,shipping,shippingMethod,shippingMethodName,items,createdAt) VALUES (?,?,?,?,?,?,?,?,?,?)', o.id,o.orderNumber,o.userId,o.status,o.total,o.shipping,o.shippingMethod,o.shippingMethodName,o.items,o.createdAt);
    }
  }
  const hasDeals = await db.get('SELECT COUNT(*) AS count FROM deals');
  if (!hasDeals || !hasDeals.count) {
    for (const d of SEED_DEALS) {
      await db.run('INSERT OR IGNORE INTO deals (id,title,description,active,createdAt) VALUES (?,?,?,?,?)', d.id,d.title,d.description,d.active,d.createdAt);
    }
  }
}

// ─── Schema Setup ────────────────────────────────────────────────────────────
let schemaReady = false;
async function ensureSchema(d1) {
  if (schemaReady) return;
  const createTables = [
    'CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY,name TEXT NOT NULL,price REAL NOT NULL,originalPrice REAL,image TEXT NOT NULL,category TEXT NOT NULL,gender TEXT NOT NULL,isNew INTEGER NOT NULL DEFAULT 0,isBestseller INTEGER NOT NULL DEFAULT 0,isTrending INTEGER NOT NULL DEFAULT 0,rating REAL NOT NULL,reviews INTEGER NOT NULL,colors TEXT NOT NULL,sizes TEXT NOT NULL,description TEXT NOT NULL,material TEXT NOT NULL)',
    'CREATE TABLE IF NOT EXISTS categories (name TEXT PRIMARY KEY,count INTEGER NOT NULL,image TEXT NOT NULL,alt TEXT NOT NULL)',
    'CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY,name TEXT NOT NULL,location TEXT NOT NULL,rating INTEGER NOT NULL,date TEXT NOT NULL,text TEXT NOT NULL,product TEXT NOT NULL,verified INTEGER NOT NULL,avatar TEXT NOT NULL)',
    `CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY,name TEXT NOT NULL,email TEXT NOT NULL UNIQUE,wishlist TEXT NOT NULL,notifyDeals INTEGER NOT NULL DEFAULT 1,password TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'customer')`,
    'CREATE TABLE IF NOT EXISTS carts (id INTEGER PRIMARY KEY,userId INTEGER NOT NULL,items TEXT NOT NULL,updatedAt TEXT NOT NULL,UNIQUE(userId))',
    'CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY,orderNumber TEXT NOT NULL,userId INTEGER NOT NULL,status TEXT NOT NULL,total REAL NOT NULL,shipping REAL NOT NULL,shippingMethod TEXT,shippingMethodName TEXT,items TEXT NOT NULL,createdAt TEXT NOT NULL)',
    'CREATE TABLE IF NOT EXISTS deals (id INTEGER PRIMARY KEY,title TEXT NOT NULL,description TEXT NOT NULL,active INTEGER NOT NULL DEFAULT 1,createdAt TEXT NOT NULL)',
    `CREATE TABLE IF NOT EXISTS shipments (id INTEGER PRIMARY KEY,orderId INTEGER NOT NULL,orderNumber TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',carrier TEXT NOT NULL,service TEXT NOT NULL,trackingNumber TEXT,labelUrl TEXT,estimatedDelivery TEXT,actualDelivery TEXT,weight REAL,createdAt TEXT NOT NULL,updatedAt TEXT NOT NULL,FOREIGN KEY(orderId) REFERENCES orders(id))`,
    `CREATE TABLE IF NOT EXISTS tracking_events (id INTEGER PRIMARY KEY,shipmentId INTEGER NOT NULL,timestamp TEXT NOT NULL,status TEXT NOT NULL,location TEXT,details TEXT,createdAt TEXT NOT NULL,FOREIGN KEY(shipmentId) REFERENCES shipments(id))`,
    `CREATE TABLE IF NOT EXISTS addresses (id INTEGER PRIMARY KEY,userId INTEGER NOT NULL,name TEXT NOT NULL,street1 TEXT NOT NULL,street2 TEXT,city TEXT NOT NULL,state TEXT NOT NULL,zip TEXT NOT NULL,country TEXT NOT NULL DEFAULT 'US',isDefault INTEGER NOT NULL DEFAULT 0,createdAt TEXT NOT NULL,FOREIGN KEY(userId) REFERENCES users(id))`,
    `CREATE TABLE IF NOT EXISTS returns (id INTEGER PRIMARY KEY,orderId INTEGER NOT NULL,userId INTEGER NOT NULL,reason TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',createdAt TEXT NOT NULL,FOREIGN KEY(orderId) REFERENCES orders(id),FOREIGN KEY(userId) REFERENCES users(id))`,
    'CREATE TABLE IF NOT EXISTS refunds (id INTEGER PRIMARY KEY,orderId INTEGER NOT NULL,amount REAL NOT NULL,status TEXT NOT NULL DEFAULT \'pending\',createdAt TEXT NOT NULL,FOREIGN KEY(orderId) REFERENCES orders(id))',
    'CREATE TABLE IF NOT EXISTS audit_logs (id INTEGER PRIMARY KEY,action TEXT NOT NULL,userId INTEGER,target TEXT,changes TEXT,createdAt TEXT NOT NULL)',
    "CREATE TABLE IF NOT EXISTS coupons (id INTEGER PRIMARY KEY,code TEXT NOT NULL UNIQUE,type TEXT NOT NULL DEFAULT 'percentage',value REAL NOT NULL,minOrder REAL DEFAULT 0,maxUses INTEGER DEFAULT 0,usedCount INTEGER DEFAULT 0,expiresAt TEXT,active INTEGER NOT NULL DEFAULT 1,createdAt TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS notifications (id INTEGER PRIMARY KEY,type TEXT NOT NULL,title TEXT NOT NULL,message TEXT NOT NULL,read INTEGER NOT NULL DEFAULT 0,link TEXT,createdAt TEXT NOT NULL)",
    'CREATE TABLE IF NOT EXISTS store_settings (key TEXT PRIMARY KEY,value TEXT NOT NULL,updatedAt TEXT NOT NULL)',
  ];
  for (const sql of createTables) {
    try { await d1.exec(sql); } catch(e) { console.error('Schema:', e.message); }
  }
  try { await d1.exec('ALTER TABLE products ADD COLUMN stockQuantity INTEGER DEFAULT 50'); } catch(e) {}
  try { await d1.exec("ALTER TABLE products ADD COLUMN sku TEXT DEFAULT ''"); } catch(e) {}
  try { await d1.exec("ALTER TABLE products ADD COLUMN barcode TEXT DEFAULT ''"); } catch(e) {}
  schemaReady = true;
}

// ─── CORS ────────────────────────────────────────────────────────────────────
function corsHeaders(env) {
  return {
    'Access-Control-Allow-Origin': env.CORS_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

function json(data, status = 200, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(env) },
  });
}

async function readBody(request) {
  try { return await request.json(); } catch { return {}; }
}

// ─── URL Router ──────────────────────────────────────────────────────────────
function calculateDateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

const DEFAULT_ORIGIN = {
  name: 'MU Commerce',
  street1: '123 Main St',
  city: 'New York',
  state: 'NY',
  zip: '10001',
  country: 'US',
};

function matchRoute(method, url, pattern, reqMethod) {
  if (method !== reqMethod && method !== 'ANY') return null;
  const routeParts = pattern.split('/');
  const urlParts = url.split('/');
  if (routeParts.length !== urlParts.length) return null;
  const params = {};
  for (let i = 0; i < routeParts.length; i++) {
    if (routeParts[i].startsWith(':')) {
      params[routeParts[i].slice(1)] = urlParts[i];
    } else if (routeParts[i] !== urlParts[i]) {
      return null;
    }
  }
  return params;
}

// ─── Main Worker ─────────────────────────────────────────────────────────────
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // Handle CORS preflight
    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    try {
      const db = createDb(env.DB);

      // Ensure schema and seed on first request (cached via KV)
      const initialized = await env.SESSION_KV.get('db:initialized');
      if (!initialized) {
        await ensureSchema(env.DB);
        await seedDatabase(db, env);
        await env.SESSION_KV.put('db:initialized', 'true');
      }

      const stripe = new Stripe(env.STRIPE_SECRET_KEY || '', { apiVersion: '2026-06-24.dahlia' });

      // ── Products ──────────────────────────────────────────────────────
      if (path === '/api/products' && method === 'GET') {
        const filters = [];
        const params = [];
        const gender = url.searchParams.get('gender');
        const category = url.searchParams.get('category');
        if (gender) { filters.push('gender = ?'); params.push(gender); }
        if (category) { filters.push('category = ?'); params.push(category); }
        const where = filters.length ? ` WHERE ${filters.join(' AND ')}` : '';
        const rows = await db.all(`SELECT * FROM products${where} ORDER BY id`, ...params);
        return json(rows.map(normalizeProduct), 200, env);
      }

      {
        const m = matchRoute('GET', path, '/api/products/:id', method);
        if (m) {
          const row = await db.get('SELECT * FROM products WHERE id = ?', Number(m.id));
          if (!row) return json({ error: 'Product not found' }, 404, env);
          return json(normalizeProduct(row), 200, env);
        }
      }

      // ── Products: Create (Admin) ────────────────────────────────────
      if (path === '/api/products' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const body = await readBody(request);
        const { name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material, images } = body;
        if (!name || !price || !image || !category || !gender) {
          return json({ error: 'Name, price, image, category, and gender are required' }, 400, env);
        }
        const productImages = images && images.length ? JSON.stringify(images) : JSON.stringify([image, image, image, image]);
        const result = await db.run(
          `INSERT INTO products (name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material, images) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
          name, Number(price), originalPrice ? Number(originalPrice) : null, image, category, gender,
          isNew ? 1 : 0, isBestseller ? 1 : 0, isTrending ? 1 : 0,
          Number(rating) || 0, Number(reviews) || 0,
          JSON.stringify(colors || []), JSON.stringify(sizes || []),
          description || '', material || '', productImages
        );
        const created = await db.get('SELECT * FROM products WHERE id = ?', result.lastID);
        return json(normalizeProduct(created), 201, env);
      }

      // ── Products: Update (Admin) ────────────────────────────────────
      {
        const m = matchRoute('PUT', path, '/api/products/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const body = await readBody(request);
          const existing = await db.get('SELECT * FROM products WHERE id = ?', Number(m.id));
          if (!existing) return json({ error: 'Product not found' }, 404, env);
          const { name, price, originalPrice, image, category, gender, isNew, isBestseller, isTrending, rating, reviews, colors, sizes, description, material, images } = body;
          const existingImages = existing.images ? JSON.parse(existing.images) : [existing.image, existing.image, existing.image, existing.image];
          const updatedImages = images && images.length ? JSON.stringify(images) : JSON.stringify(existingImages);
          await db.run(
            `UPDATE products SET name=?, price=?, originalPrice=?, image=?, category=?, gender=?, isNew=?, isBestseller=?, isTrending=?, rating=?, reviews=?, colors=?, sizes=?, description=?, material=?, images=? WHERE id=?`,
            name ?? existing.name, price ? Number(price) : existing.price,
            originalPrice !== undefined ? (originalPrice ? Number(originalPrice) : null) : existing.originalPrice,
            image ?? existing.image, category ?? existing.category, gender ?? existing.gender,
            isNew !== undefined ? (isNew ? 1 : 0) : existing.isNew,
            isBestseller !== undefined ? (isBestseller ? 1 : 0) : existing.isBestseller,
            isTrending !== undefined ? (isTrending ? 1 : 0) : existing.isTrending,
            rating !== undefined ? Number(rating) : existing.rating,
            reviews !== undefined ? Number(reviews) : existing.reviews,
            colors ? JSON.stringify(colors) : existing.colors,
            sizes ? JSON.stringify(sizes) : existing.sizes,
            description ?? existing.description, material ?? existing.material,
            updatedImages,
            Number(m.id)
          );
          const updated = await db.get('SELECT * FROM products WHERE id = ?', Number(m.id));
          return json(normalizeProduct(updated), 200, env);
        }
      }

      // ── Products: Delete (Admin) ────────────────────────────────────
      {
        const m = matchRoute('DELETE', path, '/api/products/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const existing = await db.get('SELECT * FROM products WHERE id = ?', Number(m.id));
          if (!existing) return json({ error: 'Product not found' }, 404, env);
          await db.run('DELETE FROM products WHERE id = ?', Number(m.id));
          return json({ success: true, message: 'Product deleted' }, 200, env);
        }
      }

      // ── Categories ────────────────────────────────────────────────────
      if (path === '/api/categories' && method === 'GET') {
        const rows = await db.all('SELECT * FROM categories ORDER BY name');
        return json(rows, 200, env);
      }

      // ── Product Reviews: Get by product ────────────────────────────
      {
        const m = matchRoute('GET', path, '/api/products/:id/reviews', method);
        if (m) {
          const rows = await db.all('SELECT * FROM product_reviews WHERE productId = ? ORDER BY createdAt DESC', Number(m.id));
          return json(rows.map(r => ({ ...r, verified: Boolean(r.verified) })), 200, env);
        }
      }

      // ── Product Reviews: Add ───────────────────────────────────────
      {
        const m = matchRoute('POST', path, '/api/products/:id/reviews', method);
        if (m) {
          const body = await readBody(request);
          const { userName, rating, text } = body;
          if (!userName || !rating || !text) {
            return json({ error: 'userName, rating, and text are required' }, 400, env);
          }
          let userId = null;
          let verified = 0;
          const sessionUser = await getSessionUser(request, env);
          if (sessionUser) {
            userId = sessionUser.id;
            verified = 1;
          }
          const result = await db.run(
            `INSERT INTO product_reviews (productId, userId, userName, rating, text, verified, createdAt) VALUES (?,?,?,?,?,?,?)`,
            Number(m.id), userId, userName, Number(rating), text, verified, new Date().toISOString()
          );
          return json({ id: result.lastID, message: 'Review submitted' }, 201, env);
        }
      }

      // ── Product Reviews: Delete (Admin) ────────────────────────────
      {
        const m = matchRoute('DELETE', path, '/api/admin/product-reviews/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const existing = await db.get('SELECT * FROM product_reviews WHERE id = ?', Number(m.id));
          if (!existing) return json({ error: 'Review not found' }, 404, env);
          await db.run('DELETE FROM product_reviews WHERE id = ?', Number(m.id));
          return json({ success: true, message: 'Review deleted' }, 200, env);
        }
      }

      // ── Reviews ───────────────────────────────────────────────────────
      if (path === '/api/reviews' && method === 'GET') {
        const rows = await db.all('SELECT * FROM reviews ORDER BY id');
        return json(rows.map(normalizeReview), 200, env);
      }

      // ── Deals ─────────────────────────────────────────────────────────
      if (path === '/api/deals' && method === 'GET') {
        const rows = await db.all('SELECT * FROM deals WHERE active = 1 ORDER BY createdAt DESC');
        return json(rows.map(normalizeDeal), 200, env);
      }

      // ── Product API (compatibility) ───────────────────────────────────
      if ((path === '/product-api' || path === '/api/product-api') && method === 'GET') {
        const rows = await db.all('SELECT * FROM products ORDER BY id');
        return json(rows.map(normalizeProduct), 200, env);
      }

      // ── Shipping Methods (compatibility) ──────────────────────────────
      if ((path === '/shipping-methods' || path === '/api/shipping-methods') && method === 'GET') {
        return json([
          { id:'standard',name:'Standard Shipping',price:5.99,estimatedDays:'3-5 business days',description:'Standard ground shipping',freeThreshold:100 },
          { id:'express',name:'Express Shipping',price:12.99,estimatedDays:'1-2 business days',description:'Expedited shipping' },
          { id:'overnight',name:'Overnight Shipping',price:24.99,estimatedDays:'Next business day',description:'Overnight delivery',available:true },
          { id:'priority',name:'Priority Shipping',price:8.99,estimatedDays:'2-3 business days',description:'Priority mail with tracking',includesTracking:true },
        ], 200, env);
      }

      // ── Auth: Register ────────────────────────────────────────────────
      if (path === '/api/auth/register' && method === 'POST') {
        const { name, email, password } = await readBody(request);
        if (!name || !email || !password) return json({ error: 'Name, email, and password are required' }, 400, env);
        const existing = await db.get('SELECT * FROM users WHERE email = ?', email);
        if (existing) return json({ error: 'Email already in use' }, 409, env);
        const hashedPw = await hashPassword(password);
        const result = await db.run('INSERT INTO users (name,email,wishlist,notifyDeals,password,role) VALUES (?,?,?,?,?,?)', name, email, '[]', 1, hashedPw, 'customer');
        const newUser = await db.get('SELECT * FROM users WHERE id = ?', result.lastID);
        const token = createSessionToken();
        await env.SESSION_KV.put(`session:${token}`, String(newUser.id), { expirationTtl: 86400 * 30 });
        return json({ token, user: normalizeUser(newUser) }, 201, env);
      }

      // ── Auth: Login ───────────────────────────────────────────────────
      if (path === '/api/auth/login' && method === 'POST') {
        const { email, password } = await readBody(request);
        if (!email || !password) return json({ error: 'Email and password are required' }, 400, env);
        const row = await db.get('SELECT * FROM users WHERE email = ?', email);
        if (!row || !(await verifyPassword(password, row.password))) {
          return json({ error: 'Invalid email or password' }, 401, env);
        }
        const token = createSessionToken();
        await env.SESSION_KV.put(`session:${token}`, String(row.id), { expirationTtl: 86400 * 30 });
        return json({ token, user: normalizeUser(row) }, 200, env);
      }

      // ── Auth: Me ──────────────────────────────────────────────────────
      if (path === '/api/auth/me' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(user, 200, env);
      }

      // ── User ──────────────────────────────────────────────────────────
      if (path === '/api/user' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(user, 200, env);
      }

      // ── User Preferences ──────────────────────────────────────────────
      if (path === '/api/user/preferences' && method === 'PUT') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const { notifyDeals } = await readBody(request);
        if (typeof notifyDeals !== 'boolean') return json({ error: 'notifyDeals must be a boolean' }, 400, env);
        await db.run('UPDATE users SET notifyDeals = ? WHERE id = ?', notifyDeals ? 1 : 0, user.id);
        const row = await db.get('SELECT * FROM users WHERE id = ?', user.id);
        return json(normalizeUser(row), 200, env);
      }

      // ── Cart ──────────────────────────────────────────────────────────
      if (path === '/api/cart' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const row = await db.get('SELECT * FROM carts WHERE userId = ?', user.id);
        if (!row) {
          await db.run('INSERT INTO carts (userId,items,updatedAt) VALUES (?,?,?)', user.id, '[]', new Date().toISOString());
          return json({ items: [] }, 200, env);
        }
        return json({ items: JSON.parse(row.items) }, 200, env);
      }

      if (path === '/api/cart' && method === 'PUT') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const { items } = await readBody(request);
        if (!Array.isArray(items)) return json({ error: 'Items must be an array' }, 400, env);
        for (const item of items) {
          if (!item.product || !item.quantity || !item.size || !item.color) {
            return json({ error: 'Invalid cart item structure' }, 400, env);
          }
        }
        const now = new Date().toISOString();
        await db.run('INSERT OR REPLACE INTO carts (userId,items,updatedAt) VALUES (?,?,?)', user.id, JSON.stringify(items), now);
        return json({ success: true, updatedAt: now }, 200, env);
      }

      // ── Wishlist ──────────────────────────────────────────────────────
      if (path === '/api/wishlist' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const row = await db.get('SELECT wishlist FROM users WHERE id = ?', user.id);
        if (!row) return json({ error: 'User not found' }, 404, env);
        return json({ wishlist: JSON.parse(row.wishlist) }, 200, env);
      }

      if (path === '/api/wishlist' && method === 'PUT') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const { wishlist } = await readBody(request);
        if (!Array.isArray(wishlist)) return json({ error: 'Wishlist must be an array' }, 400, env);
        for (const item of wishlist) {
          if (typeof item !== 'number') return json({ error: 'Wishlist must contain only product IDs' }, 400, env);
        }
        await db.run('UPDATE users SET wishlist = ? WHERE id = ?', JSON.stringify(wishlist), user.id);
        return json({ success: true, wishlist }, 200, env);
      }

      // ── Orders ────────────────────────────────────────────────────────
      if (path === '/api/orders' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const rows = await db.all('SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC', user.id);
        return json(rows.map(normalizeOrder), 200, env);
      }

      // ── Order Status ──────────────────────────────────────────────────
      {
        const m = matchRoute('GET', path, '/api/order/:id/status', method);
        if (m) {
          const order = await db.get('SELECT * FROM orders WHERE id = ?', m.id);
          if (!order) return json({ error: 'Order not found' }, 404, env);
          return json({
            id: order.id, orderNumber: order.orderNumber, status: order.status,
            shippingMethod: order.shippingMethod, shippingMethodName: order.shippingMethodName,
            total: order.total, shipping: order.shipping, createdAt: order.createdAt,
          }, 200, env);
        }
      }

      // ── Checkout ──────────────────────────────────────────────────────
      if (path === '/api/checkout' && method === 'POST') {
        const { items, shippingMethodId, shippingAddress, shippingRate } = await readBody(request);
        if (!Array.isArray(items) || items.length === 0) return json({ error: 'Cart is empty' }, 400, env);
        if (!shippingMethodId) return json({ error: 'Shipping method is required' }, 400, env);
        if (!shippingAddress || !shippingAddress.country) return json({ error: 'Shipping address is required' }, 400, env);
        if (!env.STRIPE_SECRET_KEY || env.STRIPE_SECRET_KEY.trim() === '') {
          return json({ error: 'Stripe is not configured.' }, 500, env);
        }

        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);

        const cartTotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

        let shippingCost = 0;
        let shippingMethodName = '';
        let estimatedDelivery = null;
        let shippoRateId = null;
        let carrierName = null;

        if (shippingRate && shippingRate.amount) {
          shippingCost = shippingRate.amount;
          shippingMethodName = shippingRate.service ? `${shippingRate.provider || shippingRate.carrier} ${shippingRate.service}` : shippingMethodId;
          estimatedDelivery = shippingRate.estimatedDelivery || shippingRate.estimated_delivery_date || null;
          shippoRateId = shippingRate.shippoRateId || shippingRate.id || null;
          carrierName = shippingRate.provider || shippingRate.carrier || null;
        } else {
          switch (shippingMethodId) {
            case 'standard':
              shippingCost = cartTotal >= 100 ? 0 : (cartTotal >= 50 ? 3.99 : 5.99);
              shippingMethodName = 'Standard Shipping (3-5 business days)';
              estimatedDelivery = calculateDateOffset(5);
              break;
            case 'express':
              shippingCost = shippingAddress.country !== 'US' ? 24.99 : 12.99;
              if (itemCount > 5) shippingCost += 5;
              shippingMethodName = 'Express Shipping (1-2 business days)';
              estimatedDelivery = calculateDateOffset(2);
              break;
            case 'overnight':
              shippingCost = (shippingAddress.postalCode && shippingAddress.postalCode.startsWith('9')) ? 19.99 : 24.99;
              shippingMethodName = 'Overnight Shipping (Next business day)';
              estimatedDelivery = calculateDateOffset(1);
              break;
            case 'priority':
              shippingCost = 8.99;
              shippingMethodName = 'Priority Shipping (2-3 business days)';
              estimatedDelivery = calculateDateOffset(3);
              break;
            default:
              return json({ error: 'Invalid shipping method' }, 400, env);
          }
        }

        const totalWithShipping = cartTotal + shippingCost;
        const orderNumber = `MU-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        const orderResult = await db.run(
          'INSERT INTO orders (orderNumber,userId,status,total,shipping,shippingMethod,shippingMethodName,items,createdAt) VALUES (?,?,?,?,?,?,?,?,?)',
          orderNumber, user.id, 'pending', totalWithShipping, shippingCost, shippingMethodId, shippingMethodName, JSON.stringify(items), new Date().toISOString()
        );
        const orderId = orderResult.lastID;

        if (shippoRateId && env.SHIPPO_API_KEY) {
          try {
            const shipment = await createShipment({
              orderId, orderNumber,
              toAddress: {
                name: shippingAddress.name || 'Customer',
                street1: shippingAddress.street || shippingAddress.street1 || '',
                city: shippingAddress.city,
                state: shippingAddress.state,
                zip: shippingAddress.postalCode || shippingAddress.zip,
                country: shippingAddress.country || 'US',
              },
              fromAddress: DEFAULT_ORIGIN,
              carrier: carrierName,
              service: shippingMethodName,
              weight: 32,
              rateId: shippoRateId,
            }, env.SHIPPO_API_KEY);

            if (shipment) {
              await db.run(
                'INSERT INTO shipments (orderId,orderNumber,status,carrier,service,trackingNumber,labelUrl,estimatedDelivery,weight,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
                orderId, orderNumber, shipment.status || 'pending',
                shipment.carrier || carrierName || 'Unknown',
                shipment.service || shippingMethodName,
                shipment.trackingNumber || null,
                shipment.labelUrl || null,
                shipment.estimatedDelivery || estimatedDelivery || null,
                shipment.weight || null,
                new Date().toISOString(), new Date().toISOString()
              );
            }
          } catch (shipErr) {
            console.error('Shippo shipment creation failed:', shipErr);
          }
        }

        const line_items = items.map((item) => ({
          price_data: {
            currency: 'usd',
            product_data: { name: item.product.name, images: [item.product.image] },
            unit_amount: Math.round(item.product.price * 100),
          },
          quantity: item.quantity,
        }));
        if (shippingCost > 0) {
          line_items.push({
            price_data: {
              currency: 'usd',
              product_data: { name: shippingMethodName },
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
            success_url: `${url.origin}/?success=1&orderId=${orderId}`,
            cancel_url: `${url.origin}/?canceled=1&orderId=${orderId}`,
            metadata: { orderId: String(orderId), orderNumber, shippingMethod: shippingMethodId, shippingMethodName, userId: String(user.id), estimatedDelivery: estimatedDelivery || '' },
          });
          await db.run('UPDATE orders SET status = ? WHERE id = ?', 'processing', orderId);
          return json({
            url: session.url, orderId, orderNumber,
            shipping: { method: shippingMethodId, name: shippingMethodName, cost: shippingCost, estimatedDelivery, carrier: carrierName, shippoRateId },
            totals: { subtotal: cartTotal, shipping: shippingCost, total: totalWithShipping },
          }, 200, env);
        } catch (error) {
          let errorMessage = 'Unable to create checkout session';
          if (error.type === 'StripeAuthenticationError') errorMessage = 'Stripe authentication failed.';
          else if (error.message) errorMessage = `Payment error: ${error.message}`;
          return json({ error: errorMessage }, 500, env);
        }
      }

      // ── Shipping: Rates ───────────────────────────────────────────────
      if (path === '/api/shipping/rates' && method === 'POST') {
        try {
          const { cartItems, toZip = '10001', toCity = 'New York', toState = 'NY', toCountry = 'US', weight = 32, street1 } = await readBody(request);
          if (!toZip || !toCountry) return json({ error: 'Destination ZIP and country are required' }, 400, env);
          const shippoKey = env.SHIPPO_API_KEY || null;
          const aramexCreds = getAramexCredentials(env);
          const result = await getShippingRates({ cartItems, toZip, toCountry, toCity, toState, weight, street1 }, shippoKey, aramexCreds);
          const rates = result.rates || result;
          return json({ rates, source: shippoKey ? 'shippo' : 'fallback', error: result.error || null }, 200, env);
        } catch (error) {
          return json({ error: error.message || 'Failed to fetch shipping rates' }, 500, env);
        }
      }

      // ── Shipping: Shippo Rates ────────────────────────────────────────
      if (path === '/api/shipping/rates/shippo' && method === 'POST') {
        try {
          const { cartItems, toZip, toCity, toState, toCountry, weight, street1 } = await readBody(request);
          const shippoKey = env.SHIPPO_API_KEY || null;
          const aramexCreds = getAramexCredentials(env);
          const result = await getShippoRates({ cartItems, toZip, toCountry, toCity, toState, weight, street1 }, shippoKey, aramexCreds);
          const rates = result.rates || result;
          return json({ rates, source: shippoKey ? 'shippo' : 'fallback', error: result.error || null }, 200, env);
        } catch (error) {
          return json({ error: error.message || 'Failed to fetch Shippo rates' }, 500, env);
        }
      }

      // ── Shipping: Validate Address ────────────────────────────────────
      if (path === '/api/shipping/validate-address' && method === 'POST') {
        try {
          const { address } = await readBody(request);
          if (!address || !address.zip || !address.country) return json({ error: 'Address, ZIP, and country are required' }, 400, env);
          const result = await validateAddress(address);
          return json(result, 200, env);
        } catch (error) {
          return json({ error: error.message || 'Failed to validate address' }, 500, env);
        }
      }

      // ── Shipping: Calculate ───────────────────────────────────────────
      if (path === '/api/shipping/calculate' && method === 'POST') {
        try {
          const { cartItems, country, postalCode } = await readBody(request);
          if (!Array.isArray(cartItems) || !country) return json({ error: 'Cart items and country are required' }, 400, env);
          const cartTotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
          const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
          const shippingMethods = [];
          let standardPrice = cartTotal >= 100 ? 0 : (cartTotal >= 50 ? 3.99 : 5.99);
          shippingMethods.push({ id:'standard',name:'Standard Shipping',price:standardPrice,estimatedDays:'3-5 business days',description:'Standard ground shipping',freeThreshold:100,isFree:cartTotal >= 100 });
          let expressPrice = country !== 'US' ? 24.99 : 12.99;
          if (itemCount > 5) expressPrice += 5;
          shippingMethods.push({ id:'express',name:'Express Shipping',price:expressPrice,estimatedDays:'1-2 business days',description:'Expedited shipping',international:country !== 'US' });
          if (country === 'US') {
            let overnightPrice = (postalCode && postalCode.startsWith('9')) ? 19.99 : 24.99;
            shippingMethods.push({ id:'overnight',name:'Overnight Shipping',price:overnightPrice,estimatedDays:'Next business day',description:'Overnight delivery',available:true });
          }
          shippingMethods.push({ id:'priority',name:'Priority Shipping',price:8.99,estimatedDays:'2-3 business days',description:'Priority mail with tracking',includesTracking:true });
          return json({ shippingMethods, cartTotal, itemCount, country, calculatedAt: new Date().toISOString() }, 200, env);
        } catch (error) {
          return json({ error: 'Unable to calculate shipping' }, 500, env);
        }
      }

      // ── Shipping: Create Label ────────────────────────────────────────
      if (path === '/api/shipping/create-label' && method === 'POST') {
        try {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: 'Not authenticated' }, 401, env);
          const { orderId, carrier, service, toAddress, weight, rateId } = await readBody(request);
          if (!orderId) return json({ error: 'Order ID is required' }, 400, env);
          const order = await db.get('SELECT * FROM orders WHERE id = ?', orderId);
          if (!order) return json({ error: 'Order not found' }, 404, env);

          const shippoKey = env.SHIPPO_API_KEY || null;
          const shipment = await createShipment({
            orderId, orderNumber: order.orderNumber,
            toAddress: toAddress || {
              name: 'Customer',
              street1: '456 Customer Ave',
              city: 'New York',
              state: 'NY',
              zip: '10001',
              country: 'US',
            },
            fromAddress: DEFAULT_ORIGIN,
            carrier: carrier || 'USPS',
            service: service || 'Standard',
            weight: weight || 32,
            rateId: rateId || null,
          }, shippoKey);

          const estimatedDelivery = shipment.estimatedDelivery || calculateDateOffset(3);

          await db.run(
            'INSERT INTO shipments (orderId,orderNumber,status,carrier,service,trackingNumber,labelUrl,estimatedDelivery,weight,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
            orderId, order.orderNumber, shipment.status || 'pending',
            shipment.carrier || carrier || 'Unknown',
            shipment.service || service || 'Standard',
            shipment.trackingNumber || null,
            shipment.labelUrl || null,
            estimatedDelivery,
            weight || null,
            new Date().toISOString(), new Date().toISOString()
          );
          await db.run('UPDATE orders SET status = ? WHERE id = ?', 'shipped', orderId);
          return json({
            ...shipment,
            estimatedDelivery,
            message: 'Label created and order marked as shipped',
          }, 200, env);
        } catch (error) {
          return json({ error: error.message || 'Failed to create shipment' }, 500, env);
        }
      }

      // ── Shipping: Track ───────────────────────────────────────────────
      {
        const m = matchRoute('GET', path, '/api/shipping/track/:trackingNumber', method);
        if (m) {
          try {
            const carrier = url.searchParams.get('carrier');
            if (!m.trackingNumber || !carrier) return json({ error: 'Tracking number and carrier are required' }, 400, env);
            const shippoKey = env.SHIPPO_API_KEY || null;
            const aramexCreds = getAramexCredentials(env);
            const tracking = await trackShipment(m.trackingNumber, carrier, shippoKey, aramexCreds);

            const shipment = await db.get(
              'SELECT * FROM shipments WHERE trackingNumber = ?',
              m.trackingNumber
            );
            if (shipment && tracking.status !== 'unknown') {
              await db.run(
                'UPDATE shipments SET status = ?, updatedAt = ? WHERE id = ?',
                tracking.status, new Date().toISOString(), shipment.id
              );
              if (tracking.status === 'delivered') {
                await db.run('UPDATE orders SET status = ? WHERE id = ?', 'delivered', shipment.orderId);
              }
              if (tracking.events && tracking.events.length > 0) {
                for (const evt of tracking.events) {
                  const existingEvent = await db.get(
                    'SELECT id FROM tracking_events WHERE shipmentId = ? AND timestamp = ?',
                    shipment.id, evt.timestamp
                  );
                  if (!existingEvent) {
                    await db.run(
                      'INSERT INTO tracking_events (shipmentId, timestamp, status, location, details, createdAt) VALUES (?,?,?,?,?,?)',
                      shipment.id, evt.timestamp, evt.status, evt.location, evt.details, new Date().toISOString()
                    );
                  }
                }
              }
            }

            return json(tracking, 200, env);
          } catch (error) {
            return json({ error: error.message || 'Failed to track shipment' }, 500, env);
          }
        }
      }

      // ── Order Shipment ────────────────────────────────────────────────
      {
        const m = matchRoute('GET', path, '/api/orders/:orderId/shipment', method);
        if (m) {
          try {
            const user = await getSessionUser(request, env);
            if (!user) return json({ error: 'Not authenticated' }, 401, env);
            const shipment = await db.get(
              'SELECT s.*, o.orderNumber FROM shipments s JOIN orders o ON s.orderId = o.id WHERE s.orderId = ? AND o.userId = ?',
              m.orderId, user.id
            );
            if (!shipment) return json({ error: 'Shipment not found' }, 404, env);
            const events = await db.all('SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC', shipment.id);
            return json({ ...shipment, events }, 200, env);
          } catch (error) {
            return json({ error: error.message || 'Failed to fetch shipment' }, 500, env);
          }
        }
      }

      // ── Addresses ─────────────────────────────────────────────────────
      if (path === '/api/addresses' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const addresses = await db.all('SELECT * FROM addresses WHERE userId = ? ORDER BY isDefault DESC, createdAt DESC', user.id);
        return json(addresses.map(a => ({ ...a, isDefault: Boolean(a.isDefault) })), 200, env);
      }

      if (path === '/api/addresses' && method === 'POST') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        const { name, street1, street2, city, state, zip, country = 'US', isDefault = false } = await readBody(request);
        if (!name || !street1 || !city || !state || !zip) return json({ error: 'Missing required address fields' }, 400, env);
        if (isDefault) await db.run('UPDATE addresses SET isDefault = 0 WHERE userId = ?', user.id);
        const result = await db.run(
          'INSERT INTO addresses (userId,name,street1,street2,city,state,zip,country,isDefault,createdAt) VALUES (?,?,?,?,?,?,?,?,?,?)',
          user.id, name, street1, street2 || null, city, state, zip, country, isDefault ? 1 : 0, new Date().toISOString()
        );
        return json({ id: result.lastID, userId: user.id, name, street1, street2, city, state, zip, country, isDefault }, 201, env);
      }

      {
        const m = matchRoute('DELETE', path, '/api/addresses/:addressId', method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: 'Not authenticated' }, 401, env);
          const address = await db.get('SELECT * FROM addresses WHERE id = ? AND userId = ?', m.addressId, user.id);
          if (!address) return json({ error: 'Address not found' }, 404, env);
          await db.run('DELETE FROM addresses WHERE id = ?', m.addressId);
          return json({ success: true }, 200, env);
        }
      }

      // ── Admin: Dashboard ──────────────────────────────────────────────
      if (path === '/api/admin/dashboard' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const [metrics, recentOrders, statusBreakdown, revenue, shipping] = await Promise.all([
          getDashboardMetrics(db), getRecentOrders(db, 5), getOrderStatusBreakdown(db), getRevenueMetrics(db), getShippingMetrics(db),
        ]);

        const ordersWithShipments = await Promise.all(
          recentOrders.map(async (order) => {
            const shipment = await db.get(
              'SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1',
              order.id
            );
            const trackingEvents = shipment ? await db.all(
              'SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC LIMIT 5',
              shipment.id
            ) : [];
            return { ...order, shipment: shipment || null, trackingEvents };
          })
        );

        return json({ metrics: metrics.metrics, recentOrders: ordersWithShipments, orderStatus: statusBreakdown, revenue, shipping, timestamp: new Date().toISOString() }, 200, env);
      }

      // ── Admin: All Orders with Shipments ──────────────────────────────
      if (path === '/api/admin/orders' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const orders = await db.all('SELECT * FROM orders ORDER BY createdAt DESC LIMIT 50');
        const ordersWithShipments = await Promise.all(
          orders.map(async (order) => {
            const shipment = await db.get(
              'SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1',
              order.id
            );
            const user = await db.get('SELECT email, name FROM users WHERE id = ?', order.userId);
            return {
              ...order,
              items: JSON.parse(order.items),
              userEmail: user?.email || 'Guest',
              userName: user?.name || 'Guest',
              shipment: shipment || null,
            };
          })
        );
        return json(ordersWithShipments, 200, env);
      }

      if (path === '/api/admin/products/performance' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getProductPerformance(db), 200, env);
      }

      if (path === '/api/admin/sales/trends' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getSalesTrends(db), 200, env);
      }

      if (path === '/api/admin/customers/metrics' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getCustomerMetrics(db), 200, env);
      }

      if (path === '/api/admin/revenue' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getRevenueMetrics(db), 200, env);
      }

      if (path === '/api/admin/shipping' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        return json(await getShippingMetrics(db), 200, env);
      }

      if (path === '/api/admin/users' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const users = await db.all('SELECT id, name, email, role FROM users ORDER BY id DESC');
        return json(users, 200, env);
      }

      {
        const m = matchRoute('GET', path, '/api/admin/orders/:orderId/fulfill', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const order = await db.get('SELECT * FROM orders WHERE id = ?', m.orderId);
          if (!order) return json({ error: 'Order not found' }, 404, env);
          const shipment = await db.get('SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1', m.orderId);
          const trackingEvents = shipment ? await db.all('SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC', shipment.id) : [];
          return json({
            id: order.id, orderNumber: order.orderNumber, status: order.status,
            items: JSON.parse(order.items), total: order.total, shipping: order.shipping,
            shippingMethod: order.shippingMethod, shippingMethodName: order.shippingMethodName, createdAt: order.createdAt,
            shipment: shipment || null, trackingEvents,
          }, 200, env);
        }
      }

      {
        const m = matchRoute('POST', path, '/api/admin/orders/:orderId/update-status', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { status } = await readBody(request);
          const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
          if (!validStatuses.includes(status)) return json({ error: 'Invalid status' }, 400, env);
          await db.run('UPDATE orders SET status = ? WHERE id = ?', status, m.orderId);
          if (status === 'delivered') {
            await db.run('UPDATE shipments SET status = ?, actualDelivery = ?, updatedAt = ? WHERE orderId = ?',
              'delivered', new Date().toISOString(), new Date().toISOString(), m.orderId);
          }
          const order = await db.get('SELECT * FROM orders WHERE id = ?', m.orderId);
          return json({ success: true, order: { id: order.id, orderNumber: order.orderNumber, status: order.status } }, 200, env);
        }
      }

      // ── Admin: Ship Order ────────────────────────────────────────────
      if (path === '/api/admin/orders/ship' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { orderId, carrier, service, rateId } = await readBody(request);
        if (!orderId) return json({ error: 'Order ID is required' }, 400, env);
        const order = await db.get('SELECT * FROM orders WHERE id = ?', orderId);
        if (!order) return json({ error: 'Order not found' }, 404, env);

        const shippoKey = env.SHIPPO_API_KEY || null;
        const shipment = await createShipment({
          orderId, orderNumber: order.orderNumber,
          toAddress: {
            name: 'Customer',
            street1: '456 Customer Ave',
            city: 'New York',
            state: 'NY',
            zip: '10001',
            country: 'US',
          },
          fromAddress: DEFAULT_ORIGIN,
          carrier: carrier || 'USPS',
          service: service || 'Standard',
          weight: 32,
          rateId: rateId || null,
        }, shippoKey);

        const estimatedDelivery = shipment.estimatedDelivery || calculateDateOffset(3);

        await db.run(
          'INSERT INTO shipments (orderId,orderNumber,status,carrier,service,trackingNumber,labelUrl,estimatedDelivery,weight,createdAt,updatedAt) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
          orderId, order.orderNumber, shipment.status || 'pending',
          shipment.carrier || carrier || 'Unknown',
          shipment.service || service || 'Standard',
          shipment.trackingNumber || null,
          shipment.labelUrl || null,
          estimatedDelivery,
          null,
          new Date().toISOString(), new Date().toISOString()
        );
        await db.run('UPDATE orders SET status = ? WHERE id = ?', 'shipped', orderId);

        return json({
          success: true,
          message: 'Order shipped successfully',
          shipment: {
            carrier: shipment.carrier || carrier,
            service: shipment.service || service,
            trackingNumber: shipment.trackingNumber,
            estimatedDelivery,
            labelUrl: shipment.labelUrl,
          },
        }, 200, env);
      }

      // ── Admin: Track Shipment ─────────────────────────────────────────
      if (path === '/api/admin/shipping/track' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { trackingNumber, carrier } = await readBody(request);
        if (!trackingNumber || !carrier) return json({ error: 'Tracking number and carrier are required' }, 400, env);
        const shippoKey = env.SHIPPO_API_KEY || null;
        const aramexCreds = getAramexCredentials(env);
        const tracking = await trackShipment(trackingNumber, carrier, shippoKey, aramexCreds);
        return json(tracking, 200, env);
      }

      // ── Admin: Get Shipping Rates ─────────────────────────────────────
      if (path === '/api/admin/shipping/rates' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { toZip, toCity, toState, toCountry, weight, street1, items } = await readBody(request);
        const shippoKey = env.SHIPPO_API_KEY || null;
        const aramexCreds = getAramexCredentials(env);
        const result = await getShippingRates({
          cartItems: items || [],
          toZip: toZip || '10001',
          toCity: toCity || 'New York',
          toState: toState || 'NY',
          toCountry: toCountry || 'US',
          weight: weight || 32,
          street1,
        }, shippoKey, aramexCreds);
        const rates = result.rates || result;
        return json({ rates, source: shippoKey ? 'shippo' : 'fallback', error: result.error || null }, 200, env);
      }

      // ── User Dashboard ────────────────────────────────────────────────
      if (path === '/api/user/orders' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(await getUserOrders(db, user.id), 200, env);
      }

      {
        const m = matchRoute('GET', path, '/api/user/orders/:orderId', method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: 'Not authenticated' }, 401, env);
          const order = await getOrderWithTracking(db, m.orderId, user.id);
          if (!order) return json({ error: 'Order not found' }, 404, env);
          return json(order, 200, env);
        }
      }

      {
        const m = matchRoute('GET', path, '/api/user/orders/:orderId/tracking', method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: 'Not authenticated' }, 401, env);
          const order = await db.get('SELECT id FROM orders WHERE id = ? AND userId = ?', m.orderId, user.id);
          if (!order) return json({ error: 'Order not found' }, 404, env);
          return json(await getTrackingTimeline(db, m.orderId), 200, env);
        }
      }

      {
        const m = matchRoute('GET', path, '/api/user/orders/:orderId/return-eligibility', method);
        if (m) {
          const user = await getSessionUser(request, env);
          if (!user) return json({ error: 'Not authenticated' }, 401, env);
          return json(await checkReturnEligibility(db, m.orderId, user.id), 200, env);
        }
      }

      if (path === '/api/user/stats' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(await getUserOrderStats(db, user.id), 200, env);
      }

      if (path === '/api/user/recently-shipped' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(await getRecentlyShippedOrders(db, user.id), 200, env);
      }

      if (path === '/api/user/activity' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(await getUserActivityTimeline(db, user.id), 200, env);
      }

      if (path === '/api/user/wishlist-items' && method === 'GET') {
        const user = await getSessionUser(request, env);
        if (!user) return json({ error: 'Not authenticated' }, 401, env);
        return json(await getUserWishlist(db, user.id), 200, env);
      }

      // ── Stripe Webhook ────────────────────────────────────────────────
      if (path === '/api/webhook/stripe' && method === 'POST') {
        const sig = request.headers.get('stripe-signature');
        const body = await request.text();
        let event;
        try {
          event = stripe.webhooks.constructEvent(body, sig, env.STRIPE_WEBHOOK_SECRET || 'whsec_test_secret');
        } catch (err) {
          return new Response(`Webhook Error: ${err.message}`, { status: 400 });
        }
        if (event.type === 'checkout.session.completed') {
          const session = event.data.object;
          try {
            await db.run('UPDATE orders SET status = ? WHERE id = ?', 'paid', session.metadata.orderId);
          } catch (error) {
            console.error('Error processing webhook:', error);
          }
        }
        return json({ received: true }, 200, env);
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Reviews Management
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/reviews' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const reviews = await db.all('SELECT * FROM reviews ORDER BY date DESC');
        return json({ reviews }, 200, env);
      }
      if (path === '/api/admin/reviews' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const body = await readBody(request);
        const { name, location, rating, text, product, verified, avatar } = body;
        if (!name || !text || !product) return json({ error: 'Name, text, and product are required' }, 400, env);
        const result = await db.run(
          'INSERT INTO reviews (name, location, rating, date, text, product, verified, avatar) VALUES (?,?,?,?,?,?,?,?)',
          name, location || '', rating || 5, new Date().toISOString(), text, product, verified ? 1 : 0, avatar || ''
        );
        return json({ id: result.lastID, message: 'Review created' }, 201, env);
      }
      {
        const m = matchRoute('DELETE', path, '/api/admin/reviews/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          await db.run('DELETE FROM reviews WHERE id = ?', m.id);
          return json({ message: 'Review deleted' }, 200, env);
        }
      }
      {
        const m = matchRoute('PUT', path, '/api/admin/reviews/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const body = await readBody(request);
          const { name, location, rating, text, product, verified, avatar } = body;
          const verifiedVal = verified !== undefined ? (verified ? 1 : 0) : null;
          await db.run(
            'UPDATE reviews SET name=COALESCE(?,name), location=COALESCE(?,location), rating=COALESCE(?,rating), text=COALESCE(?,text), product=COALESCE(?,product), verified=COALESCE(?,verified), avatar=COALESCE(?,avatar) WHERE id=?',
            name || null, location || null, rating || null, text || null, product || null, verifiedVal, avatar || null, m.id
          );
          return json({ message: 'Review updated' }, 200, env);
        }
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Returns & Refunds Management
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/returns' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const returns = await db.all(`
          SELECT r.*, o.orderNumber, u.email as userEmail, u.name as userName
          FROM returns r
          LEFT JOIN orders o ON r.orderId = o.id
          LEFT JOIN users u ON r.userId = u.id
          ORDER BY r.createdAt DESC
        `);
        return json({ returns }, 200, env);
      }
      {
        const m = matchRoute('POST', path, '/api/admin/returns/:id/status', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { status } = await readBody(request);
          if (!['approved', 'rejected', 'completed'].includes(status)) return json({ error: 'Invalid status' }, 400, env);
          await db.run('UPDATE returns SET status = ? WHERE id = ?', status, m.id);
          return json({ message: 'Return status updated' }, 200, env);
        }
      }
      if (path === '/api/admin/refunds' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const refunds = await db.all(`
          SELECT rf.*, o.orderNumber, o.total as orderTotal
          FROM refunds rf
          LEFT JOIN orders o ON rf.orderId = o.id
          ORDER BY rf.createdAt DESC
        `);
        return json({ refunds }, 200, env);
      }
      if (path === '/api/admin/refunds' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { orderId, amount } = await readBody(request);
        if (!orderId || !amount) return json({ error: 'Order ID and amount are required' }, 400, env);
        const order = await db.get('SELECT * FROM orders WHERE id = ?', orderId);
        if (!order) return json({ error: 'Order not found' }, 404, env);
        const result = await db.run('INSERT INTO refunds (orderId, amount, status, createdAt) VALUES (?,?,?,?)', orderId, amount, 'pending', new Date().toISOString());
        await db.run('INSERT INTO audit_logs (action, userId, target, changes, createdAt) VALUES (?,?,?,?,?)', 'refund_created', admin.user.id, `order:${orderId}`, JSON.stringify({ amount }), new Date().toISOString());
        return json({ id: result.lastID, message: 'Refund request created' }, 201, env);
      }
      {
        const m = matchRoute('POST', path, '/api/admin/refunds/:id/status', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { status } = await readBody(request);
          if (!['approved', 'rejected', 'completed'].includes(status)) return json({ error: 'Invalid status' }, 400, env);
          await db.run('UPDATE refunds SET status = ? WHERE id = ?', status, m.id);
          if (status === 'completed') {
            const refund = await db.get('SELECT * FROM refunds WHERE id = ?', m.id);
            if (refund) await db.run('UPDATE orders SET status = ? WHERE id = ?', 'refunded', refund.orderId);
          }
          return json({ message: 'Refund status updated' }, 200, env);
        }
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Coupons Management
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/coupons' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const coupons = await db.all('SELECT * FROM coupons ORDER BY createdAt DESC');
        return json({ coupons }, 200, env);
      }
      if (path === '/api/admin/coupons' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { code, type, value, minOrder, maxUses, expiresAt } = await readBody(request);
        if (!code || !value) return json({ error: 'Code and value are required' }, 400, env);
        const existing = await db.get('SELECT id FROM coupons WHERE code = ?', code.toUpperCase());
        if (existing) return json({ error: 'Coupon code already exists' }, 409, env);
        const result = await db.run(
          'INSERT INTO coupons (code, type, value, minOrder, maxUses, expiresAt, createdAt) VALUES (?,?,?,?,?,?,?)',
          code.toUpperCase(), type || 'percentage', value, minOrder || 0, maxUses || 0, expiresAt || null, new Date().toISOString()
        );
        await db.run('INSERT INTO audit_logs (action, userId, target, changes, createdAt) VALUES (?,?,?,?,?)', 'coupon_created', admin.user.id, `coupon:${result.lastID}`, JSON.stringify({ code: code.toUpperCase(), type, value }), new Date().toISOString());
        return json({ id: result.lastID, message: 'Coupon created' }, 201, env);
      }
      {
        const m = matchRoute('DELETE', path, '/api/admin/coupons/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          await db.run('DELETE FROM coupons WHERE id = ?', m.id);
          return json({ message: 'Coupon deleted' }, 200, env);
        }
      }
      {
        const m = matchRoute('PUT', path, '/api/admin/coupons/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const body = await readBody(request);
          const { code, type, value, minOrder, maxUses, expiresAt, active } = body;
          await db.run(
            'UPDATE coupons SET code=COALESCE(?,code), type=COALESCE(?,type), value=COALESCE(?,value), minOrder=COALESCE(?,minOrder), maxUses=COALESCE(?,maxUses), expiresAt=COALESCE(?,expiresAt), active=COALESCE(?,active) WHERE id=?',
            code, type, value, minOrder, maxUses, expiresAt, active !== undefined ? (active ? 1 : 0) : null, m.id
          );
          return json({ message: 'Coupon updated' }, 200, env);
        }
      }
      if (path === '/api/coupons/validate' && method === 'POST') {
        const { code, subtotal } = await readBody(request);
        if (!code) return json({ error: 'Coupon code is required' }, 400, env);
        const coupon = await db.get('SELECT * FROM coupons WHERE code = ? AND active = 1', code.toUpperCase());
        if (!coupon) return json({ valid: false, error: 'Invalid coupon code' }, 200, env);
        if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) return json({ valid: false, error: 'Coupon has expired' }, 200, env);
        if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) return json({ valid: false, error: 'Coupon usage limit reached' }, 200, env);
        if (coupon.minOrder > 0 && subtotal < coupon.minOrder) return json({ valid: false, error: `Minimum order $${coupon.minOrder} required` }, 200, env);
        let discount = coupon.type === 'percentage' ? (subtotal * coupon.value / 100) : coupon.value;
        return json({ valid: true, coupon: { code: coupon.code, type: coupon.type, value: coupon.value, discount } }, 200, env);
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Inventory Management
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/inventory' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const products = await db.all('SELECT id, name, category, gender, price, stockQuantity, sku, barcode FROM products ORDER BY name');
        const totalProducts = products.length;
        const totalStock = products.reduce((s, p) => s + (p.stockQuantity || 0), 0);
        const lowStock = products.filter(p => (p.stockQuantity || 0) <= 5 && (p.stockQuantity || 0) > 0);
        const outOfStock = products.filter(p => (p.stockQuantity || 0) === 0);
        return json({ products, totalProducts, totalStock, lowStockCount: lowStock.length, outOfStockCount: outOfStock.length, lowStock, outOfStock }, 200, env);
      }
      {
        const m = matchRoute('PUT', path, '/api/admin/inventory/:id', method);
        if (m) {
          const admin = await requireAdmin(request, env);
          if (admin.error) return json({ error: admin.error }, admin.status, env);
          const { stockQuantity, sku, barcode } = await readBody(request);
          const product = await db.get('SELECT * FROM products WHERE id = ?', m.id);
          if (!product) return json({ error: 'Product not found' }, 404, env);
          if (stockQuantity !== undefined) {
            await db.run('UPDATE products SET stockQuantity = ? WHERE id = ?', stockQuantity, m.id);
            await db.run('INSERT INTO audit_logs (action, userId, target, changes, createdAt) VALUES (?,?,?,?,?)', 'inventory_updated', admin.user.id, `product:${m.id}`, JSON.stringify({ from: product.stockQuantity, to: stockQuantity }), new Date().toISOString());
          }
          if (sku !== undefined) await db.run('UPDATE products SET sku = ? WHERE id = ?', sku, m.id);
          if (barcode !== undefined) await db.run('UPDATE products SET barcode = ? WHERE id = ?', barcode, m.id);
          return json({ message: 'Inventory updated' }, 200, env);
        }
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Audit Logs
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/audit-logs' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const url = new URL(request.url);
        const limit = parseInt(url.searchParams.get('limit') || '100');
        const logs = await db.all('SELECT * FROM audit_logs ORDER BY createdAt DESC LIMIT ?', limit);
        return json({ logs }, 200, env);
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Notifications
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/notifications' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const notifications = await db.all('SELECT * FROM notifications ORDER BY createdAt DESC LIMIT 50');
        const unread = await db.all('SELECT COUNT(*) as count FROM notifications WHERE read = 0');
        return json({ notifications, unreadCount: unread[0]?.count || 0 }, 200, env);
      }
      if (path === '/api/admin/notifications/read' && method === 'POST') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const { ids } = await readBody(request);
        if (ids && ids.length > 0) {
          const placeholders = ids.map(() => '?').join(',');
          await db.run(`UPDATE notifications SET read = 1 WHERE id IN (${placeholders})`, ...ids);
        } else {
          await db.run('UPDATE notifications SET read = 1');
        }
        return json({ message: 'Notifications marked as read' }, 200, env);
      }

      // ═══════════════════════════════════════════════════════════════════
      //  ADMIN: Store Settings
      // ═══════════════════════════════════════════════════════════════════
      if (path === '/api/admin/settings' && method === 'GET') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const rows = await db.all('SELECT * FROM store_settings');
        const settings = {};
        for (const row of rows) settings[row.key] = row.value;
        return json({ settings }, 200, env);
      }
      if (path === '/api/admin/settings' && method === 'PUT') {
        const admin = await requireAdmin(request, env);
        if (admin.error) return json({ error: admin.error }, admin.status, env);
        const body = await readBody(request);
        const now = new Date().toISOString();
        for (const [key, value] of Object.entries(body)) {
          const existing = await db.get('SELECT key FROM store_settings WHERE key = ?', key);
          if (existing) {
            await db.run('UPDATE store_settings SET value = ?, updatedAt = ? WHERE key = ?', String(value), now, key);
          } else {
            await db.run('INSERT INTO store_settings (key, value, updatedAt) VALUES (?,?,?)', key, String(value), now);
          }
        }
        return json({ message: 'Settings updated' }, 200, env);
      }

      // ── Root: API info ────────────────────────────────────────────────
      if (path === '/' || path === '') {
        return json({
          name: 'MU-Commerce API',
          version: '1.0.0',
          status: 'running',
          endpoints: [
            '/api/products',
            '/api/categories',
            '/api/deals',
            '/api/reviews',
            '/api/auth/login',
            '/api/auth/register',
            '/api/auth/me',
            '/api/cart',
            '/api/orders',
            '/api/addresses',
            '/api/user/stats',
            '/api/user/wishlist-items',
            '/api/shipping/rates',
            '/api/checkout/create-session',
            '/api/admin/dashboard',
            '/api/admin/users',
          ],
          frontend: 'https://mu-commerce-frontend.pages.dev'
        }, 200, env);
      }

      // ── Static Assets (SPA fallback for /api/* 404) ───────────────────
      if (path.startsWith('/api/')) {
        return json({ error: 'Not found' }, 404, env);
      }

      // For non-API routes, return 404 (frontend is served separately via Pages)
      return json({ error: 'Not found' }, 404, env);

    } catch (error) {
      console.error('Worker error:', error);
      return json({ error: 'Internal server error' }, 500, env);
    }
  },
};
