# ✅ DATABASE READY - NEXT STEPS

## Current Status
✅ Turso database created
✅ Database URL and token saved  
✅ wrangler.toml configured with credentials
✅ server.js updated to support Turso
✅ package.json updated with @libsql/client

---

## NEXT: Deploy to Cloudflare Workers

### Step 1: Install Dependencies
```bash
npm install
```

This will install @libsql/client and all other dependencies for Turso support.

### Step 2: Install Wrangler Globally
```bash
npm install -g wrangler@latest
```

### Step 3: Login to Cloudflare
```bash
wrangler login
```
(Opens browser to authorize)

### Step 4: Deploy to Production
```bash
wrangler deploy --env production
```

This will:
- Upload server.js to Cloudflare Workers
- Configure all environment variables from wrangler.toml
- Connect to your Turso database
- Give you a deployment URL like: `https://mu-commerce-api-xxxxx.workers.dev`

**SAVE THIS URL** - you'll need it for the frontend.

### Step 5: Verify Deployment
```bash
# Replace with your actual worker URL
curl https://mu-commerce-api-xxxxx.workers.dev/api/health
```

Should return:
```json
{"status":"ok"}
```

---

## AFTER BACKEND: Deploy Frontend to Vercel

### Option A: GitHub Method (Recommended)

1. **Commit and push to GitHub**
```bash
git add .
git commit -m "Production deployment - Turso database + Cloudflare Workers"
git push origin main
```

2. **Go to Vercel**: https://vercel.com

3. **Import Repository**
   - Click "Add New Project"
   - Import your mu-commerce repo
   - Click "Import"

4. **Configure Project**
   - Framework: React (should auto-detect)
   - Root: ./
   - Build: npm run build (auto)

5. **Add Environment Variables**
   - Click "Environment Variables"
   - Add: `REACT_APP_API_URL` = `https://mu-commerce-api-xxxxx.workers.dev`
   - (Use your actual Cloudflare Workers URL)

6. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your frontend URL: `https://[project-name].vercel.app`

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel deploy --prod
```

---

## FINAL VERIFICATION

Once both deployed:

1. **Test Backend**
```bash
curl https://mu-commerce-api-xxxxx.workers.dev/api/products
```
Should return product JSON.

2. **Test Frontend**
   - Open https://[your-project].vercel.app
   - Should load successfully
   - Click "Account" → Login: admin@mu-commerce.com / admin123
   - Should see admin dashboard

3. **Test Connection**
   - In admin dashboard, check if orders/products load
   - This confirms frontend → backend → database working

---

## YOUR DEPLOYMENT URLS

```
Backend (Cloudflare Workers):
https://mu-commerce-api-xxxxx.workers.dev

Frontend (Vercel):
https://[your-project].vercel.app

Database (Turso):
libsql://mucommeanrce-muaddhalsway.aws-ap-south-1.turso.io
```

---

## FILES THAT CHANGED

- ✅ `server.js` - Updated to support Turso
- ✅ `wrangler.toml` - Configured with your credentials
- ✅ `package.json` - Added @libsql/client
- ✅ `schema.sql` - Schema ready (already in Turso)

---

## TROUBLESHOOTING

### "Cannot find module @libsql/client"
→ Run: `npm install`

### Backend returns 500 error
→ Check: `wrangler logs --env production`
→ Verify: Database URL and token in wrangler.toml

### Frontend can't reach backend
→ Check: REACT_APP_API_URL env var in Vercel matches your Worker URL
→ Check: CORS headers in wrangler.toml

### Database connection fails
→ Verify: DATABASE_URL and TURSO_AUTH_TOKEN correct in wrangler.toml
→ Check: Token not expired (create new if needed)

---

## QUICK COMMANDS

```bash
# Install dependencies
npm install

# Install Wrangler
npm install -g wrangler@latest

# Login to Cloudflare
wrangler login

# Deploy backend
wrangler deploy --env production

# Check logs
wrangler logs --env production

# Install Vercel CLI
npm install -g vercel

# Deploy frontend (Vercel CLI)
vercel deploy --prod
```

---

## WHAT'S DEPLOYED

**Backend (Cloudflare Workers)**
- 29+ API endpoints
- Real database connection (Turso)
- Shipping integration (Shippo)
- Admin dashboard API
- User dashboard API
- Wishlist endpoints

**Frontend (Vercel)**
- React app with all features
- Admin dashboard UI
- User dashboard UI
- Shopping interface
- Wishlist UI

**Database (Turso)**
- 10 tables with data
- Real-time queries
- Serverless SQLite
- Auto-backups

---

## 🚀 YOU'RE ALMOST THERE!

Just 2 more deployments:
1. Backend to Cloudflare Workers
2. Frontend to Vercel

Everything is configured. Just run the commands above.

---

**Questions? Everything is ready. Just execute the deployment steps. 💪**
