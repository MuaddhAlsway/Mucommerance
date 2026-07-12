<p align="center">
  <img src="https://img.shields.io/badge/MADE%20BY-MULAB-000000?style=for-the-badge&labelColor=000000" alt="MULAB" />
  <img src="https://img.shields.io/badge/STATUS-production-00c853?style=for-the-badge&labelColor=000000" alt="Production" />
  <img src="https://img.shields.io/badge/STACK-react--cloudflare-61DAFB?style=for-the-badge&labelColor=000000" alt="Stack" />
</p>

<h1 align="center">MU-COMMERCE</h1>

<p align="center">
  <strong>Full-stack luxury fashion e-commerce platform</strong><br/>
  <span style="opacity:0.5">Cloudflare Workers · D1 · KV · React · TypeScript · Tailwind</span>
</p>

<p align="center">
  <a href="https://mu-commerce-frontend.pages.dev">Live Store</a> ·
  <a href="https://mu-commerce-api.muaddhalsway.workers.dev">API</a> ·
  <a href="#admin-dashboard">Admin Panel</a> ·
  <a href="#getting-started">Quick Start</a>
</p>

---

## What This Is

A production-grade, fully functional e-commerce platform built from scratch. Not a template. Not a tutorial project. Every endpoint, every database table, every UI component — hand-built.

**Live:** `https://67d1d042.mu-commerce-frontend.pages.dev`  
**API:** `https://mu-commerce-api.muaddhalsway.workers.dev`

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLOUDFLARE EDGE                       │
│                                                         │
│  ┌──────────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Workers API  │  │  D1 DB   │  │  KV (Sessions)    │  │
│  │  server.js    │  │  16 tbls │  │  Token Store      │  │
│  │  ~1500 lines  │  │  194 LOC │  │                   │  │
│  └──────┬───────┘  └──────────┘  └───────────────────┘  │
│         │                                                │
│         ├── Shippo (Shipping Labels + Rates)             │
│         ├── Aramex (Tracking + Rate Calculator)          │
│         ├── Stripe (Payment Processing)                  │
│         └── Web Crypto API (PBKDF2 Password Hashing)     │
│                                                         │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│              CLOUDFLARE PAGES (SPA)                     │
│                                                         │
│  React 18 · TypeScript · Tailwind CSS 4 · shadcn/ui    │
│  Framer Motion · Recharts · 61 source files             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Features

### Storefront
- **14 pages** — Home, Shop, Product, Wishlist, Account, Auth, About, Contact, Shipping Info, Returns, Size Guide, Sustainability, Shipping Methods, Admin
- **Product gallery** — 4 custom images per product, admin-editable, infinite scroll testimonials
- **Cart & Checkout** — Quantity controls, size/color selection, Stripe checkout session
- **Search & Filter** — By category, gender, price range
- **Wishlist** — Persisted per user, synced across sessions
- **Responsive** — Mobile-first, works on every screen size

### Admin Dashboard (12 tabs)
| Tab | What It Does |
|---|---|
| **Overview** | Revenue, orders, net profit, shipping costs, carrier breakdown |
| **Products** | CRUD with 4-image gallery editor, live previews |
| **Orders** | Status management, tracking, shipment creation |
| **Reviews** | Site-wide testimonials — add, edit, delete, star ratings |
| **Product Reviews** | Per-product reviews from customers, filterable, deletable |
| **Returns** | Return request management |
| **Coupons** | Create % or $ coupons, min order, expiry, usage tracking + audit logs |
| **Inventory** | Stock levels, SKU, barcode, bulk updates |
| **Customers** | User management |
| **Audit Logs** | Every admin action tracked with timestamp |
| **Analytics** | Charts and metrics (Recharts) |
| **Settings** | Store name, currency, shipping config, notification toggles |

### Shipping Integration
- **Shippo** — Real shipping label generation, rate comparison
- **Aramex** — SOAP/XML tracking API, rate calculator (sandbox)
- **Fallback rates** — Automatic when carriers are unavailable

### Security
- Passwords hashed with **Web Crypto API PBKDF2** (100,000 iterations)
- Sessions stored in **Cloudflare KV** (30-day TTL)
- Admin endpoints protected with role-based middleware
- Error responses sanitized — no stack traces exposed

---

## Database Schema

16 tables, all on Cloudflare D1:

```
products          orders            coupons           addresses
product_reviews   shipments         notifications     returns
reviews           tracking_events   store_settings    refunds
users             categories        audit_logs        carts
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Cloudflare Workers (V8 Isolates) |
| **Database** | Cloudflare D1 (SQLite at the edge) |
| **Sessions** | Cloudflare KV |
| **Frontend** | React 18 + TypeScript |
| **Styling** | Tailwind CSS 4 + shadcn/ui |
| **Animation** | Framer Motion (motion) |
| **Charts** | Recharts |
| **Shipping** | Shippo API + Aramex SOAP |
| **Payments** | Stripe |
| **Build** | Vite 6 |
| **Deploy** | Cloudflare Pages + Workers |

---

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Start frontend + backend
npm run dev:full
```

The API runs on `http://localhost:4001` and the frontend on `http://localhost:5173`.

### Default Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@mu-commerce.com` | `admin123` |
| Customer | `customer@example.com` | `customer123` |

---

## Deployment

```bash
# Initialize database
npm run db:init

# Seed sample data
npm run db:seed

# Deploy API to Workers
npx wrangler deploy

# Build and deploy frontend
npm run build
npx wrangler pages deploy dist --project-name=mu-commerce-frontend
```

---

## API Endpoints

**95+ endpoints** across:

| Category | Endpoints |
|---|---|
| **Auth** | Login, Register, Profile, Password Reset |
| **Products** | List, Get, Create, Update, Delete |
| **Product Reviews** | List by product, Add (auth optional), Admin delete |
| **Cart** | Get, Add, Update, Remove, Clear |
| **Orders** | Create, List, Get, Status Update |
| **Shipping** | Rates (Shippo + Aramex), Label creation, Tracking |
| **Wishlist** | Toggle, List |
| **Addresses** | CRUD, Default selection |
| **Admin** | Dashboard metrics, Users, Reviews, Returns, Refunds, Coupons, Inventory, Audit Logs, Notifications, Settings |
| **Deals** | List active, CRUD (admin) |

---

## Project Structure

```
├── server.js                    # Cloudflare Worker — all API routes (~1500 lines)
├── schema.sql                   # D1 database schema (16 tables)
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main app — 14 pages, routing, state (~3800 lines)
│   │   └── components/ui/       # shadcn/ui components
│   ├── components/
│   │   └── AdminDashboard.tsx   # 12-tab admin panel (~2000 lines)
│   └── services/
│       └── shippingService.js   # Shippo + Aramex integration (~700 lines)
├── wrangler.toml                # Cloudflare Workers config
└── vite.config.ts               # Vite build config
```

---

## License

Built by **MULAB** — Muaddh Al-Sway

