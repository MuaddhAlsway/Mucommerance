ALTER TABLE products ADD COLUMN images TEXT DEFAULT '[]';

CREATE TABLE IF NOT EXISTS product_reviews (
  id INTEGER PRIMARY KEY,
  productId INTEGER NOT NULL,
  userId INTEGER,
  userName TEXT NOT NULL,
  rating INTEGER NOT NULL,
  text TEXT NOT NULL,
  verified INTEGER NOT NULL DEFAULT 0,
  createdAt TEXT NOT NULL,
  FOREIGN KEY(productId) REFERENCES products(id),
  FOREIGN KEY(userId) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_product_reviews_productId ON product_reviews(productId);
