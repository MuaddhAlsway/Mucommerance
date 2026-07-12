# Production Deployment Guide

Deploy MU Commerce to production with Cloudflare Workers (backend), Turso (database), and Vercel (frontend).

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│          Vercel (Frontend)                  │
│  React + Vite                               │
│  - Home, Shop, Product, Account, Admin     │
│  - Checkout Flow                           │
└────────────────┬────────────────────────────┘
                 │ HTTPS
┌────────────────▼────────────────────────────┐
│     Cloudflare Workers (Backend)            │
│  - API endpoints                            │
│  - Auth & Sessions                          │
│  - Stripe Integration                       │
│  - Shipping Integration                     │
└────────────────┬────────────────────────────┘
                 │ HTTPS
┌────────────────▼────────────────────────────┐
│      Turso (SQLite Database)                │
│  - Products, Users, Orders                  │
│  - Shipments, Addresses, Tracking          │
└─────────────────────────────────────────────┘

External Services:
├─ Stripe (Payment Processing)
├─ EasyPost (Shipping Rates & Labels)
├─ SendGrid/SMTP (Email)
└─ Custom Domain (DNS)
```

## Prerequisites

- Git account (GitHub/GitLab/Gitea)
- Cloudflare account (free tier available)
- Vercel account (free tier available)
- Turso account (free tier available)
- Node.js 18+ installed locally

## Phase 1: Database Setup (Turso)

### 1.1 Create Turso Database

```bash
# Install Turso CLI
brew install tursodatabase/tap/turso  # macOS
# or visit https://docs.turso.tech/cli/installation

# Login to Turso
turso auth login

# Create database
turso db create mu-commerce

# Get connection string
turso db show mu-commerce --full
# Output: libsql://your-db-xxxx.turso.tech?authToken=eyJhbGciOi...
```

### 1.2 Initialize Database Schema

```bash
# Export connection string
export TURSO_CONNECTION_URL="libsql://..."
export TURSO_AUTH_TOKEN="eyJhbGc..."

# Or create a .env.production file locally for testing:
DATABASE_URL=libsql://your-db-xxxx.turso.tech
DATABASE_AUTH_TOKEN=eyJhbGciOi...
```

### 1.3 Migrate Data (if applicable)

```bash
# Export from local SQLite
sqlite3 data/store.sqlite ".dump" > backup.sql

# Import to Turso (via Turso shell)
turso db shell mu-commerce < backup.sql
```

## Phase 2: Backend Setup (Cloudflare Workers)

### 2.1 Initialize Cloudflare Workers Project

```bash
# Create wrangler project (if not already set up)
npm create wrangler

# Or update existing wrangler.toml
# See wrangler.toml configuration below
```

### 2.2 Create wrangler.toml

Create `wrangler.toml` in project root:

```toml
name = "mu-commerce-api"
type = "javascript"
main = "server.js"
compatibility_date = "2026-07-12"

# Route to Cloudflare domain
routes = [
  { pattern = "api.mu-commerce.com/*", zone_name = "mu-commerce.com" }
]

# Environment variables
[env.production]
vars = { 
  ENVIRONMENT = "production",
  STRIPE_SECRET_KEY = "sk_live_...",
  EASYPOST_API_KEY = "pk_live_...",
  EMAIL_FROM = "orders@mu-commerce.com",
  ADMIN_EMAIL = "admin@mu-commerce.com",
  JWT_SECRET = "your-secure-random-key-min-32-chars",
  PORT = "8787"
}

# Database binding (Turso via HTTP)
[[env.production.triggers.crons]]
cron = "0 0 * * *"  # Daily

# Environment - staging (for pre-production testing)
[env.staging]
vars = {
  ENVIRONMENT = "staging",
  STRIPE_SECRET_KEY = "sk_test_...",
  EASYPOST_API_KEY = "test_pk_...",
  EMAIL_FROM = "staging@mu-commerce.com"
}
```

### 2.3 Update server.js for Workers

Modify `server.js` to use Turso instead of SQLite:

```javascript
// Replace sqlite3 initialization with:
import Database from '@libsql/client';

const db = new Database({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
});

// Then all db.run(), db.get(), db.all() calls work the same way
```

### 2.4 Install Worker Dependencies

```bash
npm install @libsql/client dotenv stripe easypost nodemailer
```

### 2.5 Deploy to Cloudflare

```bash
# Deploy to staging first
wrangler deploy --env staging

# Test staging environment
curl https://staging-api.mu-commerce.com/api/products

# Deploy to production
wrangler deploy --env production

# Verify production
curl https://api.mu-commerce.com/api/products
```

## Phase 3: Frontend Setup (Vercel)

### 3.1 Push Code to Git

```bash
# Initialize git repo
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: MU Commerce with shipping integration"

# Add remote and push
git remote add origin https://github.com/yourname/mu-commerce.git
git branch -M main
git push -u origin main
```

### 3.2 Create Vercel Project

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy to Vercel
vercel

# Follow prompts:
# - Framework: Vite
# - Root directory: ./
# - Build command: npm run build
# - Output directory: dist
```

### 3.3 Configure Environment Variables

In Vercel dashboard → Settings → Environment Variables:

```
VITE_API_URL=https://api.mu-commerce.com
VITE_STRIPE_PUBLIC_KEY=pk_live_...
```

Or via CLI:

```bash
vercel env add VITE_API_URL
# Enter: https://api.mu-commerce.com

vercel env add VITE_STRIPE_PUBLIC_KEY
# Enter: pk_live_...
```

### 3.4 Deploy Production

```bash
# Promote to production
vercel promote --production

# Or redeploy latest with production env
vercel deploy --prod
```

## Phase 4: Domain Configuration

### 4.1 Point Domain to Services

**Option A: Single Custom Domain**

Use Cloudflare as proxy for both frontend and backend:

1. Update DNS at domain registrar to point to Cloudflare nameservers
2. In Cloudflare dashboard:
   - Create CNAME record: `mu-commerce.com` → Vercel domain
   - Create CNAME record: `api.mu-commerce.com` → Cloudflare Workers

**Option B: Separate Subdomains (Recommended)**

```
DNS Configuration:
─────────────────────────────────────────
mu-commerce.com (or www.mu-commerce.com)
  → Vercel (CNAME to vercel.app domain)

api.mu-commerce.com
  → Cloudflare Workers (CNAME)

cdn.mu-commerce.com (optional)
  → Cloudflare CDN for static assets
```

### 4.2 SSL/TLS Setup

Both Vercel and Cloudflare provide free SSL:

```bash
# In Cloudflare dashboard:
# SSL/TLS → Full (Strict)
# This encrypts all traffic end-to-end
```

### 4.3 Test Domain

```bash
# Test frontend
curl https://mu-commerce.com
# Should return HTML

# Test API
curl https://api.mu-commerce.com/api/products
# Should return JSON
```

## Phase 5: Environment Configuration

### 5.1 Production Environment Variables

**Cloudflare Workers** (add to wrangler.toml):

```toml
[env.production]
vars = {
  STRIPE_SECRET_KEY = "sk_live_...",
  STRIPE_WEBHOOK_SECRET = "whsec_...",
  EASYPOST_API_KEY = "pk_live_...",
  SHIPPO_API_TOKEN = "shippo_...",
  EMAIL_HOST = "smtp.sendgrid.net",
  EMAIL_PORT = "587",
  EMAIL_USER = "apikey",
  EMAIL_PASS = "SG.xxx...",
  EMAIL_FROM = "orders@mu-commerce.com",
  ADMIN_EMAIL = "admin@mu-commerce.com",
  ADMIN_PASSWORD = "change_me_in_production",
  JWT_SECRET = "your-secure-random-key-min-32-chars",
  SHIPPING_ORIGIN_ZIP = "10001",
  DATABASE_URL = "libsql://...",
}

# Also set as secrets:
[env.production.secrets]
DATABASE_AUTH_TOKEN = "eyJ..."
```

Deploy secrets:

```bash
wrangler secret put DATABASE_AUTH_TOKEN --env production
# Paste your auth token when prompted
```

**Vercel** (Environment Variables):

```
VITE_API_URL=https://api.mu-commerce.com
VITE_STRIPE_PUBLIC_KEY=pk_live_...
```

### 5.2 Update .env.example

Create `.env.example` for documentation:

```bash
# Frontend
VITE_API_URL=https://api.mu-commerce.com
VITE_STRIPE_PUBLIC_KEY=pk_test_...

# Backend
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_test_...
EASYPOST_API_KEY=test_pk_...
SHIPPO_API_TOKEN=test_...

# Database
DATABASE_URL=libsql://localhost
DATABASE_AUTH_TOKEN=

# Email
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=username
EMAIL_PASS=password
EMAIL_FROM=orders@example.com

# Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_me

# Shipping
SHIPPING_ORIGIN_ZIP=10001
SHIPPING_ORIGIN_COUNTRY=US
```

## Phase 6: Payment & Shipping Setup

### 6.1 Stripe Production Keys

1. Log in to Stripe Dashboard
2. Navigate to Developers → API Keys
3. Copy "Live Secret Key" (starts with `sk_live_`)
4. Add to Cloudflare environment:

```bash
wrangler secret put STRIPE_SECRET_KEY --env production
```

5. Update webhook endpoint:
   - Settings → Webhooks
   - Update endpoint: `https://api.mu-commerce.com/api/webhook/stripe`
   - Get new signing secret
   - Update `STRIPE_WEBHOOK_SECRET`

### 6.2 Shipping API Keys (Live)

**EasyPost**:
1. Account Settings → API Keys
2. Switch to "Production"
3. Copy production key (starts with `pk_live_`)

**Shippo** (if used):
1. Settings → API Tokens
2. Create new token for production
3. Copy token

Add to wrangler:

```bash
wrangler secret put EASYPOST_API_KEY --env production
# Paste: pk_live_...
```

### 6.3 Email Service (SendGrid)

```bash
# Create SendGrid account at https://sendgrid.com/

# Generate API key:
# Settings → API Keys → Create API Key

# Add to environment:
wrangler secret put EMAIL_PASS --env production
# Paste: SG.xxx...
```

## Phase 7: Monitoring & Logging

### 7.1 Cloudflare Analytics

Enable in Cloudflare dashboard:
- Analytics → Traffic
- Monitor API requests in real-time

### 7.2 Vercel Analytics

Enable in Vercel dashboard:
- Analytics → Web Vitals
- Monitor frontend performance

### 7.3 Database Monitoring (Turso)

```bash
# View database usage
turso db inspect mu-commerce

# Monitor in real-time
turso db shell mu-commerce
# Then run: SELECT count(*) FROM products;
```

## Phase 8: Backup & Disaster Recovery

### 8.1 Database Backups (Turso)

```bash
# Manual backup
turso db shell mu-commerce ".dump" > backup-$(date +%Y%m%d).sql

# Store in secure location:
# - GitHub (private repo)
# - AWS S3
# - Cloud Storage
```

### 8.2 Automated Daily Backups

Create a backup script (GitHub Actions):

```yaml
# .github/workflows/backup.yml
name: Daily Database Backup

on:
  schedule:
    - cron: '0 2 * * *'  # 2 AM daily

jobs:
  backup:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Backup Database
        run: |
          turso db shell ${{ secrets.TURSO_DB }} ".dump" > backup.sql
      - name: Upload to S3
        run: |
          aws s3 cp backup.sql s3://my-backups/mu-commerce-$(date +%Y%m%d).sql
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_KEY }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET }}
```

## Phase 9: Performance Optimization

### 9.1 CDN for Static Assets

```bash
# In Cloudflare:
# Caching → Cache Rules

# Create rule:
# URL Path matches: /images/*
# Caching: Cache by default
# TTL: 1 month
```

### 9.2 Database Connection Pooling

For production, Turso automatically handles pooling.

### 9.3 Image Optimization

Update Vite config for image optimization:

```javascript
// vite.config.ts
export default {
  build: {
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name].[hash][extname]'
      }
    }
  }
}
```

## Phase 10: Monitoring & Alerts

### 10.1 Set Up Alerts

**Vercel**:
- Dashboard → Settings → Alerts
- Enable: Build failed, Deployment failed

**Cloudflare**:
- Notifications → Create Notification
- Alert type: SSL/TLS expiration

**Stripe**:
- Developers → Webhooks
- Monitor failed webhook deliveries

## Testing Before Production

```bash
# 1. Test staging environment
curl https://staging-api.mu-commerce.com/api/products

# 2. Create test order
curl -X POST https://staging-api.mu-commerce.com/api/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "items": [...],
    "shippingAddress": {...},
    "shippingMethod": "standard"
  }'

# 3. Check Stripe test payment
# Use test card: 4242 4242 4242 4242

# 4. Verify shipping rates
curl -X POST https://staging-api.mu-commerce.com/api/shipping/rates \
  -H "Content-Type: application/json" \
  -d '{
    "toZip": "10001",
    "toCountry": "US"
  }'
```

## Rollback Plan

If issues occur in production:

```bash
# 1. Rollback frontend (Vercel)
vercel rollback  # Automatically reverts to previous build

# 2. Rollback API (Cloudflare Workers)
wrangler rollback --env production

# 3. Restore database (Turso)
turso db shell mu-commerce < backup-latest.sql
```

## Post-Deployment Checklist

- [ ] Frontend loads at `https://mu-commerce.com`
- [ ] API responds at `https://api.mu-commerce.com/api/products`
- [ ] User registration works
- [ ] Login/logout functional
- [ ] Cart persists across sessions
- [ ] Shipping rates display for all countries
- [ ] Checkout flow completes
- [ ] Stripe payment processes
- [ ] Order confirmation email sends
- [ ] Admin dashboard access restricted
- [ ] Admin can create products
- [ ] Tracking information displays
- [ ] Address book saves/loads
- [ ] SSL certificate valid
- [ ] Performance acceptable (<3s load time)

## Support & Troubleshooting

### Common Issues

**Workers deploy fails**: Check `wrangler.toml` syntax
**Database connection errors**: Verify `DATABASE_URL` and `DATABASE_AUTH_TOKEN`
**Stripe webhook not firing**: Ensure webhook endpoint is publicly accessible
**Email not sending**: Check SendGrid/SMTP credentials and sender domain

## Resources

- Cloudflare Workers: https://developers.cloudflare.com/workers/
- Vercel Deployment: https://vercel.com/docs
- Turso Documentation: https://docs.turso.tech/
- Stripe API: https://stripe.com/docs/api
- EasyPost API: https://www.easypost.com/api

---

**Last Updated**: July 2026
**Status**: Production Ready
