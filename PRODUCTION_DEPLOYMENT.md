# Production Deployment Guide

## Overview

This guide covers deploying MU Commerce to production across three services:
- **Backend**: Cloudflare Workers
- **Database**: Turso (SQLite)
- **Frontend**: Vercel
- **Shipping**: Shippo (already configured)

**Estimated Time**: 3-4 hours
**Downtime**: ~0 (zero-downtime deployment)

---

## Prerequisites

Before starting, ensure you have:

✅ GitHub account (for code storage)
✅ Cloudflare account (free tier works)
✅ Vercel account (free tier works)
✅ Turso account (free tier)
✅ Custom domain (optional, but recommended)
✅ Shippo API token (already configured)

---

## Phase 1: Database Setup (Turso)

### 1.1 Create Turso Database

```bash
# Install Turso CLI
npm install -g turso

# Sign up/Login
turso auth login

# Create database
turso db create mu-commerce-prod

# Get connection string
turso db show mu-commerce-prod --full
```

**Save**: Copy the connection string - you'll need it later.

### 1.2 Initialize Database Schema

```bash
# Get your database URL
DATABASE_URL="libsql://your-db-url..."

# The backend will auto-create tables on first run
# But you can verify the schema manually:

turso db shell mu-commerce-prod

# Inside the shell, run:
.tables
# Should show: products, users, orders, shipments, tracking_events, addresses, etc.

# Exit shell
.quit
```

### 1.3 Backup Local Data (Optional but Recommended)

```bash
# Export local database
sqlite3 data/store.sqlite ".dump" > data/backup.sql

# Later you can import this to production:
# turso db shell mu-commerce-prod < data/backup.sql
```

---

## Phase 2: Backend Setup (Cloudflare Workers)

### 2.1 Install Wrangler

```bash
npm install -g wrangler@latest
```

### 2.2 Create Wrangler Configuration

Create `wrangler.toml`:

```toml
name = "mu-commerce-api"
main = "server.js"
compatibility_date = "2026-07-12"
workers_dev = true

# Local development
[env.development]
vars = { ENVIRONMENT = "development" }

# Production environment
[env.production]
routes = [
  { pattern = "api.mu-commerce.com/*", zone_name = "mu-commerce.com" }
]

vars = { ENVIRONMENT = "production" }

# Environment variables (these are in .env, will be synced)
```

### 2.3 Authenticate with Cloudflare

```bash
wrangler login
```

### 2.4 Update Backend Environment Variables

Update your `.env` with production values:

```bash
# .env
DATABASE_URL=libsql://your-turso-connection-string...
SHIPPO_API_TOKEN=shippo_test_placeholder
EASYPOST_API_KEY=test_key
STRIPE_SECRET_KEY=sk_live_YOUR_LIVE_KEY (if using live Stripe)
SHIPPING_ORIGIN_ZIP=10001
SHIPPING_ORIGIN_COUNTRY=US
```

### 2.5 Deploy Backend to Cloudflare

```bash
# Test locally first
npm run server

# Deploy to Cloudflare Workers
wrangler deploy --env production

# Get your worker URL from output
# e.g., https://mu-commerce-api.workers.dev
```

**Save**: Copy your Worker URL - needed for frontend config.

### 2.6 Verify Backend Is Working

```bash
# Test the API
curl https://mu-commerce-api.workers.dev/api/products

# Should return product list
```

---

## Phase 3: Frontend Setup (Vercel)

### 3.1 Push Code to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit: Production ready"

# Create GitHub repo and push
git remote add origin https://github.com/your-username/mu-commerce.git
git push -u origin main
```

### 3.2 Create Vercel Project

```bash
# Install Vercel CLI
npm install -g vercel@latest

# Login
vercel login

# Deploy (from project root)
vercel
```

Follow the prompts:
- Framework: Vite
- Output Directory: dist
- Environment: Production

### 3.3 Configure Environment Variables in Vercel

In Vercel dashboard → Settings → Environment Variables:

```
VITE_API_URL = https://mu-commerce-api.workers.dev
VITE_APP_NAME = MU Commerce
VITE_APP_VERSION = 1.0.0
```

### 3.4 Deploy Frontend

```bash
# Redeploy to pick up environment variables
vercel --prod
```

**Save**: Copy your Vercel URL (e.g., `https://mu-commerce.vercel.app`)

---

## Phase 4: Custom Domain Setup (Optional)

### 4.1 Point Domain to Vercel

1. Buy domain (Namecheap, GoDaddy, etc.)
2. In Vercel dashboard → Domains
3. Add your custom domain
4. Update your domain registrar to use Vercel nameservers:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`

### 4.2 Setup API Subdomain

1. Add another domain for API: `api.your-domain.com`
2. Point to Cloudflare Workers in DNS settings
3. Update frontend env var:
   ```
   VITE_API_URL=https://api.your-domain.com
   ```

---

## Phase 5: SSL/TLS & Security

### 5.1 Enable HTTPS

Vercel and Cloudflare automatically provide SSL certificates. ✅

### 5.2 Security Headers

Add to `server.js`:

```javascript
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});
```

### 5.3 CORS Configuration

Already configured in `server.js`:

```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
```

Update with production domain:

```bash
# .env
FRONTEND_URL=https://your-domain.com
```

---

## Phase 6: Monitoring & Alerts

### 6.1 Cloudflare Workers Analytics

In Cloudflare dashboard:
- View request metrics
- Monitor error rates
- Check performance

### 6.2 Vercel Analytics

In Vercel dashboard:
- View deployment history
- Monitor frontend performance
- Check error logs

### 6.3 Turso Database Monitoring

In Turso dashboard:
- View query statistics
- Check database size
- Monitor connections

---

## Phase 7: Testing Production

### 7.1 Test All Endpoints

```bash
# Get your production API URL
API_URL="https://mu-commerce-api.workers.dev"

# Test products
curl $API_URL/api/products

# Test shipping rates
curl -X POST $API_URL/api/shipping/rates \
  -H "Content-Type: application/json" \
  -d '{
    "cartItems": [],
    "toZip": "90210",
    "toCity": "Beverly Hills",
    "toState": "CA",
    "toCountry": "US"
  }'

# Test admin dashboard
curl -X POST $API_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@mu-commerce.com",
    "password": "admin123"
  }'
```

### 7.2 Test Frontend

1. Open your Vercel URL
2. Add items to cart
3. Proceed to checkout
4. Verify shipping rates load
5. Complete test order
6. Check order tracking

### 7.3 Smoke Tests

- [ ] Homepage loads
- [ ] Products display
- [ ] Search works
- [ ] Add to cart works
- [ ] Checkout works
- [ ] Shipping rates appear
- [ ] Order confirmation sent
- [ ] Admin dashboard accessible
- [ ] Order tracking works

---

## Phase 8: Backup & Recovery

### 8.1 Database Backups

```bash
# Schedule daily backups (Turso does this automatically)
# Manual backup:
turso db shell mu-commerce-prod ".dump" > backups/backup-$(date +%Y%m%d).sql
```

### 8.2 Code Backups

GitHub is your code backup. ✅

### 8.3 Recovery Procedure

**If database fails**:
```bash
# Restore from backup
turso db shell mu-commerce-prod < backups/backup-latest.sql
```

**If backend fails**:
```bash
# Redeploy
wrangler deploy --env production
```

**If frontend fails**:
```bash
# Rollback in Vercel dashboard or redeploy
vercel --prod
```

---

## Phase 9: Performance Optimization

### 9.1 Frontend Optimization

- Vercel auto-optimizes images ✅
- Code splitting via Vite ✅
- Enable gzip compression ✅

### 9.2 Backend Optimization

- Enable caching headers:

```javascript
app.use((req, res, next) => {
  // Cache static assets for 1 year
  if (req.url.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg)$/)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  }
  // Cache API responses for 5 minutes
  else if (req.url.startsWith('/api/')) {
    res.setHeader('Cache-Control', 'public, max-age=300');
  }
  next();
});
```

### 9.3 Database Optimization

- Indexes already created on: id, userId, status, createdAt ✅

---

## Phase 10: Scaling

### 10.1 If Vercel Hits Limits

Upgrade plan:
- Hobby ($0-5)
- Pro ($20)
- Enterprise (custom)

### 10.2 If Cloudflare Hits Limits

- Upgrade Workers plan
- Uses CPU milliseconds (generally not limiting)

### 10.3 If Turso Hits Limits

- Upgrade from free to paid plan
- Database replication available on higher tiers

---

## Troubleshooting

### Issue: 502 Bad Gateway

**Solution**:
```bash
# Check backend is running
wrangler tail --env production

# Redeploy
wrangler deploy --env production
```

### Issue: CORS Errors

**Solution**:
```bash
# Verify frontend URL in backend:
echo $FRONTEND_URL

# Update .env and redeploy
wrangler deploy --env production
```

### Issue: Database Connection Fails

**Solution**:
```bash
# Verify connection string
echo $DATABASE_URL

# Test connection
turso db show mu-commerce-prod
```

### Issue: Slow Response Times

**Solution**:
- Check Cloudflare Analytics
- Optimize database queries
- Enable caching headers
- Check backend CPU usage

---

## Monitoring Checklist

Daily:
- [ ] Check Cloudflare Analytics
- [ ] Check Vercel Analytics
- [ ] Monitor error rates

Weekly:
- [ ] Review performance metrics
- [ ] Test checkout flow
- [ ] Check order processing

Monthly:
- [ ] Backup database
- [ ] Review security logs
- [ ] Optimize slow queries

---

## Post-Launch

### Launch Announcement

```bash
# Update README
# Update social media
# Send launch emails
# Enable analytics tracking
```

### Marketing

- Add Google Analytics
- Setup Stripe reporting
- Configure email notifications
- Enable SMS alerts (optional)

### Support

- Setup customer support email
- Create FAQ page
- Monitor support tickets

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                   Internet / CDN                         │
└────────────────────────┬────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
   ┌────v─────┐     ┌────v────┐    ┌────v─────┐
   │  Vercel  │     │Cloudflare    │  Stripe  │
   │(Frontend)│     │  (Workers)   │(Payment) │
   │ React    │     │  Express     │          │
   └──────────┘     │  API         └──────────┘
        │           └────┬────┘
        │                │
        │           ┌────v────┐
        │           │  Turso   │
        │           │ SQLite   │
        └──────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
   ┌────v──┐    ┌───v─┐    ┌────v────┐
   │Shippo │    │USPS │    │   UPS   │
   │(Rates)│    │     │    │         │
   └───────┘    └─────┘    └─────────┘
```

---

## Checklist for Production

- [ ] Database created in Turso
- [ ] Schema initialized
- [ ] Backend deployed to Cloudflare
- [ ] Environment variables set
- [ ] Frontend deployed to Vercel
- [ ] Custom domain configured (optional)
- [ ] SSL/TLS enabled
- [ ] Security headers added
- [ ] Backups scheduled
- [ ] Monitoring enabled
- [ ] Testing completed
- [ ] Team notified

---

## Support & Documentation

- **Cloudflare Docs**: https://developers.cloudflare.com/workers/
- **Vercel Docs**: https://vercel.com/docs
- **Turso Docs**: https://docs.turso.tech/
- **Shippo Docs**: https://goshippo.com/docs/
- **Express.js**: https://expressjs.com/

---

## Quick Reference

**Production URLs** (update these after setup):
- Frontend: https://your-domain.com
- API: https://api.your-domain.com
- Database: libsql://your-db-url...

**Key Environment Variables**:
- `VITE_API_URL` - Frontend API endpoint
- `DATABASE_URL` - Turso connection string
- `SHIPPO_API_TOKEN` - Shippo API key
- `STRIPE_SECRET_KEY` - Stripe API key

**Deployment Commands**:
```bash
# Deploy backend
wrangler deploy --env production

# Deploy frontend
vercel --prod

# Database backup
turso db shell mu-commerce-prod ".dump" > backup.sql
```

---

## Success Criteria

✅ All endpoints responding (< 500ms)
✅ Orders processing successfully
✅ Shipping rates displaying
✅ Admin dashboard accessible
✅ User tracking working
✅ No errors in logs
✅ Database backed up
✅ Monitoring active

---

**Status**: Ready for Production
**Last Updated**: July 12, 2026
**Version**: 1.0.0

🚀 **You're ready to ship!**
