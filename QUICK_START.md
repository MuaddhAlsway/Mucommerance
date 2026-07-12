# Quick Start Guide - Real Shipping & Production Ready

Get MU Commerce up and running with real shipping in 15 minutes.

## Step 1: Get Shipping API Keys (5 min)

### Option A: EasyPost (Recommended)

```bash
# 1. Go to https://www.easypost.com/signup
# 2. Create account and verify email
# 3. Dashboard → API Keys → Copy Test Key
# 4. Update .env:

EASYPOST_API_KEY=test_pk_xxxxxxxx
SHIPPING_ORIGIN_ZIP=10001
SHIPPING_ORIGIN_COUNTRY=US
```

### Option B: Shippo (Alternative)

```bash
# 1. Go to https://goshippo.com/signup
# 2. Create account
# 3. Settings → API Tokens → Copy Token
# 4. Update .env:

SHIPPO_API_TOKEN=shippo_test_xxxxxxxx
```

**Don't have an API key?** No problem! The app will use mock rates automatically.

## Step 2: Install & Run (5 min)

```bash
# Install dependencies
npm install

# Start development server (frontend + backend)
npm run dev:full

# Open in browser
open http://localhost:5173
```

## Step 3: Test Shipping (5 min)

### Test Checkout with Real Rates

1. Go to http://localhost:5173
2. Add items to cart
3. Click "Proceed to Checkout"
4. Fill in shipping address
5. **See real shipping rates from USPS, UPS, FedEx**

### Test Shipping API Directly

```bash
# Get real shipping rates
curl -X POST http://localhost:4001/api/shipping/rates \
  -H "Content-Type: application/json" \
  -d '{
    "toZip": "90210",
    "toCity": "Beverly Hills",
    "toState": "CA",
    "toCountry": "US",
    "weight": 32
  }'

# Response: Real rates from multiple carriers
```

## What's New

### Shipping
✅ Real rates from USPS, UPS, FedEx, DHL, OnTrac
✅ Address validation
✅ Shipping labels (mock data locally)
✅ Package tracking (mock data locally)
✅ International shipping support
✅ Automatic fallback to mock rates

### Database
✅ Products from SQLite (real data)
✅ Shipments table for tracking
✅ Addresses table for saved addresses
✅ Tracking events timeline

### Infrastructure Ready
✅ Deployment guide for Cloudflare Workers
✅ Turso database setup guide
✅ Vercel frontend deployment
✅ Custom domain configuration

## Project Structure

```
.
├── src/
│   ├── app/              # Frontend React components
│   ├── services/
│   │   └── shippingService.js  ← NEW
│   └── ...
├── server.js             # Express backend (updated)
├── SHIPPING_INTEGRATION_GUIDE.md  ← Read this for details
├── DEPLOYMENT_GUIDE.md            ← For production
├── PRODUCTION_READY.md            ← Overview
└── package.json          # Updated with shipping deps
```

## API Endpoints

### Shipping Endpoints (NEW)

```bash
# Get shipping rates
POST /api/shipping/rates

# Validate address
POST /api/shipping/validate-address

# Create shipping label
POST /api/shipping/create-label

# Track shipment
GET /api/shipping/track/:trackingNumber?carrier=USPS

# Get order shipment
GET /api/orders/:orderId/shipment

# Address management
POST /api/addresses
GET /api/addresses
DELETE /api/addresses/:addressId
```

### Existing Endpoints (Still Work)

```bash
# Products
GET /api/products
GET /api/products/:id

# Auth
POST /api/auth/register
POST /api/auth/login

# Cart & Wishlist
GET /api/cart
PUT /api/cart
GET /api/wishlist
PUT /api/wishlist

# Checkout
POST /api/checkout

# Orders
GET /api/orders
```

## Environment Variables

**Minimal Setup** (mock shipping):
```
PORT=4001
STRIPE_SECRET_KEY=sk_test_placeholder
```

**With Real Shipping** (add to .env):
```
EASYPOST_API_KEY=test_pk_xxxxxxxx
SHIPPING_ORIGIN_ZIP=10001
```

**Full Production** (see DEPLOYMENT_GUIDE.md):
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
EASYPOST_API_KEY=pk_live_...
EMAIL_HOST=smtp.sendgrid.net
DATABASE_URL=libsql://...
```

## Testing Scenarios

### Scenario 1: Mock Shipping (No API Keys)
✅ Works immediately
✅ See realistic rates
❌ Rates are pre-determined
❌ No real label generation

```bash
# Just run:
npm run dev:full
# No API keys needed
```

### Scenario 2: Real Shipping (EasyPost)
✅ Real rates from carriers
✅ Real label generation
✅ Address validation
⚠️ Requires API key (test mode free)

```bash
# Get free test API key:
# https://www.easypost.com/signup

EASYPOST_API_KEY=test_pk_...
npm run dev:full
```

### Scenario 3: Production (Live Keys)
✅ Real payment processing (Stripe)
✅ Real shipping labels (EasyPost)
✅ Global deployment (Cloudflare + Vercel)
⚠️ Costs money per transaction

See DEPLOYMENT_GUIDE.md for setup.

## Common Issues

### "Shipping rates not loading"
→ Check browser console for errors
→ Try calling `/api/shipping/rates` directly with curl
→ Verify address data (ZIP, country required)
→ API key may be invalid

### "API key error"
→ Double-check .env file (no spaces)
→ Ensure key prefix matches (test_pk_ or pk_live_)
→ Restart server: `npm run dev:full`

### "Port 4001 in use"
→ Change PORT in .env to 4002
→ Or kill process: `lsof -ti:4001 | xargs kill -9`

### "Database error"
→ Delete `data/store.sqlite`
→ Restart server (recreates database)

## Next Steps

### For Development
1. ✅ Test shipping locally
2. Customize shipping rules in `shippingService.js`
3. Add more products to database
4. Test checkout flow

### For Staging
1. Read DEPLOYMENT_GUIDE.md
2. Create free Cloudflare account
3. Create free Turso database
4. Deploy to staging: `wrangler deploy --env staging`

### For Production
1. Follow DEPLOYMENT_GUIDE.md completely
2. Get live API keys (Stripe, EasyPost)
3. Set up custom domain
4. Deploy: `wrangler deploy --env production`

## Documentation

Read these files for more:

| File | Purpose |
|------|---------|
| PRODUCTION_READY.md | Overview of everything built |
| SHIPPING_INTEGRATION_GUIDE.md | Complete shipping setup & API docs |
| DEPLOYMENT_GUIDE.md | Step-by-step production deployment |
| README.md | Original project docs |

## Support

**Local Issues?**
→ Check server logs: `npm run dev:full`
→ API responses: use curl to test endpoints

**Shipping Not Working?**
→ Read SHIPPING_INTEGRATION_GUIDE.md
→ Verify API key in .env
→ Check request format matches examples

**Deployment Questions?**
→ Read DEPLOYMENT_GUIDE.md
→ External resources linked in documentation

## Success Checklist

- [ ] Dependencies installed: `npm install`
- [ ] .env configured with Stripe key
- [ ] Server running: `npm run dev:full`
- [ ] Frontend loads: http://localhost:5173
- [ ] Shipping rates work in checkout
- [ ] Mock data displays correctly
- [ ] Can add to cart
- [ ] Checkout completes (Stripe test)
- [ ] Order appears in account page

**All checked?** You're ready to customize or deploy! 🚀

---

**Questions?** Open SHIPPING_INTEGRATION_GUIDE.md or DEPLOYMENT_GUIDE.md

**Want to deploy now?** Go to DEPLOYMENT_GUIDE.md and follow Phase 1-2 for staging.

Happy building! 🎉
