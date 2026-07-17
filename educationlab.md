# MULAB — Education Lab

> A complete learning roadmap based on the MU-COMMERCE codebase.
> Every concept here is used in production. Master them in order.

---

## What You're Building Toward

A full-stack e-commerce platform:
- **Frontend:** React 18 + TypeScript + Tailwind CSS 4 + 47 shadcn/ui components
- **Backend:** Cloudflare Workers + D1 (SQL) + KV (Sessions)
- **Integrations:** Shippo (shipping), Aramex (SOAP/XML), Stripe (payments)
- **Total:** ~8,500 lines of code, 95+ API endpoints, 16 database tables, 150+ concepts

---

## Phase 1 — Foundation (Weeks 1–3)

> Without this, nothing else works.

### JavaScript ES6+

| Concept | What It Is | Where In Code |
|---|---|---|
| Destructuring | Extract values from objects/arrays | `const { name, price } = body` in every route |
| Arrow Functions | Shorter function syntax | `(req, res) => { ... }` |
| Template Literals | String interpolation | `` `SELECT * FROM products WHERE id = ${id}` `` |
| Spread/Rest | Copy or collect | `...row`, `...params` |
| `async/await` | Async flow control | Every `fetch()` call, every DB query |
| `Promise.all` | Parallel execution | Shippo + Aramex rates simultaneously |
| `Promise.allSettled` | Resilient parallel | Aramex fallback when one fails |
| `Array.map` | Transform arrays | `rows.map(normalizeProduct)` |
| `Array.filter` | Select items | `reviews.filter(r => r.verified)` |
| `Array.reduce` | Accumulate values | `reviews.reduce((s, r) => s + r.rating, 0)` |
| Ternary Operator | Inline if/else | `selectedSize ? "Add to Bag" : "Select a Size"` |
| Optional Chaining | Safe property access | `product?.images?.length` |
| Nullish Coalescing | Default values | `images ?? existing.images` |
| `try/catch` | Error handling | Every endpoint in `server.js` |
| `for...of` | Iteration | Sequential API calls |
| `Array.from` | Create arrays | `Array.from({ length: 5 })` for star ratings |
| `Math.round/floor` | Rounding | Discount calculations, pagination |

**Practice:** Write 10 functions using async/await, destructuring, and array methods.

---

### TypeScript

| Concept | What It Is | Where In Code |
|---|---|---|
| Interfaces | Shape of objects | `interface Product { id: number; name: string; ... }` |
| Optional Properties | May or may not exist | `isNew?: boolean` |
| Type Aliases | Named types | `type Page = "home" \| "shop" \| "product"` |
| Union Types | Multiple possible values | `"Women" \| "Men" \| "Unisex"` |
| Function Signatures | Typed parameters | `(product: Product, size?: string) => void` |
| Generic Typing | Reusable types | `useState<Product \| null>(null)` |
| `as const` | Literal types | Tab definitions in AdminDashboard |
| Type Assertions | Override inference | `Number(m.id)` |

**Practice:** Define interfaces for a blog app (Post, Comment, User) with proper relationships.

---

### React

| Concept | What It Is | Where In Code |
|---|---|---|
| `useState` | Local state | Every component — `selectedColor`, `quantity`, `mainImage` |
| `useEffect` | Side effects | Data fetching on mount: `useEffect(() => { fetch(...) }, [])` |
| `useCallback` | Memoize functions | `refresh` in AdminDashboard |
| `useRef` | DOM references | Scroll tracking in `HomePage` |
| `useMemo` | Memoize values | Derived calculations |
| Props | Parent → child data | `<ProductCard product={p} onView={onView} />` |
| Lifting State Up | Shared state in parent | `cart`, `wishlist`, `page` live in `App`, passed down |
| Controlled Inputs | State-bound forms | `value={form.name} onChange={e => setForm({...form, name: e.target.value})}` |
| Conditional Rendering | Show/hide elements | `{selectedSize && <p>Ready to add</p>}` |
| List Rendering | Render from arrays | `{products.map(p => <ProductCard ... />)}` |
| Keys | Stable list identifiers | `key={product.id}` or `key={`${review.id}-${i}`}` |
| Children Pattern | Composition | `<motion.div>...</motion.div>` |
| Custom Hooks | Reusable logic | `useUser()`, `useShipping()`, `useAdmin()` |

**Practice:** Build a todo app with add, delete, filter (all/active/completed) using only useState and useEffect.

---

### Tailwind CSS

| Concept | What It Is | Where In Code |
|---|---|---|
| Utility Classes | Single-purpose styles | `flex`, `grid`, `p-6`, `text-sm`, `bg-[#111]` |
| Responsive Prefixes | Screen breakpoints | `sm:grid-cols-2 lg:grid-cols-4` |
| Arbitrary Values | Custom values | `bg-[#F5F3F0]`, `text-[10px]`, `tracking-[0.3em]` |
| State Variants | Interactive states | `hover:bg-[#2a2a2a]`, `disabled:opacity-40`, `focus:border-[#111]` |
| Spacing Scale | Consistent spacing | `p-6` = 24px, `gap-2.5` = 10px, `mb-14` = 56px |
| Flexbox | Layout | `flex items-center justify-between gap-4` |
| CSS Grid | Grid layout | `grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10` |
| Transitions | Smooth changes | `transition-colors duration-500` |
| `cn()` Utility | Conditional classes | `cn("base", isActive && "active", isDisabled && "disabled")` |
| Aspect Ratio | Proportional sizing | `aspect-[3/4]` for product images |

**Practice:** Recreate any product card layout using only Tailwind classes.

---

## Phase 2 — Backend (Weeks 4–6)

> This is where the real power lives.

### REST API Design

| Concept | What It Is | Where In Code |
|---|---|---|
| HTTP Methods | CRUD semantics | GET (read), POST (create), PUT (update), DELETE (remove) |
| Status Codes | Response meaning | `200` OK, `201` Created, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `500` Error |
| URL Parameters | Resource identity | `/api/products/:id` — extract with `matchRoute()` |
| Query Parameters | Filtering/sorting | `?gender=Women&category=Blazers` via `url.searchParams` |
| Request Body | Input data | JSON body → `readBody(request)` |
| Response Format | Consistent shape | `json(data, statusCode)` or `json({ error }, statusCode)` |
| CORS | Cross-origin access | Preflight `OPTIONS` → 204, `Access-Control-Allow-*` headers |
| Idempotency | Safe retries | PUT replaces, POST creates |

**Practice:** Build a REST API for a blog with Posts and Comments (GET/POST/PUT/DELETE).

---

### SQL (Cloudflare D1 / SQLite)

| Concept | What It Is | Where In Code |
|---|---|---|
| `CREATE TABLE` | Define structure | 16 tables in `schema.sql` |
| `PRIMARY KEY` | Unique identifier | `id INTEGER PRIMARY KEY` (auto-increment) |
| `NOT NULL` | Required field | `name TEXT NOT NULL` |
| `DEFAULT` | Fallback value | `role TEXT NOT NULL DEFAULT 'customer'` |
| `UNIQUE` | No duplicates | `email TEXT NOT NULL UNIQUE` |
| `FOREIGN KEY` | Referential integrity | `FOREIGN KEY(orderId) REFERENCES orders(id)` |
| `INDEX` | Query speed | `CREATE INDEX idx_products_category ON products(category)` |
| `INSERT` | Create rows | `INSERT INTO products (...) VALUES (?,?,?,?,...)` |
| `SELECT` | Read rows | `SELECT * FROM products WHERE category = ?` |
| `UPDATE` | Modify rows | `UPDATE products SET name=? WHERE id=?` |
| `DELETE` | Remove rows | `DELETE FROM products WHERE id = ?` |
| `WHERE` | Filter | `WHERE gender = ? AND category = ?` |
| `ORDER BY` | Sort | `ORDER BY id`, `ORDER BY createdAt DESC` |
| `LEFT JOIN` | Combine tables | `LEFT JOIN shipments ON orders.id = shipments.orderId` |
| `COUNT/SUM/AVG` | Aggregation | `COUNT(*)`, `SUM(total)`, `AVG(rating)` |
| `GROUP BY` | Group rows | `GROUP BY status` for order breakdown |
| `COALESCE` | Null fallback | `COALESCE(?, existing_column)` for partial updates |
| `ALTER TABLE` | Schema migration | `ALTER TABLE products ADD COLUMN images TEXT` |
| Parameterized Queries | Security | `db.run('SELECT * FROM users WHERE email = ?', email)` — never string concat |

**Practice:** Design a database for an e-commerce app: Users, Products, Orders, OrderItems. Write queries for: all products, orders by user, total revenue per product.

---

### Authentication & Security

| Concept | What It Is | Where In Code |
|---|---|---|
| Password Hashing | Never store plaintext | PBKDF2 with Web Crypto API, 100,000 iterations, SHA-256 |
| Web Crypto API | Browser/Workers crypto | `crypto.subtle.importKey()`, `deriveBits()`, `exportKey()` |
| Constant-Time Compare | Prevent timing attacks | Byte-by-byte XOR comparison of hash digests |
| Session Tokens | Identify logged-in users | 64-char hex token → stored in KV → maps to userId |
| KV Storage | Token storage | `SESSION_KV.put('session:token', userId, { expirationTtl: 86400*30 })` |
| Bearer Tokens | Auth header | `Authorization: Bearer <token>` → extract → verify in KV |
| Role-Based Access | Admin vs customer | `requireAdmin()` checks `user.role === 'admin'` |
| Input Validation | Reject bad data | `if (!name \|\| !price) return json({ error: '...' }, 400)` |
| Error Sanitization | Don't leak internals | Top-level catch returns only `{ error: 'Internal server error' }` |
| CORS Headers | Allow frontend | `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods` |

**Practice:** Build a login/register system with hashed passwords, session tokens in memory, and role-based route protection.

---

### Cloudflare Workers

| Concept | What It Is | Where In Code |
|---|---|---|
| Worker Entry Point | Handler | `export default { async fetch(request, env, ctx) { ... } }` |
| Request Object | HTTP request | `request.method`, `request.url`, `request.headers`, `await request.text()` |
| Response Object | HTTP response | `new Response(body, { status, headers })` |
| URL API | Parse requests | `new URL(request.url)`, `url.pathname`, `url.searchParams` |
| Environment Variables | Config | `env.DB`, `env.SESSION_KV`, `env.SHIPPO_API_KEY` |
| D1 Binding | Database | `env.DB` → `createDb(env.DB)` → `db.get()`, `db.all()`, `db.run()` |
| KV Binding | Key-value store | `env.SESSION_KV.get()`, `.put()`, `.delete()` |
| `nodejs_compat` | Node.js polyfills | Enables `stripe` SDK on Workers |
| Wrangler CLI | Deploy tool | `wrangler deploy`, `wrangler dev`, `wrangler pages deploy` |
| `wrangler.toml` | Config file | Bindings, vars, environments, compatibility flags |
| Multi-Environment | Dev vs prod | `[env.development]` and `[env.production]` sections |

**Practice:** Deploy a simple Worker that returns `{ message: "Hello" }` using `wrangler deploy`.

---

## Phase 3 — Integration (Weeks 7–9)

> Connecting to the real world.

### Third-Party REST APIs

| Concept | What It Is | Where In Code |
|---|---|---|
| API Keys | Authentication | `env.SHIPPO_API_KEY`, `Authorization: ShippoToken <key>` |
| Headers | Request config | `Content-Type: application/json`, `Authorization: Bearer ...` |
| POST with JSON Body | Send data | `fetch(url, { method: 'POST', headers, body: JSON.stringify(data) })` |
| Response Parsing | Read results | `const data = await response.json()` |
| Error Handling | Graceful failure | `if (!response.ok) { ... }` |
| Timeouts | Prevent hangs | `AbortSignal.timeout(10000)` — abort after 10s |
| Fallback Logic | Graceful degradation | `generateFallbackRates()` when API is unavailable |
| Status Mapping | Normalize codes | `mapShippoStatus('TRANSIT')` → `'shipped'` |

**Practice:** Call a free public API (e.g., weather, GitHub) and display the data.

---

### SOAP/XML Integration (Aramex)

| Concept | What It Is | Where In Code |
|---|---|---|
| SOAP Envelope | XML wrapper | `<soap:Envelope xmlns:soap="...">` |
| SOAP Body | Request content | `<soap:Body><TrackShipments>...</TrackShipments>` |
| SOAP Header | Credentials | `<ClientInfo>`, `<UserName>`, `<Password>` |
| SOAPAction Header | Method identifier | `SOAPAction: "http://ws.aramex.net/ShippingAPI/v1/..."` |
| XML Construction | Building requests | String concatenation with proper nesting |
| XML Parsing (Regex) | Reading responses | `<TagName>value</TagName>` → extract value |
| XML Escaping | Safe characters | `escapeXml()`: `&` → `&amp;`, `<` → `&lt;` |
| Namespace Handling | XML identifiers | `xmlns:v1="http://ws.aramex.net/..."` |

**Practice:** Call a public SOAP API (e.g., currency conversion) using raw XML strings.

---

### Stripe Payments

| Concept | What It Is | Where In Code |
|---|---|---|
| SDK Setup | `new Stripe(key)` | Server-side only |
| Checkout Sessions | Payment flow | `stripe.checkout.sessions.create({ line_items, mode: 'payment' })` |
| Line Items | Products to buy | `price_data: { currency, product_data: { name }, unit_amount }` |
| Session URL | Redirect to pay | `session.url` → redirect customer |
| Webhooks | Async notifications | `stripe.webhooks.constructEvent(body, sig, secret)` |
| Event Types | What happened | `checkout.session.completed` → fulfill order |

**Practice:** Create a Stripe checkout session for a $10 product.

---

### Recharts (Data Visualization)

| Concept | What It Is | Where In Code |
|---|---|---|
| BarChart | Bar graphs | Revenue by month, order counts |
| LineChart | Trend lines | Sales over time |
| PieChart | Proportions | Order status breakdown |
| ResponsiveContainer | Sizing | `<ResponsiveContainer width="100%" height={300}>` |
| XAxis / YAxis | Axes | Labels, tick formatting |
| CartesianGrid | Grid lines | Background grid |
| Tooltip | Hover info | Custom tooltip component |
| Cell | Segment colors | `<Cell fill="#111" />` for pie slices |
| Data Shape | Input format | `[{ name: 'Jan', value: 4000 }, ...]` |

**Practice:** Create a bar chart showing monthly sales data from an array.

---

## Phase 4 — Advanced (Weeks 10–12)

> The polish that makes it production-grade.

### shadcn/ui Component System

| Concept | What It Is | Where In Code |
|---|---|---|
| Radix UI Primitives | Headless accessible components | 26 packages: Dialog, Tabs, DropdownMenu, etc. |
| CVA (class-variance-authority) | Component variants | `cva("base", { variants: { size: { sm: "...", lg: "..." } } })` |
| `cn()` Pattern | Class merging | `clsx(...)` + `tailwind-merge` for conflict resolution |
| Compound Components | Composable API | `<Dialog><DialogTrigger /><DialogContent /></Dialog>` |
| Slot Pattern | Render delegation | `<Button asChild><a>Click</a></Button>` |
| Drawer (Vaul) | Bottom sheet | Cart slide-out panel |
| Command (cmdk) | Search palette | Keyboard-navigable command list |
| Sonner | Toast notifications | `toast.success('Saved!')` |

**Practice:** Install shadcn/ui, add 5 components, customize their variants.

---

### Framer Motion (Animations)

| Concept | What It Is | Where In Code |
|---|---|---|
| `motion.div` | Animated element | `<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>` |
| `AnimatePresence` | Exit animations | Wrap conditional elements to animate out |
| `initial` / `animate` / `exit` | Animation states | Page transitions, modal appear/disappear |
| Spring Physics | Natural motion | `{ type: "spring", damping: 28, stiffness: 280 }` |
| Transition Duration | Speed control | `transition={{ duration: 0.25 }}` |
| Scale | Size animation | `initial={{ scale: 0.96 }} animate={{ scale: 1 }}` |
| Translate | Position animation | `initial={{ x: 100 }} animate={{ x: 0 }}` |

**Practice:** Animate a modal: fade in background, scale up content, fade out on close.

---

### Build Tools & DevOps

| Concept | What It Is | Where In Code |
|---|---|---|
| Vite | Dev server + bundler | `vite dev`, `vite build` |
| Vite Plugins | Build extensions | `@vitejs/plugin-react`, `@tailwindcss/vite` |
| Path Aliases | Shorter imports | `@` → `./src` |
| Dev Server Proxy | API forwarding | `/api` → `http://localhost:4001` |
| Environment Variables | Config per env | `import.meta.env.VITE_API_URL` |
| `.gitignore` | Exclude files | `node_modules/`, `dist/`, `.env` |
| Git History Rewrite | Remove secrets | `git filter-branch --tree-filter 'sed ...'` |
| Cloudflare Pages | Static hosting | `wrangler pages deploy dist` |
| Concurrently | Parallel scripts | `concurrently "wrangler dev" "vite"` |

**Practice:** Set up a Vite project with Tailwind, path aliases, and a proxy to a mock API.

---

## Concept Count by Category

```
JavaScript/TypeScript Fundamentals  ........  18 concepts
React                               ........  14 concepts
Tailwind CSS                        ........  10 concepts
REST API Design                     ........   8 concepts
SQL (D1/SQLite)                     ........  18 concepts
Authentication & Security          ........  10 concepts
Cloudflare Workers                  ........  11 concepts
Third-Party API Integration         ........   8 concepts
SOAP/XML                            ........   8 concepts
Stripe Payments                     ........   6 concepts
Recharts                            ........   9 concepts
shadcn/ui                           ........   8 concepts
Framer Motion                       ........   7 concepts
Build Tools & DevOps                ........   9 concepts
                                  ─────────────
                            TOTAL: ~144 concepts
```

---

## Projects to Build (In Order)

| # | Project | Skills Practiced |
|---|---|---|
| 1 | **Todo App** | React state, forms, list rendering, localStorage |
| 2 | **Weather Dashboard** | REST API calls, async/await, Recharts, Tailwind |
| 3 | **Blog with Auth** | SQL, CRUD, password hashing, sessions, role-based access |
| 4 | **Chat App (Real-time)** | WebSockets or polling, state management, component composition |
| 5 | **E-Commerce MVP** | Everything in this project — products, cart, checkout, admin |
| 6 | **MU-COMMERCE** | The full production platform |

---

## Resources

| Topic | Where to Learn |
|---|---|
| JavaScript | [javascript.info](https://javascript.info) |
| TypeScript | [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) |
| React | [react.dev](https://react.dev) |
| Tailwind CSS | [tailwindcss.com/docs](https://tailwindcss.com/docs) |
| SQL | [sqlbolt.com](https://sqlbolt.com) |
| Cloudflare Workers | [developers.cloudflare.com/workers](https://developers.cloudflare.com/workers/) |
| Cloudflare D1 | [developers.cloudflare.com/d1](https://developers.cloudflare.com/d1/) |
| REST APIs | [restfulapi.net](https://restfulapi.net) |
| Stripe | [stripe.com/docs](https://stripe.com/docs) |
| shadcn/ui | [ui.shadcn.com](https://ui.shadcn.com) |
| Framer Motion | [motion.dev/docs](https://motion.dev/docs) |
| Recharts | [recharts.org/en-US](https://recharts.org/en-US) |

---

*Built by MULAB — Muaddh Al-Sway*
