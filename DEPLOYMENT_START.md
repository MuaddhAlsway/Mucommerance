# 🚀 START DEPLOYMENT NOW

## STEP 1: TURSO DATABASE (30 minutes)

### What to do:

1. **Go to Turso**: https://turso.tech
2. **Sign up** (free account)
3. **In your terminal**, run:

```bash
# Install Turso CLI
npm install -g turso@latest

# Login to Turso (opens browser)
turso auth login

# Create production database
turso db create mu-commerce-prod

# Get your connection details (SAVE THESE!)
turso db show mu-commerce-prod --full
```

4. **Save the output** - you'll get:
   - **ORG** value (your organization)
   - **DB NAME**: mu-commerce-prod  
   - **DB URL**: libsql://org-mu-commerce-prod-user.turso.io
   - **AUTH TOKEN**: (very long string)

5. **Create tables** - In your terminal:

```bash
# Copy the entire contents of schema.sql
# Then run in Turso shell:
turso db shell mu-commerce-prod

# Paste entire schema.sql content
# Then exit with Ctrl+D
```

6. **Verify** tables created:
```bash
turso db shell mu-commerce-prod
.tables
# You should see: addresses, audit_logs, carts, categories, deals, orders, etc.
```

---

## STEP 2: UPDATE WRANGLER.toml (5 minutes)

**File**: `wrangler.toml` (already updated but needs your values)

Replace these in `[env.production]` vars section:

```toml
DATABASE_URL = "libsql://YOUR_ORG-mu-commerce-prod-YOUR_USER.turso.io"
# ↑ Replace with your actual Turso URL from Step 1
```

That's it! Rest is already configured.

---

## STEP 3: CLOUDFLARE WORKERS DEPLOY (15 minutes)

**In terminal:**

```bash
# Install Wrangler CLI
npm install -g wrangler@latest

# Login (opens browser)
wrangler login

# Deploy to production
wrangler deploy --env production

# Save the output URL - will be like:
# https://mu-commerce-api-[random].workers.dev
```

**Verify it works:**
```bash
# Replace URL with your actual worker URL
curl https://mu-commerce-api-[random].workers.dev/api/health

# Should return: {"status":"ok"}
```

---

## STEP 4: VERCEL FRONTEND DEPLOY (20 minutes)

### Option A: GitHub (Recommended)

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "MU Commerce production ready"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mu-commerce.git
git push -u origin main
```

2. **Go to Vercel**: https://vercel.com
3. **Sign in** with GitHub
4. **Click "Add New..." → "Project"**
5. **Import your mu-commerce repo**
6. **Project Settings**:
   - Framework: React
   - Root Directory: ./
   - Build: npm run build (auto-detected)
7. **Environment Variables** tab:
   - Add: `REACT_APP_API_URL` = your worker URL from Step 3
8. **Deploy!**

Your frontend URL will be: `https://[project-name].vercel.app`

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel deploy --prod
# Set env var in dashboard
```

---

## STEP 5: TEST EVERYTHING (10 minutes)

**Backend test:**
```bash
# Replace with your worker URL
curl https://mu-commerce-api-[random].workers.dev/api/products
```

Should return JSON of products.

**Frontend test:**
- Open `https://[your-project].vercel.app`
- Should load successfully
- Click "Account" → Login as: admin@mu-commerce.com / admin123
- Should see admin dashboard

---

## 📝 YOUR CREDENTIALS TO SAVE

```
=== DATABASE ===
Turso URL: libsql://...
Auth Token: ...

=== BACKEND ===
Worker URL: https://mu-commerce-api-[random].workers.dev

=== FRONTEND ===
Vercel URL: https://[project].vercel.app
GitHub Repo: https://github.com/...
```

---

## ✅ CHECKLIST

- [ ] Turso database created (Step 1)
- [ ] Tables created (Step 1)
- [ ] wrangler.toml updated with Turso URL (Step 2)
- [ ] Backend deployed to Cloudflare (Step 3)
- [ ] Backend test works (Step 5)
- [ ] Frontend deployed to Vercel (Step 4)
- [ ] Frontend test works (Step 5)
- [ ] Credentials saved securely

---

## 🎯 NEXT AFTER THIS

Once all steps done:
1. Test all features in production
2. Configure custom domain (optional)
3. Set up monitoring
4. Launch! 🚀

---

**Questions? Everything is ready. Just follow the steps.**

**You got this! 💪**
