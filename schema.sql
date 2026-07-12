-- MU Commerce Database Schema for Turso
-- Run these commands in Turso Shell after creating database

-- Products Table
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

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  name TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  image TEXT NOT NULL,
  alt TEXT NOT NULL
);

-- Reviews Table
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

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  wishlist TEXT NOT NULL,
  notifyDeals INTEGER NOT NULL DEFAULT 1,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer'
);

-- Carts Table
CREATE TABLE IF NOT EXISTS carts (
  id INTEGER PRIMARY KEY,
  userId INTEGER NOT NULL,
  items TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  UNIQUE(userId)
);

-- Orders Table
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

-- Deals Table
CREATE TABLE IF NOT EXISTS deals (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  createdAt TEXT NOT NULL
);

-- Shipments Table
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

-- Tracking Events Table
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

-- Addresses Table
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

-- Returns Table
CREATE TABLE IF NOT EXISTS returns (
  id INTEGER PRIMARY KEY,
  orderId INTEGER NOT NULL,
  userId INTEGER NOT NULL,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  createdAt TEXT NOT NULL,
  FOREIGN KEY(orderId) REFERENCES orders(id),
  FOREIGN KEY(userId) REFERENCES users(id)
);

-- Refunds Table
CREATE TABLE IF NOT EXISTS refunds (
  id INTEGER PRIMARY KEY,
  orderId INTEGER NOT NULL,
  amount REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  createdAt TEXT NOT NULL,
  FOREIGN KEY(orderId) REFERENCES orders(id)
);

-- Audit Logs Table
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY,
  action TEXT NOT NULL,
  userId INTEGER,
  target TEXT,
  changes TEXT,
  createdAt TEXT NOT NULL
);

-- Coupons Table
CREATE TABLE IF NOT EXISTS coupons (
  id INTEGER PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL DEFAULT 'percentage',
  value REAL NOT NULL,
  minOrder REAL DEFAULT 0,
  maxUses INTEGER DEFAULT 0,
  usedCount INTEGER DEFAULT 0,
  expiresAt TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  createdAt TEXT NOT NULL
);

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read INTEGER NOT NULL DEFAULT 0,
  link TEXT,
  createdAt TEXT NOT NULL
);

-- Store Settings Table
CREATE TABLE IF NOT EXISTS store_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_gender ON products(gender);
CREATE INDEX IF NOT EXISTS idx_orders_userId ON orders(userId);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_shipments_orderId ON shipments(orderId);
CREATE INDEX IF NOT EXISTS idx_tracking_shipmentId ON tracking_events(shipmentId);
CREATE INDEX IF NOT EXISTS idx_addresses_userId ON addresses(userId);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_returns_orderId ON returns(orderId);
CREATE INDEX IF NOT EXISTS idx_refunds_orderId ON refunds(orderId);
CREATE INDEX IF NOT EXISTS idx_audit_logs_createdAt ON audit_logs(createdAt);
CREATE INDEX IF NOT EXISTS idx_coupons_code ON coupons(code);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);
