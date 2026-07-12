# 🚀 RUN THESE COMMANDS NOW

## Status: Database schema deployed ✅

Your Turso database has tables. Now deploy backend.

**Open Command Prompt (CMD) as Administrator** - Important!

---

## STEP 1: Install Wrangler Globally

```cmd
npm install -g wrangler@latest
```

If you get security error, run in **PowerShell as Administrator**:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
# Then try npm install again
```

Or install wrangler directly:

```cmd
npm install wrangler@latest
```

---

## STEP 2: Login to Cloudflare

```cmd
wrangler login
```

This opens browser. Login to your Cloudflare account.

---

## STEP 3: Deploy to Cloudflare Workers

```cmd
wrangler deploy --env production
```

This will:
- Upload server.js
- Connect to Turso database
- Return your worker URL
- Deploy all 29+ endpoints

**SAVE THE OUTPUT URL** - will look like:
`https://mu-commerce-api-[RANDOM].workers.dev`

---

## STEP 4: Test Backend

```cmd
curl https://mu-commerce-api-[RANDOM].workers.dev/api/health
```

Should return: `{"status":"ok"}`

Also test products:
```cmd
curl https://mu-commerce-api-[RANDOM].workers.dev/api/products
```

---

## ALTERNATIVE: If npm blocked

If npm is completely blocked, you can:

**Option A: Use PowerShell bypass**
```powershell
# Run this in PowerShell
npm install -g wrangler@latest --bypass-policy
```

**Option B: Download Wrangler manually**
1. Go to: https://github.com/cloudflare/wrangler2/releases
2. Download wrangler.exe
3. Run: `wrangler.exe deploy --env production`

**Option C: Use Cloudflare Dashboard**
1. Go to: https://dash.cloudflare.com
2. Workers & Pages → Create application
3. Upload server.js directly
4. Set environment variables manually

---

## DEPLOYMENT CHECK

Before deploying, verify these files:

1. ✅ `server.js` - Updated for Turso
2. ✅ `wrangler.toml` - Has your credentials
3. ✅ `package.json` - Has @libsql/client
4. ✅ `schema.sql` - Already run in Turso

Everything is configured. Just need to install wrangler and deploy.

---

## WHAT'S HAPPENING

When you run `wrangler deploy --env production`:

1. **Uploads** server.js to Cloudflare's global network
2. **Configures** your Turso database credentials
3. **Creates** production environment
4. **Returns** public URL for your API
5. **Automatically** handles SSL, load balancing, scaling

---

## QUICK COMMANDS TO COPY

Copy and paste these one by one:

```cmd
# 1. Install wrangler
npm install -g wrangler@latest

# 2. Login (opens browser)
wrangler login

# 3. Deploy
wrangler deploy --env production

# 4. Test
curl https://[YOUR-WORKER-URL]/api/health
```

---

## EXPECTED OUTPUT

When `wrangler deploy` succeeds:
```
✨ Deployed successfully!
➡️ https://mu-commerce-api-xxxxx.workers.dev
```

That's your backend URL. Save it.

---

## AFTER THIS STEP

Once backend deployed, we'll:
1. Deploy frontend to Vercel
2. Connect frontend to backend
3. Test everything
4. You're live! 🚀

---

**Execute Step 1 now (install wrangler). Let me know if you get any errors.**