# MULAB — Education Lab Part 2

> Design Patterns · Design System · Architecture
> Every concept here exists in the MU-COMMERCE codebase. Learn why, not just how.

---

## Part 1: Design Patterns

> Recurring solutions to common problems in software design.

---

### 1.1 — Adapter Pattern

**What:** Converting one interface into another the system expects.

**Where:** `server.js` → `createDb(d1)`

```js
function createDb(d1) {
  return {
    get: async (sql, ...params) => {
      const stmt = d1.prepare(sql);
      return params.length ? await stmt.bind(...params).first() : await stmt.first();
    },
    all: async (sql, ...params) => { ... },
    run: async (sql, ...params) => { ... },
  };
}
```

**Why:** Cloudflare D1's native API is `d1.prepare(sql).bind(...).first()`. Every route would need 3 lines of boilerplate. `createDb` adapts D1 into a simpler `{ get, all, run }` interface that every route can use uniformly.

**The lesson:** When an external library's API doesn't match what your code needs, write an adapter — a thin wrapper that translates calls.

**Practice:** Write an adapter that wraps `fetch()` into `api.get(url)`, `api.post(url, body)` with automatic JSON parsing and error handling.

---

### 1.2 — Factory Pattern

**What:** Creating objects through a function instead of `new` or literal construction.

**Where:** `server.js` → `createSessionToken()`, `hashPassword()`, `json()`

```js
function createSessionToken() {
  return [...crypto.getRandomValues(new Uint8Array(32))]
    .map(b => b.toString(16).padStart(2, '0')).join('');
}

function json(data, status = 200, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(env) },
  });
}
```

**Why:** These functions encapsulate creation logic. `json()` doesn't just serialize — it adds CORS headers, content type, and status. Changing the response format means changing one function, not 95 endpoints.

**The lesson:** Never construct complex objects inline when you can wrap the logic in a named function.

---

### 1.3 — Middleware Pattern (Composed)

**What:** Functions that run before the main handler, each adding behavior.

**Where:** `server.js` → `requireAdmin()`, `getSessionUser()`, CORS handling

```js
// CORS middleware (runs first)
if (method === 'OPTIONS') {
  return new Response(null, { status: 204, headers: corsHeaders(env) });
}

// Auth middleware (runs per protected route)
async function requireAdmin(request, env) {
  const user = await getSessionUser(request, env);
  if (!user) return { error: 'Unauthorized', status: 401 };
  if (user.role !== 'admin') return { error: 'Forbidden', status: 403 };
  return { user };
}

// Usage in a route:
const admin = await requireAdmin(request, env);
if (admin.error) return json({ error: admin.error }, admin.status, env);
```

**Why:** Without middleware, every protected route would duplicate auth logic. With `requireAdmin()`, adding protection is one line. The middleware composes: CORS → Auth → Route Handler.

**The lesson:** Extract repeated pre-processing into functions that either return early (error) or pass through (success).

---

### 1.4 — Normalizer / Data Mapper Pattern

**What:** Converting database rows into clean frontend-ready objects.

**Where:** `server.js` → `normalizeProduct()`, `normalizeReview()`, `normalizeUser()`

```js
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
```

**Why:** D1 stores booleans as integers (0/1), arrays as JSON strings, and may have missing columns. `normalizeProduct` converts raw DB rows into proper JS objects with correct types, parsed arrays, and default images.

**The lesson:** Never send raw database rows to the frontend. Always transform them through a normalizer.

---

### 1.5 — Guard Clause Pattern

**What:** Checking preconditions at the top of a function and returning early if invalid.

**Where:** Every route in `server.js`

```js
if (path === '/api/products' && method === 'POST') {
  const admin = await requireAdmin(request, env);
  if (admin.error) return json({ error: admin.error }, admin.status, env);

  const body = await readBody(request);
  const { name, price, image, category, gender } = body;
  if (!name || !price || !image || !category || !gender) {
    return json({ error: 'Name, price, image, category, and gender are required' }, 400, env);
  }

  // ... main logic only runs if all checks pass
}
```

**Why:** Nesting logic inside `if (valid) { ... }` creates pyramid hell. Guard clauses flatten the code: check → reject → continue.

**The lesson:** Validate early, reject early, keep the happy path flat.

---

### 1.6 — URL Router Pattern (Custom)

**What:** Matching URL patterns with parameters, like Express routing.

**Where:** `server.js` → `matchRoute()`

```js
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

// Usage:
const m = matchRoute('GET', path, '/api/products/:id', method);
if (m) {
  const row = await db.get('SELECT * FROM products WHERE id = ?', Number(m.id));
}
```

**Why:** Cloudflare Workers don't have Express. This custom router extracts `:param` segments and returns them as an object. `matchRoute('PUT', '/api/products/5', '/api/products/:id', 'PUT')` returns `{ id: '5' }`.

**The lesson:** You don't need a framework to build routing. Pattern matching is just string comparison.

---

### 1.7 — Fallback / Graceful Degradation Pattern

**What:** Trying the real system first, falling back to a default when it fails.

**Where:** `src/services/shippingService.js` → `getShippingRates()`

```js
async function getShippingRates(origin, destination, items) {
  try {
    const [shippoRates, aramexRates] = await Promise.allSettled([
      getShippoRates(origin, destination, items),
      getAramexRates(origin, destination, items),
    ]);
    const rates = [];
    if (shippoRates.status === 'fulfilled') rates.push(...shippoRates.value);
    if (aramexRates.status === 'fulfilled') rates.push(...aramexRates.value);
    if (rates.length > 0) return rates;
  } catch {}
  // Fallback: generate estimated rates
  return generateFallbackRates(origin, destination, items);
}
```

**Why:** Real APIs go down. Instead of showing an error page, show estimated rates. The user experience degrades gracefully instead of breaking.

**The lesson:** Never let an external dependency be a single point of failure. Always have a fallback.

---

### 1.8 — Seed / Idempotent Initialization Pattern

**What:** Populating data on first run, skipping if already present.

**Where:** `server.js` → `seedData()`

```js
async function seedData(db, env) {
  const hasProducts = await db.get('SELECT COUNT(*) AS count FROM products');
  if (!hasProducts || !hasProducts.count) {
    for (const p of SEED_PRODUCTS) {
      await db.run('INSERT OR IGNORE INTO products (...) VALUES (...)', ...);
    }
  }
  // Same for users, orders, categories, reviews, deals...
}
```

**Why:** Running the app twice shouldn't duplicate data. `INSERT OR IGNORE` + count check ensures seeding is idempotent — safe to run multiple times.

**The lesson:** Database initialization must be safe to repeat. Check before inserting.

---

### 1.9 — State Machine Pattern (Client-Side)

**What:** Representing UI states as discrete modes with transitions.

**Where:** `src/app/App.tsx` → `page` state

```ts
type Page = "home" | "shop" | "product" | "account" | "wishlist" | "admin" | "login" | "register" | "about" | "contact" | "shipping-info" | "returns" | "size-guide" | "sustainability" | "shipping-methods";

const [page, setPage] = useState<Page>("home");
```

**Why:** The app can only be in one page at a time. `setPage("shop")` is a state transition. The entire routing system is a state machine with 15 states and `setPage` as the transition function.

**The lesson:** State machines make impossible states impossible. You can't be on "home" and "shop" simultaneously.

---

### 1.10 — Lifting State Up Pattern

**What:** Moving shared state to the closest common ancestor.

**Where:** `src/app/App.tsx` → `cart`, `wishlist`, `user`, `page` all live in `App`

```tsx
function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null);

  return (
    <div>
      <Header wishlist={wishlist} cart={cart} user={user} />
      {page === "shop" && <ShopPage cart={cart} onAddToCart={addToCart} ... />}
      {page === "product" && <ProductPage product={selectedProduct} ... />}
      <Footer setPage={setPage} />
    </div>
  );
}
```

**Why:** `cart` is needed by Header (badge count), ShopPage (add to cart), and ProductPage (buy button). The state can't live in any child — it must live in their common parent (`App`) and be passed down as props.

**The lesson:** When two components need the same data, move that state up to their shared parent.

---

### 1.11 — Container / Presentation Pattern

**What:** Separating data-fetching logic (container) from UI rendering (presentation).

**Where:** `src/components/AdminDashboard.tsx` → every Tab

```tsx
// Container (data logic)
function ReviewsTab() {
  const [reviews, setReviews] = useState([]);
  const fetchReviews = async () => { ... };
  useEffect(() => { fetchReviews(); }, []);
  const handleDelete = async (id) => { ... };

  // Presentation (UI)
  return (
    <div>
      {reviews.map(r => <ReviewCard key={r.id} review={r} onDelete={handleDelete} />)}
    </div>
  );
}
```

**Why:** Mixing data fetching and rendering in one component makes it untestable and hard to modify. The container handles `useState`, `useEffect`, API calls. The presentation is pure JSX.

**The lesson:** Separate "what data do I need" from "how do I display it."

---

### 1.12 — Strategy Pattern

**What:** Swapping algorithms at runtime.

**Where:** `src/services/shippingService.js` → multiple carrier strategies

```js
// Strategy 1: Shippo
async function getShippoRates(origin, destination, items) { ... }

// Strategy 2: Aramex
async function trackWithAramex(trackingNumber) { ... }

// Strategy 3: Fallback
function generateFallbackRates(origin, destination, items) { ... }

// Orchestrator picks the best available
async function getShippingRates(...) {
  // Try Shippo + Aramex in parallel, fallback if both fail
}
```

**Why:** Different carriers have different APIs (REST vs SOAP). Each is a strategy. The orchestrator doesn't care which one works — it tries all and uses what succeeds.

**The lesson:** When you have multiple ways to do something, encapsulate each as a strategy and pick dynamically.

---

### 1.13 — Observer Pattern (via React)

**What:** Components re-render when observed state changes.

**Where:** Every `useState` + `useEffect` in the app

```tsx
const [reviews, setReviews] = useState([]);
// React observes `reviews` — when setReviews() is called,
// every component using `reviews` re-renders automatically

useEffect(() => {
  fetch(`${API_BASE}/api/reviews`).then(r => r.json()).then(setReviews);
}, []); // Fetch once on mount, then React handles the rest
```

**Why:** You don't manually tell components to update. React's state system is an observer — state changes trigger re-renders automatically.

**The lesson:** Declarative UI = you describe what should render for each state, not how to update the DOM.

---

### 1.14 — Compound Component Pattern

**What:** Components that work together through implicit shared context.

**Where:** shadcn/ui Dialog, Tabs, Accordion

```tsx
// Compound: these work together
<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
  </DialogContent>
</Dialog>

// Internal: Radix shares state between compound parts
// Dialog manages open/close state
// DialogTrigger knows to open it
// DialogContent knows to render the overlay
```

**Why:** Instead of passing `isOpen`, `onClose`, `onOpen` to every piece, the compound components share state internally. The API is clean and hard to misuse.

**The lesson:** When components are always used together, make them share state internally.

---

## Part 2: Design System

> The visual language and component architecture that makes the UI consistent.

---

### 2.1 — Color System

**What:** A limited, intentional palette applied consistently.

**Where:** Entire codebase

```
Primary:    #111 (near-black)    — buttons, text, borders
Background: #FFFFFF (white)       — cards, inputs
Surface:    #F5F3F0 (warm gray)  — section backgrounds, hover states
Accent:     #F0EDE8 (light warm)  — image placeholders, borders
Destructive: red-500/red-700     — sale badges, delete actions
Success:    green-500/green-700  — verified badges, stock indicators
Muted:      text-muted-foreground — secondary text, labels, descriptions
Border:     #E8E8E8             — dividers, card borders, separators
```

**Why:** Luxury brands use minimal palettes. Black + white + one warm neutral. No competing colors. The product images are the color — the UI stays neutral.

**The lesson:** A design system's power is in restraint. Limit your palette to 3-5 colors max.

---

### 2.2 — Typography System

**What:** Two font families with strict role assignment.

**Where:** `src/app/App.tsx` → `serif`, `sans` style objects

```ts
const serif = { fontFamily: "'Playfair Display', serif" };
const sans = { fontFamily: "'Manrope', sans-serif" };
```

```
Serif (Playfair Display):  Headlines, product names, page titles
  → "What Our Customers Say"
  → "Structured Linen Blazer"
  → "4.8"

Sans (Manrope):  Everything else
  → Navigation, body text, labels, buttons, prices, descriptions
```

**Why:** Serif = elegance, heritage, luxury. Sans-serif = modern, clean, functional. Using both creates visual hierarchy without extra colors or weights.

**The lesson:** Two fonts is enough. One for display, one for body. Never more than three.

---

### 2.3 — Spacing Scale

**What:** Consistent spacing using Tailwind's scale.

**Where:** Everywhere

```
Micro:    2-4px   → gap-0.5, gap-1, p-0.5, p-1
Small:    6-12px  → gap-2, gap-3, p-2, p-3, mb-2
Medium:   16-24px → gap-4, gap-5, p-4, p-6, mb-6
Large:    32-48px → gap-8, gap-10, p-8, p-10, mb-8, mb-10
Section:  64-80px → py-16, py-20, py-24, py-28
Page:     96px+   → max-w-[1440px], px-6, lg:px-12
```

**Why:** The 4px base scale (2, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96) creates rhythm. Components feel "right" because spacing is proportional, not random.

**The lesson:** Never use arbitrary pixel values. Always use the nearest scale step.

---

### 2.4 — Component Variants (CVA Pattern)

**What:** Defining visual variants through a type-safe configuration.

**Where:** `src/app/components/ui/button.tsx`

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center ...",  // base styles
  {
    variants: {
      variant: {
        default:     "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline:     "border bg-background text-foreground hover:bg-accent",
        secondary:   "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:       "hover:bg-accent hover:text-accent-foreground",
        link:        "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm:      "h-8 rounded-md gap-1.5 px-3",
        lg:      "h-10 rounded-md px-6",
        icon:    "size-9 rounded-md",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

// Usage:
<Button variant="outline" size="lg">Click Me</Button>
```

**Why:** Without CVA, you'd write `<button className={cn(isActive ? "bg-black text-white" : "bg-white text-black", isSmall ? "px-3 py-1" : "px-6 py-3")}>`. CVA makes variants declarative, discoverable, and type-safe.

**The lesson:** For any component with multiple visual states, define variants upfront with CVA.

---

### 2.5 — The `cn()` Utility Pattern

**What:** Merging Tailwind classes without conflicts.

**Where:** Every component → `src/app/components/ui/utils.ts`

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Usage:
className={cn(
  "base-class",
  isActive && "active-class",
  isDisabled && "disabled-class",
  customClassName
)}
```

**Why:** Tailwind has conflicting classes (e.g., `p-4` and `p-6`). `twMerge` resolves conflicts, keeping the last one. `clsx` handles conditional joining. Together, they make dynamic classes safe.

**The lesson:** Never concatenate Tailwind strings manually. Always use `cn()`.

---

### 2.6 — Design Tokens → CSS Variables

**What:** Semantic color names that map to actual values.

**Where:** Tailwind CSS variables (in CSS files)

```css
--background: 0 0% 100%;        /* white */
--foreground: 240 10% 3.9%;      /* near-black */
--muted: 240 4.8% 95.9%;        /* light gray */
--primary: 240 5.9% 10%;        /* dark */
--border: 240 5.9% 90%;         /* light border */
--destructive: 0 84.2% 60.2%;  /* red */
```

**Why:** Instead of `text-gray-500` everywhere, you write `text-muted-foreground`. If the brand changes, you update one CSS variable, not 500 class names.

**The lesson:** Name your colors by purpose, not by appearance.

---

### 2.7 — Layout Patterns

**What:** Reusable page structures.

**Where:** Every page in `App.tsx`

```
Pattern 1: Max-width container
<div className="max-w-[1440px] mx-auto px-6 lg:px-12">

Pattern 2: Hero section
<section className="bg-[#111] text-white py-20 lg:py-28">
  <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">

Pattern 3: Product grid
<div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">

Pattern 4: Two-column detail
<div className="grid lg:grid-cols-2 gap-10 lg:gap-20">

Pattern 5: Section divider
<div className="border-t border-[#E8E8E8] pt-16">

Pattern 6: Accordion
<div className="border-t border-[#E8E8E8]">
  <div className="border-b border-[#E8E8E8] py-4">
```

**Why:** Consistent layouts make pages feel like part of the same site. Every section follows the same container, padding, and max-width rules.

**The lesson:** Define 6-8 layout patterns. Reuse them everywhere.

---

### 2.8 — Interactive State Language

**What:** Consistent visual feedback for every interactive element.

**Where:** Buttons, links, cards, inputs

```
Default:    border-[#E0E0E0], text-foreground
Hover:      border-[#111], hover:bg-[#2a2a2a], hover:text-foreground
Active:     bg-[#111] text-white
Disabled:   disabled:opacity-40 disabled:cursor-not-allowed
Focus:      focus:border-[#111] focus:outline-none
Selected:   bg-[#111] text-white border-[#111]
```

**Why:** Users need to know what's clickable, what's selected, and what's disabled. Every interactive element follows the same state language.

**The lesson:** Define hover/active/disabled/focus styles once. Apply them to every interactive element.

---

### 2.9 — Icon System

**What:** Consistent icon library with defined sizes.

**Where:** `lucide-react` throughout

```tsx
// Standard icon sizes:
<Star style={{ width: 14, height: 14 }} />     // inline with text
<Trash2 style={{ width: 13, height: 13 }} />   // buttons
<Heart style={{ width: 15, height: 15 }} />    // toggle actions
<Check style={{ width: 9, height: 9 }} />      // badges
<ShoppingBag style={{ width: 18, height: 18 }} /> // nav
```

**Why:** Mixing icon libraries (Font Awesome + Material + custom) creates visual inconsistency. One library, defined sizes, used consistently.

**The lesson:** Pick one icon library. Define size tokens (9px badge, 13px button, 15px toggle, 18px nav).

---

### 2.10 — Badge / Tag System

**What:** Consistent labels for status, category, and metadata.

**Where:** Product cards, admin dashboard

```tsx
// Product badges:
<span className="text-[8px] font-bold tracking-[0.2em] uppercase bg-[#111] text-white px-2 py-0.5">New</span>
<span className="text-[8px] font-bold tracking-[0.2em] uppercase bg-red-50 text-red-700 px-2 py-0.5">−20%</span>

// Verified badge:
<span className="flex items-center gap-0.5 text-[8px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5">
  <Check style={{ width: 9, height: 9 }} /> Verified
</span>

// Admin status badge:
<span className="px-2 py-0.5 rounded text-[10px] font-medium bg-green-500/10 text-green-400 border border-green-500/20">
  SHIPPED
</span>
```

**Why:** Badges are the UI's vocabulary. They must be instantly recognizable. Same size, same weight, same positioning across the entire app.

**The lesson:** Badges = 8-10px text, uppercase, bold, high-contrast background.

---

## Part 3: Architecture Concepts

> How the system is structured at the highest level.

---

### 3.1 — Client-Server Separation

**What:** Frontend and backend are completely separate applications.

```
┌─────────────────────┐        ┌─────────────────────┐
│   FRONTEND (SPA)    │ fetch  │   BACKEND (Worker)  │
│   Cloudflare Pages  │ ────→  │   Cloudflare Workers│
│                     │        │                     │
│   React + TypeScript│  JSON  │   D1 + KV + APIs    │
│   Tailwind + shadcn │ ←────  │                     │
└─────────────────────┘        └─────────────────────┘
```

**Why:** The frontend doesn't know about D1, Shippo, or Stripe. The backend doesn't know about React, Tailwind, or Framer Motion. They communicate only through JSON over HTTP.

**The lesson:** A clean API contract means you can replace the frontend (React → Vue) or backend (Workers → Node) without touching the other.

---

### 3.2 — Edge Architecture

**What:** Code runs on Cloudflare's edge network — within 50ms of every user on Earth.

```
User (anywhere) → Nearest Cloudflare POP → Worker (V8 Isolate) → D1 (SQLite at edge)
                                    ↕
                            KV (global key-value)
```

**Why:** Traditional servers are in one region (e.g., US-East). Edge servers are in 300+ cities. A user in Tokyo hits a Tokyo worker, not a Virginia server. Latency drops from 200ms to 20ms.

**The lesson:** Edge = compute close to users. Workers + D1 + KV = full stack at the edge.

---

### 3.3 — Database-per-Service (Single Service Here)

**What:** The API is one service, the database is one database, but they have clear boundaries.

```
server.js (1490 lines)
├── Auth module:     hashPassword, verifyPassword, getSessionUser, requireAdmin
├── Routing module:  matchRoute, URL parsing, CORS
├── Data module:     createDb, normalizeProduct, normalizeReview, seedData
├── Response module: json(), readBody(), corsHeaders()
└── Route handlers:  95+ endpoint blocks

D1 Database (16 tables)
├── Core:     products, users, categories
├── Commerce: orders, carts, deals, coupons
├── Logistics: shipments, tracking_events, addresses
├── Admin:    audit_logs, notifications, store_settings
└── Reviews:  reviews, product_reviews, returns, refunds
```

**Why:** Even in one file, the code is organized by responsibility. Auth logic doesn't mix with shipping logic. Database tables have clear ownership.

**The lesson:** Organize by responsibility, not by file type.

---

### 3.4 — Schema-First Development

**What:** Define the database schema before writing any code.

```
1. schema.sql (194 lines)
   → 16 tables, 13 indexes, 6 foreign keys
   
2. server.js routes
   → Every route maps to a table
   → Every query matches a schema definition
   
3. Frontend types
   → TypeScript interfaces mirror DB columns
```

**Why:** The schema is the source of truth. API responses must match what the database stores. Frontend types must match what the API returns. Starting from the DB prevents mismatches.

**The lesson:** Write the schema first. Everything else follows.

---

### 3.5 — API Contract / Consumer-Driven Design

**What:** The API shape is defined before either side is built.

```ts
// Frontend expects:
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  images: string[];
  colors: string[];
  sizes: string[];
  // ...
}

// Backend returns:
function normalizeProduct(row) {
  return {
    ...row,
    colors: JSON.parse(row.colors),
    sizes: JSON.parse(row.sizes),
    images: [...],
  };
}
```

**Why:** The frontend's TypeScript interface and the backend's `normalizeProduct` must agree on the shape. If the API returns `colors` as a string but the frontend expects an array, the app breaks.

**The lesson:** Define the API contract (what shape data comes in) before implementing either side.

---

### 3.6 — Stateless Server Pattern

**What:** The server stores nothing between requests. All state is in D1 or KV.

```
Request 1: User logs in → Token stored in KV (not in Worker memory)
Request 2: User adds to cart → Cart stored in D1 (not in Worker memory)
Request 3: User checks out → Order stored in D1 (not in Worker memory)

Worker memory: EMPTY after each request
D1: Persistent (survives restarts)
KV: Persistent (survives restarts)
```

**Why:** Cloudflare Workers are V8 isolates — they spin up, handle a request, and die. There is no "server memory" between requests. This is why sessions are in KV, not `const sessions = {}`.

**The lesson:** Serverless = stateless. All persistent state must live in external storage.

---

### 3.7 — Progressive Enhancement

**What:** Core functionality works without JavaScript; enhanced features add on top.

```
Level 1: HTML (structure)
  → Product name, price, images visible

Level 2: CSS (styling)  
  → Layout, colors, typography, responsive grid

Level 3: JavaScript (interactivity)
  → Add to cart, filter, search, animations

Level 4: API (dynamic data)
  → Real products from D1, user auth, orders

Level 5: Advanced (polish)
  → Framer Motion, infinite scroll, toast notifications
```

**Why:** The app loads HTML first, then styles, then scripts. If JS fails to load, the structure is still there. Each layer enhances the previous.

**The lesson:** Build in layers. Structure → Style → Behavior → Data → Polish.

---

### 3.8 — Separation of Concerns (Service Layer)

**What:** Business logic is extracted from route handlers into service modules.

```
server.js (route handlers)
├── imports shippingService.js → getShippingRates, trackShipment, createShipment
├── imports adminService.js    → getDashboardMetrics, getRevenueMetrics
└── imports userService.js     → getUserOrders, getTrackingTimeline

Route handler:
  const rates = await getShippingRates(origin, destination, items);
  // Route doesn't know HOW rates are calculated
  // It just calls the service and returns the result
```

**Why:** If Shippo's API changes, you update `shippingService.js`, not 10 route handlers. If you add a new carrier, you add a function to the service, not to every route.

**The lesson:** Route handlers should be thin: parse request → call service → return response.

---

### 3.9 — Horizontal Scaling (Serverless)

**What:** The platform automatically scales to handle any traffic.

```
1 user:     1 Worker instance
100 users:  100 Worker instances (parallel)
100K users: 100K Worker instances (Cloudflare handles this)

No config needed. No servers to provision. No load balancer.
```

**Why:** Traditional scaling: buy more servers → configure load balancer → deploy to multiple regions. Serverless scaling: write code → deploy → Cloudflare handles the rest.

**The lesson:** Serverless = infinite horizontal scaling by default.

---

### 3.10 — Environment Strategy

**What:** Different configs for development and production.

```toml
# wrangler.toml
[env.development]
  name = "mu-commerce-api-dev"
  [env.development.vars]
    ENVIRONMENT = "development"
    LOG_LEVEL = "debug"

[env.production]
  name = "mu-commerce-api"
  [env.production.vars]
    ENVIRONMENT = "production"
    LOG_LEVEL = "info"
    SHIPPO_API_KEY = "shippo_test_..."
    STRIPE_SECRET_KEY = "sk_test_..."
```

```
Development:  wrangler dev       → localhost:4001
Production:   wrangler deploy    → mu-commerce-api.workers.dev
Frontend:     wrangler pages deploy → mu-commerce-frontend.pages.dev
```

**Why:** The same code runs in both environments. The only difference is configuration. Dev can have debug logging, test API keys, and local database. Prod has real keys and remote D1.

**The lesson:** Never hardcode environment-specific values. Always use env vars.

---

### 3.11 — Deployment Pipeline

**What:** A repeatable process from code to production.

```
1. Write code (local)
2. Test locally (npm run dev:full)
3. Build frontend (npm run build → dist/)
4. Deploy API (wrangler deploy → Workers)
5. Deploy frontend (wrangler pages deploy → Pages)
6. Verify (open live URL)
```

```
┌──────┐    ┌──────┐    ┌────────┐    ┌──────────┐    ┌───────┐
│ Code │ → │ Build │ → │ Deploy │ → │  Verify  │ → │ Done  │
└──────┘    └──────┘    └────────┘    └──────────┘    └───────┘
  local      vite        wrangler       browser
             build       deploy         test
```

**Why:** Automation prevents mistakes. `npm run build` always produces the same output. `wrangler deploy` always deploys to the same place. No manual FTP, no "did I upload the right folder?"

**The lesson:** Automate everything. Build → Deploy → Verify. Never deploy manually.

---

### 3.12 — Security Architecture

**What:** Defense in depth — multiple layers of protection.

```
Layer 1: CORS
  → Only allow requests from known origins

Layer 2: Authentication
  → Bearer token required for protected routes

Layer 3: Authorization
  → requireAdmin() checks role before proceeding

Layer 4: Input Validation
  → Reject missing/wrong fields at the route level

Layer 5: Parameterized Queries
  → Never string-concatenate SQL (prevents injection)

Layer 6: Error Sanitization
  → Catch all errors, return generic message (no stack traces)

Layer 7: Password Security
  → PBKDF2 + salt + constant-time comparison

Layer 8: Session Security
  → Tokens in KV with TTL, not in cookies or localStorage (server-side)
```

**Why:** No single layer is enough. If CORS is misconfigured, authentication still protects. If authentication is bypassed, authorization still blocks. If authorization fails, input validation still rejects bad data.

**The lesson:** Security is not one feature — it's layers of defense.

---

## Concept Count

```
Design Patterns .............  14 patterns
Design System ...............  10 concepts
Architecture Concepts .......  12 concepts
                             ─────────────
                    TOTAL:   36 concepts
```

---

## Learning Order

```
Week 1:  Design System (colors, typography, spacing, variants, cn())
Week 2:  Layout Patterns + Interactive States + Badge System
Week 3:  Adapter + Factory + Guard Clause + Normalizer
Week 4:  Middleware + Router + State Machine + Container/Presentation
Week 5:  Client-Server + Edge Architecture + Schema-First
Week 6:  API Contract + Stateless Server + Service Layer
Week 7:  Fallback + Strategy + Observer + Compound Components
Week 8:  Security Architecture + Environment Strategy + Deployment
```

---

*Built by MULAB — Muaddh Al-Sway*
