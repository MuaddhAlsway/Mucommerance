import { useState, useEffect, useCallback, Fragment } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4001';
const authHeaders = (): Record<string, string> => {
  const token = localStorage.getItem('mui-commerce-auth-token');
  return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

import {
  Package, Users, TrendingUp, DollarSign, ShoppingCart,
  Plus, Edit2, Trash2, Eye, Search,
  Calendar, Clock, Truck, Star,
  LogOut, ArrowUpRight, ArrowDownRight, X, ChevronDown, AlertTriangle, BarChart3, UserCheck,
  Tag, RotateCcw, RefreshCw, FileText, Settings, Bell, AlertCircle, Check, ChevronRight, Hash, MessageSquare
} from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
  onNavigation: (page: string) => void;
}

type Tab = 'overview' | 'products' | 'orders' | 'customers' | 'analytics' | 'reviews' | 'product-reviews' | 'returns' | 'coupons' | 'inventory' | 'audit-logs' | 'settings';

const TABS: [Tab, string, any][] = [
  ['overview', 'Overview', BarChart3],
  ['products', 'Products', Package],
  ['orders', 'Orders', ShoppingCart],
  ['reviews', 'Reviews', Star],
  ['product-reviews', 'Product Reviews', MessageSquare],
  ['returns', 'Returns', RotateCcw],
  ['coupons', 'Coupons', Tag],
  ['inventory', 'Inventory', Hash],
  ['customers', 'Customers', Users],
  ['audit-logs', 'Audit Log', FileText],
  ['analytics', 'Analytics', TrendingUp],
  ['settings', 'Settings', Settings],
];

export default function AdminDashboard({ onLogout, onNavigation }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);

  const refresh = useCallback(() => setRefreshTick(t => t + 1), []);

  useEffect(() => {
    const token = localStorage.getItem('mui-commerce-auth-token');
    if (!token) { onLogout(); return; }
    setLoading(true);
    fetch(`${API_BASE}/api/admin/dashboard`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => { setDashboard(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [refreshTick, onLogout]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-white/50 text-sm tracking-widest uppercase">Loading</p>
        </div>
      </div>
    );
  }

  const m = dashboard?.metrics || {};

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <header className="border-b border-white/10 sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-black font-bold text-xs">MU</span>
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-wide">MU COMMERCE</h1>
              <p className="text-[10px] text-white/40 tracking-widest uppercase">Admin Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigation('home')} className="text-xs text-white/50 hover:text-white transition px-3 py-1.5 border border-white/10 rounded">
              View Store
            </button>
            <button onClick={onLogout} className="p-2 hover:bg-white/10 rounded transition">
              <LogOut className="w-4 h-4 text-white/60" />
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 overflow-x-auto">
          <div className="flex gap-0 min-w-max">
            {TABS.map(([key, label, Icon]) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`px-3 py-3 text-[11px] font-medium tracking-wide transition border-b-2 flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === key ? 'border-white text-white' : 'border-transparent text-white/40 hover:text-white/70'
                }`}>
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto px-6 py-8">
        {activeTab === 'overview' && <OverviewTab metrics={m} dashboard={dashboard} />}
        {activeTab === 'products' && <ProductsTab refresh={refresh} />}
        {activeTab === 'orders' && <OrdersTab dashboard={dashboard} refresh={refresh} />}
        {activeTab === 'reviews' && <ReviewsTab />}
        {activeTab === 'product-reviews' && <ProductReviewsTab />}
        {activeTab === 'returns' && <ReturnsTab />}
        {activeTab === 'coupons' && <CouponsTab />}
        {activeTab === 'inventory' && <InventoryTab />}
        {activeTab === 'customers' && <CustomersTab />}
        {activeTab === 'audit-logs' && <AuditLogsTab />}
        {activeTab === 'analytics' && <AnalyticsTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </main>
    </div>
  );
}

function MetricCard({ icon, label, value, sub, accent }: { icon: React.ReactNode; label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-lg p-5 hover:border-white/20 transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-white/40 uppercase tracking-widest">{label}</p>
          <p className={`text-2xl font-bold mt-2 ${accent || ''}`}>{value}</p>
          {sub && <p className="text-[11px] text-white/30 mt-1">{sub}</p>}
        </div>
        <div className="p-2 bg-white/5 rounded text-white/40">{icon}</div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    delivered: 'bg-green-500/10 text-green-400 border-green-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
    paid: 'bg-green-500/10 text-green-400 border-green-500/20',
    approved: 'bg-green-500/10 text-green-400 border-green-500/20',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
    completed: 'bg-green-500/10 text-green-400 border-green-500/20',
    refunded: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  };
  return (
    <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-medium border ${styles[status] || 'bg-white/5 text-white/50 border-white/10'}`}>
      {status}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  OVERVIEW TAB (Enhanced)
// ═══════════════════════════════════════════════════════════════════
function OverviewTab({ metrics, dashboard }: { metrics: any; dashboard: any }) {
  const statusData = Object.entries(dashboard?.orderStatus || {}).map(([name, value]) => ({ name, value }));
  const revenueByStatus = dashboard?.revenue?.byStatus || [];
  const shippingMetrics = dashboard?.shipping || {};
  const pieColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const netRevenue = (metrics.totalRevenue || 0) - (shippingMetrics.avgShippingCost || 0) * (shippingMetrics.totalShipments || 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={<DollarSign className="w-5 h-5" />} label="Gross Revenue" value={`$${(metrics.totalRevenue || 0).toLocaleString()}`} sub={`${metrics.pendingOrders || 0} pending`} />
        <MetricCard icon={<DollarSign className="w-5 h-5" />} label="Net Revenue" value={`$${netRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} sub="After shipping costs" accent="text-green-400" />
        <MetricCard icon={<ShoppingCart className="w-5 h-5" />} label="Orders" value={String(metrics.totalOrders || 0)} sub={`${metrics.shippedOrders || 0} shipped`} />
        <MetricCard icon={<Users className="w-5 h-5" />} label="Customers" value={String(metrics.totalCustomers || 0)} sub={`AOV $${(metrics.avgOrderValue || 0).toFixed(0)}`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={<Truck className="w-5 h-5" />} label="Shipments" value={String(shippingMetrics.totalShipments || 0)} sub={`${shippingMetrics.inTransit || 0} in transit`} />
        <MetricCard icon={<Truck className="w-5 h-5" />} label="Delivered" value={String(shippingMetrics.delivered || 0)} sub={`On-time: ${shippingMetrics.onTimeRate || 0}%`} />
        <MetricCard icon={<Package className="w-5 h-5" />} label="Products" value={String(metrics.totalProducts || 0)} />
        <MetricCard icon={<TrendingUp className="w-5 h-5" />} label="Avg Delivery" value={`${shippingMetrics.avgDeliveryDays || 0}d`} sub={`$${shippingMetrics.avgShippingCost || 0} avg cost`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">Revenue by Status</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueByStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="status" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="revenue" fill="#fff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">Order Status</h3>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {statusData.map((_: any, i: number) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[260px] flex items-center justify-center text-white/30 text-sm">No orders yet</div>
          )}
          <div className="flex flex-wrap gap-3 mt-3">
            {statusData.map((s: any, i: number) => (
              <div key={s.name} className="flex items-center gap-1.5 text-[11px] text-white/50">
                <span className="w-2 h-2 rounded-full" style={{ background: pieColors[i % pieColors.length] }} />
                {s.name}: {s.value}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest pb-3 font-medium">Order</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest pb-3 font-medium">Customer</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest pb-3 font-medium">Amount</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest pb-3 font-medium">Status</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {(dashboard?.recentOrders || []).slice(0, 5).map((order: any) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="py-3 text-xs font-mono text-white/70">{order.orderNumber}</td>
                    <td className="py-3 text-xs text-white/50">{order.userEmail || 'Guest'}</td>
                    <td className="py-3 text-xs font-medium">${order.total}</td>
                    <td className="py-3"><StatusBadge status={order.status} /></td>
                    <td className="py-3 text-xs text-white/40">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
                {(!dashboard?.recentOrders || dashboard.recentOrders.length === 0) && (
                  <tr><td colSpan={5} className="py-8 text-center text-white/30 text-sm">No orders yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">Carrier Breakdown</h3>
          {shippingMetrics.topCarriers && shippingMetrics.topCarriers.length > 0 ? (
            <div className="space-y-3">
              {shippingMetrics.topCarriers.map((c: any, i: number) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs text-white/60">{c.carrier || 'Unknown'}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-white/30 rounded-full" style={{ width: `${Math.min(100, (c.count / Math.max(...shippingMetrics.topCarriers.map((x: any) => x.count), 1)) * 100)}%` }} />
                    </div>
                    <span className="text-[11px] text-white/40 min-w-[24px] text-right">{c.count}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-[120px] flex items-center justify-center text-white/30 text-sm">No shipments yet</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  PRODUCTS TAB
// ═══════════════════════════════════════════════════════════════════
function ProductsTab({ refresh }: { refresh: () => void }) {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id: number) => {
    setDeleting(true);
    try {
      const res = await fetch(`${API_BASE}/api/products/${id}`, { method: 'DELETE', headers: authHeaders() });
      if (res.ok) { fetchProducts(); refresh(); }
    } catch (e) { console.error(e); }
    setDeleting(false);
    setDeleteConfirm(null);
  };

  const filtered = products.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30" />
        </div>
        <button onClick={() => { setEditProduct(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-white text-black px-4 py-2.5 rounded-lg text-xs font-medium hover:bg-white/90 transition">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Product</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Category</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Gender</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Price</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Rating</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Status</th>
              <th className="text-right text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(product => (
              <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.02] transition">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover bg-white/5" />
                    <div>
                      <p className="text-sm font-medium text-white/90">{product.name}</p>
                      <p className="text-[11px] text-white/30 truncate max-w-[200px]">{product.material}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-xs text-white/50">{product.category}</td>
                <td className="px-5 py-3 text-xs text-white/50">{product.gender}</td>
                <td className="px-5 py-3 text-xs font-medium text-white/80">${product.price}</td>
                <td className="px-5 py-3 text-xs text-white/50 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {product.rating}
                </td>
                <td className="px-5 py-3">
                  <div className="flex gap-1">
                    {product.isNew && <span className="px-1.5 py-0.5 bg-green-500/10 text-green-400 text-[9px] rounded font-medium">NEW</span>}
                    {product.isBestseller && <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 text-[9px] rounded font-medium">BEST</span>}
                    {product.isTrending && <span className="px-1.5 py-0.5 bg-blue-500/10 text-blue-400 text-[9px] rounded font-medium">TREND</span>}
                  </div>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => { setEditProduct(product); setShowForm(true); }}
                      className="p-1.5 hover:bg-white/10 rounded transition" title="Edit">
                      <Edit2 className="w-3.5 h-3.5 text-white/50 hover:text-white" />
                    </button>
                    <button onClick={() => setDeleteConfirm(product)}
                      className="p-1.5 hover:bg-red-500/10 rounded transition" title="Delete">
                      <Trash2 className="w-3.5 h-3.5 text-white/50 hover:text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="py-12 text-center text-white/30 text-sm">No products found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <ProductForm
          product={editProduct}
          onClose={() => { setShowForm(false); setEditProduct(null); }}
          onSaved={() => { fetchProducts(); refresh(); setShowForm(false); setEditProduct(null); }}
        />
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-sm w-full p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-500/10 rounded">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-sm font-semibold">Delete Product</h3>
            </div>
            <p className="text-sm text-white/50 mb-6">
              Are you sure you want to delete <span className="text-white/80 font-medium">{deleteConfirm.name}</span>? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteConfirm.id)} disabled={deleting}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition disabled:opacity-50">
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductForm({ product, onClose, onSaved }: { product: any; onClose: () => void; onSaved: () => void }) {
  const parseJsonArray = (val: any): string[] => {
    if (Array.isArray(val)) return val;
    if (typeof val === 'string') { try { return JSON.parse(val); } catch { return []; } }
    return [];
  };
  const defaultImages = product?.images?.length
    ? product.images
    : [product?.image || '', product?.image || '', product?.image || '', product?.image || ''];
  const [form, setForm] = useState({
    name: product?.name || '',
    price: product?.price || '',
    originalPrice: product?.originalPrice || '',
    image: product?.image || '',
    images: defaultImages.slice(0, 4).concat(['', '', '', '']).slice(0, 4),
    category: product?.category || '',
    gender: product?.gender || 'Unisex',
    description: product?.description || '',
    material: product?.material || '',
    rating: product?.rating || 0,
    reviews: product?.reviews || 0,
    isNew: product?.isNew || false,
    isBestseller: product?.isBestseller || false,
    isTrending: product?.isTrending || false,
    colors: parseJsonArray(product?.colors),
    sizes: parseJsonArray(product?.sizes),
  });
  const [colorInput, setColorInput] = useState('');
  const [sizeInput, setSizeInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const filteredImages = form.images.filter((img: string) => img.trim());
      const body: any = { ...form };
      body.images = filteredImages.length ? filteredImages : [form.image, form.image, form.image, form.image];
      const res = await fetch(
        product ? `${API_BASE}/api/products/${product.id}` : `${API_BASE}/api/products`,
        { method: product ? 'PUT' : 'POST', headers: authHeaders(), body: JSON.stringify(body) }
      );
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Failed to save');
        setSaving(false);
        return;
      }
      onSaved();
    } catch (e) {
      setError('Network error');
      setSaving(false);
    }
  };

  const input = 'w-full px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30';
  const label = 'text-[10px] text-white/40 uppercase tracking-widest mb-1.5 block';

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#1a1a1a] border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold">{product ? 'Edit Product' : 'New Product'}</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded"><X className="w-4 h-4 text-white/50" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded px-3 py-2">{error}</p>}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={label}>Product Name *</label>
              <input className={input} placeholder="Structured Linen Blazer" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className={label}>Price *</label>
              <input className={input} type="number" step="0.01" placeholder="485" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
            </div>
            <div>
              <label className={label}>Original Price (optional)</label>
              <input className={input} type="number" step="0.01" placeholder="595" value={form.originalPrice} onChange={e => setForm({ ...form, originalPrice: e.target.value })} />
            </div>
            <div>
              <label className={label}>Category *</label>
              <input className={input} placeholder="Blazers" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
            </div>
            <div>
              <label className={label}>Gender *</label>
              <select className={input + ' bg-[#1a1a1a]'} value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>
            <div>
              <label className={label}>Rating</label>
              <input className={input} type="number" step="0.1" min="0" max="5" placeholder="4.8" value={form.rating} onChange={e => setForm({ ...form, rating: parseFloat(e.target.value) || 0 })} />
            </div>
            <div>
              <label className={label}>Review Count</label>
              <input className={input} type="number" min="0" placeholder="127" value={form.reviews} onChange={e => setForm({ ...form, reviews: parseInt(e.target.value) || 0 })} />
            </div>
            <div className="col-span-2">
              <label className={label}>Image URL *</label>
              <input className={input} type="url" placeholder="https://images.unsplash.com/..." value={form.image} onChange={e => {
                const val = e.target.value;
                setForm(f => {
                  const images = [...f.images];
                  if (images[0] === f.image || images[0] === '') images[0] = val;
                  return { ...f, image: val, images };
                });
              }} required />
              {form.image && <img src={form.image} alt="Preview" className="mt-2 w-16 h-20 object-cover rounded bg-white/5" />}
            </div>
            <div className="col-span-2">
              <label className={label}>Gallery Images (4 slots — shown on product page)</label>
              <div className="grid grid-cols-4 gap-3">
                {form.images.map((img: string, i: number) => (
                  <div key={i}>
                    <div className="aspect-[3/4] bg-white/[0.03] border border-white/10 rounded overflow-hidden mb-1.5">
                      {img ? (
                        <img src={img} alt={`Gallery ${i+1}`} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/15 text-[10px]">Slot {i+1}</div>
                      )}
                    </div>
                    <input
                      className={input + ' text-[10px]'}
                      type="url"
                      placeholder={`Image ${i+1} URL`}
                      value={img}
                      onChange={e => {
                        const val = e.target.value;
                        setForm(f => {
                          const images = [...f.images];
                          images[i] = val;
                          return { ...f, images };
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-white/25 mt-1.5">Paste image URLs. Slot 1 auto-fills from the main Image URL above.</p>
            </div>
            <div className="col-span-2">
              <label className={label}>Material</label>
              <input className={input} placeholder="100% European Linen" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className={label}>Description</label>
              <textarea className={input + ' h-20 resize-none'} placeholder="A modern take on the classic blazer..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={label}>Colors</label>
              <div className="flex gap-2">
                <input className={input + ' flex-1'} placeholder="#111111" value={colorInput} onChange={e => setColorInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && colorInput.trim()) { e.preventDefault(); setForm({ ...form, colors: [...form.colors, colorInput.trim()] }); setColorInput(''); } }} />
                <button type="button" onClick={() => { if (colorInput.trim()) { setForm({ ...form, colors: [...form.colors, colorInput.trim()] }); setColorInput(''); } }}
                  className="px-3 bg-white/5 border border-white/10 rounded-lg text-xs hover:bg-white/10">Add</button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.colors.map((c: string, i: number) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-2 py-1 bg-white/5 border border-white/10 rounded text-[11px] text-white/60">
                    <span className="w-3 h-3 rounded-full border border-white/20" style={{ background: c }} />
                    {c}
                    <button type="button" onClick={() => setForm({ ...form, colors: form.colors.filter((_: string, j: number) => j !== i) })} className="text-white/30 hover:text-white/60">×</button>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label className={label}>Sizes</label>
              <div className="flex gap-2">
                <input className={input + ' flex-1'} placeholder="S" value={sizeInput} onChange={e => setSizeInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && sizeInput.trim()) { e.preventDefault(); setForm({ ...form, sizes: [...form.sizes, sizeInput.trim()] }); setSizeInput(''); } }} />
                <button type="button" onClick={() => { if (sizeInput.trim()) { setForm({ ...form, sizes: [...form.sizes, sizeInput.trim()] }); setSizeInput(''); } }}
                  className="px-3 bg-white/5 border border-white/10 rounded-lg text-xs hover:bg-white/10">Add</button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.sizes.map((s: string, i: number) => (
                  <span key={i} className="inline-flex items-center gap-1 px-2 py-1 bg-white/5 border border-white/10 rounded text-[11px] text-white/60">
                    {s}
                    <button type="button" onClick={() => setForm({ ...form, sizes: form.sizes.filter((_: string, j: number) => j !== i) })} className="text-white/30 hover:text-white/60">×</button>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
              <input type="checkbox" checked={form.isNew} onChange={e => setForm({ ...form, isNew: e.target.checked })} className="accent-white" /> New
            </label>
            <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
              <input type="checkbox" checked={form.isBestseller} onChange={e => setForm({ ...form, isBestseller: e.target.checked })} className="accent-white" /> Bestseller
            </label>
            <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
              <input type="checkbox" checked={form.isTrending} onChange={e => setForm({ ...form, isTrending: e.target.checked })} className="accent-white" /> Trending
            </label>
          </div>
          <div className="flex gap-3 pt-2 border-t border-white/10">
            <button type="button" onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="flex-1 px-4 py-2.5 bg-white text-black rounded-lg text-xs font-medium hover:bg-white/90 transition disabled:opacity-50">
              {saving ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  ORDERS TAB
// ═══════════════════════════════════════════════════════════════════
function OrdersTab({ dashboard, refresh }: { dashboard: any; refresh: () => void }) {
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);
  const [trackingData, setTrackingData] = useState<any>(null);
  const [loadingTracking, setLoadingTracking] = useState(false);
  const [shipModal, setShipModal] = useState<any>(null);
  const [shippingRates, setShippingRates] = useState<any[]>([]);
  const [loadingRates, setLoadingRates] = useState(false);
  const [selectedRate, setSelectedRate] = useState<any>(null);
  const [shippingAddress, setShippingAddress] = useState({ name: 'Customer', street1: '456 Customer Ave', city: 'New York', state: 'NY', zip: '10001', country: 'US' });
  const [filter, setFilter] = useState<'all' | 'needs-shipment' | 'shipped' | 'delivered'>('needs-shipment');

  const updateStatus = async (orderId: number, status: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`${API_BASE}/api/admin/orders/${orderId}/update-status`, {
        method: 'POST', headers: authHeaders(), body: JSON.stringify({ status })
      });
      if (res.ok) refresh();
    } catch (e) { console.error(e); }
    setUpdatingId(null);
  };

  const trackShipment = async (trackingNumber: string, carrier: string) => {
    setLoadingTracking(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/shipping/track`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({ trackingNumber, carrier })
      });
      const data = await res.json();
      setTrackingData(data);
    } catch (e) { console.error(e); }
    setLoadingTracking(false);
  };

  const openShipModal = async (order: any) => {
    setShipModal(order);
    setSelectedRate(null);
    setShippingRates([]);
    setLoadingRates(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/shipping/rates`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({
          toZip: shippingAddress.zip,
          toCity: shippingAddress.city,
          toState: shippingAddress.state,
          toCountry: shippingAddress.country,
          street1: shippingAddress.street1,
          weight: 32,
          items: Array.isArray(order.items) ? order.items : [],
        })
      });
      const data = await res.json();
      setShippingRates(data.rates || []);
    } catch (e) { console.error(e); }
    setLoadingRates(false);
  };

  const shipOrder = async () => {
    if (!shipModal || !selectedRate) return;
    setUpdatingId(shipModal.id);
    try {
      const res = await fetch(`${API_BASE}/api/admin/orders/ship`, {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({
          orderId: shipModal.id,
          carrier: selectedRate.provider || selectedRate.carrier,
          service: selectedRate.service,
          rateId: selectedRate.shippoRateId || selectedRate.id,
        })
      });
      const data = await res.json();
      if (data.success) { setShipModal(null); refresh(); }
    } catch (e) { console.error(e); }
    setUpdatingId(null);
  };

  const orders = dashboard?.recentOrders || [];
  const needsShipment = orders.filter((o: any) => !o.shipment && o.status !== 'cancelled' && o.status !== 'delivered');
  const shipped = orders.filter((o: any) => o.shipment && o.status !== 'delivered');
  const delivered = orders.filter((o: any) => o.status === 'delivered');
  const filteredOrders = filter === 'needs-shipment' ? needsShipment : filter === 'shipped' ? shipped : filter === 'delivered' ? delivered : orders;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button onClick={() => setFilter('needs-shipment')}
          className={`p-3 rounded-lg border text-left transition ${filter === 'needs-shipment' ? 'bg-amber-500/10 border-amber-500/30' : 'bg-white/[0.03] border-white/10 hover:border-white/20'}`}>
          <p className="text-[10px] text-white/40 uppercase tracking-widest">Needs Shipment</p>
          <p className="text-xl font-bold mt-1">{needsShipment.length}</p>
        </button>
        <button onClick={() => setFilter('shipped')}
          className={`p-3 rounded-lg border text-left transition ${filter === 'shipped' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-white/[0.03] border-white/10 hover:border-white/20'}`}>
          <p className="text-[10px] text-white/40 uppercase tracking-widest">In Transit</p>
          <p className="text-xl font-bold mt-1">{shipped.length}</p>
        </button>
        <button onClick={() => setFilter('delivered')}
          className={`p-3 rounded-lg border text-left transition ${filter === 'delivered' ? 'bg-green-500/10 border-green-500/30' : 'bg-white/[0.03] border-white/10 hover:border-white/20'}`}>
          <p className="text-[10px] text-white/40 uppercase tracking-widest">Delivered</p>
          <p className="text-xl font-bold mt-1">{delivered.length}</p>
        </button>
        <button onClick={() => setFilter('all')}
          className={`p-3 rounded-lg border text-left transition ${filter === 'all' ? 'bg-white/10 border-white/30' : 'bg-white/[0.03] border-white/10 hover:border-white/20'}`}>
          <p className="text-[10px] text-white/40 uppercase tracking-widest">All Orders</p>
          <p className="text-xl font-bold mt-1">{orders.length}</p>
        </button>
      </div>

      {filter === 'needs-shipment' && needsShipment.length > 0 && (
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <p className="text-xs font-medium text-amber-300">{needsShipment.length} order{needsShipment.length !== 1 ? 's' : ''} waiting to be shipped</p>
          </div>
          <p className="text-[11px] text-white/40">Click "Ship" on any order below to create a shipping label via Shippo and generate a tracking number.</p>
        </div>
      )}

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-medium">{filter === 'all' ? 'All Orders' : filter === 'needs-shipment' ? 'Needs Shipment' : filter === 'shipped' ? 'In Transit' : 'Delivered'}</h3>
          <p className="text-[11px] text-white/30 mt-0.5">{filteredOrders.length} orders</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Order</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Customer</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Items</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Total</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Carrier</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Tracking</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">ETA</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Status</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order: any) => {
                const shipment = order.shipment;
                const isExpanded = expandedOrder === order.id;
                return (
                  <Fragment key={order.id}>
                    <tr className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-5 py-3 text-xs font-mono text-white/70">{order.orderNumber}</td>
                      <td className="px-5 py-3 text-xs text-white/50">{order.userEmail || 'Guest'}</td>
                      <td className="px-5 py-3 text-xs text-white/50">{Array.isArray(order.items) ? order.items.length : typeof order.items === 'string' ? JSON.parse(order.items).length : 0}</td>
                      <td className="px-5 py-3 text-xs font-medium text-white/80">${order.total}</td>
                      <td className="px-5 py-3 text-[11px] text-white/40">{shipment ? `${shipment.carrier} ${shipment.service}` : <span className="text-white/20">-</span>}</td>
                      <td className="px-5 py-3">
                        {shipment?.trackingNumber ? (
                          <button onClick={() => { setExpandedOrder(isExpanded ? null : order.id); if (!trackingData || trackingData.trackingNumber !== shipment.trackingNumber) trackShipment(shipment.trackingNumber, shipment.carrier); }}
                            className="text-[11px] font-mono text-blue-400 hover:text-blue-300 hover:underline transition">
                            {shipment.trackingNumber}
                          </button>
                        ) : <span className="text-[11px] text-white/20">-</span>}
                      </td>
                      <td className="px-5 py-3 text-[11px] text-white/40">
                        {shipment?.estimatedDelivery ? (
                          <span>{new Date(shipment.estimatedDelivery).toLocaleDateString()}
                            {shipment.actualDelivery && <span className="block text-green-400/70 text-[10px]">Delivered</span>}
                          </span>
                        ) : <span className="text-white/20">-</span>}
                      </td>
                      <td className="px-5 py-3">
                        <select value={order.status} disabled={updatingId === order.id}
                          onChange={e => updateStatus(order.id, e.target.value)}
                          className="px-2 py-1 bg-white/[0.03] border border-white/10 rounded text-[11px] text-white/70 focus:outline-none focus:border-white/30 disabled:opacity-50">
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1">
                          {!shipment && order.status !== 'cancelled' && order.status !== 'delivered' && (
                            <button onClick={() => openShipModal(order)}
                              className="px-3 py-1.5 bg-white text-black hover:bg-white/90 rounded text-[10px] font-medium transition">
                              Ship Order
                            </button>
                          )}
                          {shipment?.trackingNumber && (
                            <button onClick={() => { setExpandedOrder(isExpanded ? null : order.id); trackShipment(shipment.trackingNumber, shipment.carrier); }}
                              className="p-1.5 hover:bg-white/10 rounded transition" title="Track">
                              <Truck className="w-3.5 h-3.5 text-white/50 hover:text-white" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-white/[0.02]">
                        <td colSpan={9} className="px-5 py-4">
                          {loadingTracking ? (
                            <div className="flex items-center gap-2 text-white/40 text-xs">
                              <div className="w-4 h-4 border border-white/20 border-t-white rounded-full animate-spin" />
                              Tracking shipment...
                            </div>
                          ) : trackingData ? (
                            <div className="space-y-3">
                              <div className="flex items-center gap-4 text-xs">
                                <span className="text-white/40">Carrier: <span className="text-white/70">{trackingData.carrier}</span></span>
                                <span className="text-white/40">Status: <StatusBadge status={trackingData.status} /></span>
                                {trackingData.currentLocation && <span className="text-white/40">Location: <span className="text-white/70">{trackingData.currentLocation}</span></span>}
                              </div>
                              {trackingData.events && trackingData.events.length > 0 && (
                                <div className="border-t border-white/5 pt-3">
                                  <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Tracking History</p>
                                  <div className="space-y-1.5">
                                    {trackingData.events.slice(0, 5).map((evt: any, i: number) => (
                                      <div key={i} className="flex items-start gap-3 text-[11px]">
                                        <span className="text-white/30 font-mono min-w-[120px]">{new Date(evt.timestamp).toLocaleString()}</span>
                                        <StatusBadge status={evt.status} />
                                        {evt.location && <span className="text-white/50">{evt.location}</span>}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <p className="text-xs text-white/30">No tracking data available</p>
                          )}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
              {filteredOrders.length === 0 && (
                <tr><td colSpan={9} className="py-12 text-center text-white/30 text-sm">
                  {filter === 'needs-shipment' ? 'All orders have been shipped!' : 'No orders yet'}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {shipModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-xl w-full p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold">Ship {shipModal.orderNumber}</h3>
                <p className="text-[11px] text-white/40 mt-0.5">Customer: {shipModal.userEmail} - Total: ${shipModal.total}</p>
              </div>
              <button onClick={() => setShipModal(null)} className="p-1 hover:bg-white/10 rounded"><X className="w-4 h-4 text-white/50" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Ship To Address</p>
                <div className="grid grid-cols-2 gap-2">
                  <input value={shippingAddress.name} onChange={e => setShippingAddress({ ...shippingAddress, name: e.target.value })} placeholder="Name" className="col-span-2 px-3 py-2 bg-white/[0.03] border border-white/10 rounded text-xs text-white" />
                  <input value={shippingAddress.street1} onChange={e => setShippingAddress({ ...shippingAddress, street1: e.target.value })} placeholder="Street" className="col-span-2 px-3 py-2 bg-white/[0.03] border border-white/10 rounded text-xs text-white" />
                  <input value={shippingAddress.city} onChange={e => setShippingAddress({ ...shippingAddress, city: e.target.value })} placeholder="City" className="px-3 py-2 bg-white/[0.03] border border-white/10 rounded text-xs text-white" />
                  <input value={shippingAddress.state} onChange={e => setShippingAddress({ ...shippingAddress, state: e.target.value })} placeholder="State" className="px-3 py-2 bg-white/[0.03] border border-white/10 rounded text-xs text-white" />
                  <input value={shippingAddress.zip} onChange={e => setShippingAddress({ ...shippingAddress, zip: e.target.value })} placeholder="ZIP" className="px-3 py-2 bg-white/[0.03] border border-white/10 rounded text-xs text-white" />
                  <input value={shippingAddress.country} onChange={e => setShippingAddress({ ...shippingAddress, country: e.target.value })} placeholder="Country" className="px-3 py-2 bg-white/[0.03] border border-white/10 rounded text-xs text-white" />
                </div>
              </div>
              <div>
                <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Select Carrier & Service</p>
                {loadingRates ? (
                  <div className="flex items-center gap-2 text-white/40 text-xs py-4">
                    <div className="w-4 h-4 border border-white/20 border-t-white rounded-full animate-spin" />
                    Fetching real rates from Shippo...
                  </div>
                ) : shippingRates.length > 0 ? (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {shippingRates.map((rate: any) => (
                      <button key={rate.id} onClick={() => setSelectedRate(rate)}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition ${
                          selectedRate?.id === rate.id ? 'bg-white/10 border-white/30' : 'bg-white/[0.02] border-white/5 hover:border-white/15'
                        }`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-white/80">{rate.provider || rate.carrier} - {rate.service}</span>
                          <span className="text-sm font-medium text-white/90">${rate.amount?.toFixed(2)}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-white/30 py-4">No rates available.</p>
                )}
              </div>
              <div className="flex gap-3 pt-2 border-t border-white/10">
                <button onClick={() => setShipModal(null)} className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">Cancel</button>
                <button onClick={shipOrder} disabled={!selectedRate || updatingId === shipModal.id}
                  className="flex-1 px-4 py-2.5 bg-white text-black rounded-lg text-xs font-medium hover:bg-white/90 transition disabled:opacity-50">
                  {updatingId === shipModal.id ? 'Creating Label...' : 'Create Shipping Label'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  REVIEWS TAB
// ═══════════════════════════════════════════════════════════════════
function ReviewsTab() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE}/api/admin/reviews`, { headers: authHeaders() });
      const d = await r.json();
      setReviews(d.reviews || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchReviews(); }, []);

  const handleDelete = async (id: number) => {
    try {
      await fetch(`${API_BASE}/api/admin/reviews/${id}`, { method: 'DELETE', headers: authHeaders() });
      fetchReviews();
    } catch (e) { console.error(e); }
    setDeleteId(null);
  };

  const avgRating = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0';
  const verifiedCount = reviews.filter(r => r.verified).length;

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
          <MetricCard icon={<Star className="w-5 h-5" />} label="Total Reviews" value={String(reviews.length)} />
          <MetricCard icon={<Star className="w-5 h-5" />} label="Average Rating" value={`${avgRating} / 5`} />
          <MetricCard icon={<Check className="w-5 h-5" />} label="Verified Reviews" value={String(verifiedCount)} />
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-white text-black px-4 py-2.5 rounded-lg text-xs font-medium hover:bg-white/90 transition ml-4 shrink-0">
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-medium">All Reviews</h3>
        </div>
        <div className="divide-y divide-white/5">
          {reviews.map((review) => (
            <div key={review.id} className="px-5 py-4 hover:bg-white/[0.02] transition">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium text-white/60 shrink-0">
                    {review.avatar || review.name?.slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-white/90">{review.name}</span>
                      {review.verified ? <span className="px-1.5 py-0.5 bg-green-500/10 text-green-400 text-[9px] rounded font-medium border border-green-500/20">VERIFIED</span> : null}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/10'}`} />
                        ))}
                      </div>
                      <span className="text-[11px] text-white/30">{review.location}</span>
                      <span className="text-[11px] text-white/20">{review.date}</span>
                    </div>
                    <p className="text-xs text-white/60 mt-2">{review.text}</p>
                    <p className="text-[11px] text-white/30 mt-1">Product: {review.product}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => { setEditing(review); setShowForm(true); }}
                    className="p-1.5 hover:bg-white/10 rounded transition" title="Edit">
                    <Edit2 className="w-3.5 h-3.5 text-white/30 hover:text-white" />
                  </button>
                  <button onClick={() => setDeleteId(review.id)}
                    className="p-1.5 hover:bg-red-500/10 rounded transition" title="Delete">
                    <Trash2 className="w-3.5 h-3.5 text-white/30 hover:text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="py-12 text-center text-white/30 text-sm">No reviews yet. Add your first testimonial!</div>
          )}
        </div>
      </div>

      {showForm && (
        <ReviewForm
          review={editing}
          onClose={() => { setShowForm(false); setEditing(null); }}
          onSaved={() => { fetchReviews(); setShowForm(false); setEditing(null); }}
        />
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-sm w-full p-6">
            <h3 className="text-sm font-semibold mb-2">Delete Review</h3>
            <p className="text-sm text-white/50 mb-6">Are you sure? This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductReviewsTab() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [filterProductId, setFilterProductId] = useState<string>('');
  const [products, setProducts] = useState<any[]>([]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const prods = await fetch(`${API_BASE}/api/products`).then(r => r.json());
      setProducts(prods);
      const allReviews: any[] = [];
      for (const p of prods) {
        const r = await fetch(`${API_BASE}/api/products/${p.id}/reviews`);
        const data = await r.json();
        if (Array.isArray(data)) {
          data.forEach((rev: any) => allReviews.push({ ...rev, productName: p.name, productId: p.id }));
        }
      }
      setReviews(allReviews.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchReviews(); }, []);

  const handleDelete = async (id: number) => {
    try {
      const token = localStorage.getItem('mui-commerce-auth-token');
      await fetch(`${API_BASE}/api/admin/product-reviews/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
      });
      fetchReviews();
    } catch (e) { console.error(e); }
    setDeleteId(null);
  };

  const filtered = filterProductId ? reviews.filter((r: any) => String(r.productId) === filterProductId) : reviews;

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          <MetricCard icon={<MessageSquare className="w-5 h-5" />} label="Total Product Reviews" value={String(reviews.length)} />
          <MetricCard icon={<Star className="w-5 h-5" />} label="Avg Rating" value={reviews.length ? (reviews.reduce((s: number, r: any) => s + r.rating, 0) / reviews.length).toFixed(1) + ' / 5' : '0 / 5'} />
        </div>
        <div className="ml-4 shrink-0">
          <select value={filterProductId} onChange={e => setFilterProductId(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-xs text-white/70 outline-none">
            <option value="">All Products</option>
            {products.map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-medium">Product Reviews ({filtered.length})</h3>
        </div>
        <div className="divide-y divide-white/5">
          {filtered.map((review: any) => (
            <div key={review.id} className="px-5 py-4 hover:bg-white/[0.02] transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white/90">{review.userName}</span>
                    {review.verified ? <span className="px-1.5 py-0.5 bg-green-500/10 text-green-400 text-[9px] rounded font-medium border border-green-500/20">VERIFIED</span> : null}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/10'}`} />
                      ))}
                    </div>
                    <span className="text-[11px] text-white/30">{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-white/60 mt-2">{review.text}</p>
                  <p className="text-[11px] text-white/30 mt-1">Product: <span className="text-white/50">{review.productName}</span> (ID: {review.productId})</p>
                </div>
                <button onClick={() => setDeleteId(review.id)}
                  className="p-1.5 hover:bg-red-500/10 rounded transition shrink-0" title="Delete">
                  <Trash2 className="w-3.5 h-3.5 text-white/30 hover:text-red-400" />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-12 text-center text-white/30 text-sm">No product reviews yet.</div>
          )}
        </div>
      </div>

      {deleteId && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-sm w-full p-6">
            <h3 className="text-sm font-semibold mb-2">Delete Review</h3>
            <p className="text-sm text-white/50 mb-6">Are you sure? This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewForm({ review, onClose, onSaved }: { review: any; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    name: review?.name || '',
    location: review?.location || '',
    rating: review?.rating || 5,
    text: review?.text || '',
    product: review?.product || '',
    verified: review?.verified ?? true,
    avatar: review?.avatar || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await fetch(
        review ? `${API_BASE}/api/admin/reviews/${review.id}` : `${API_BASE}/api/admin/reviews`,
        {
          method: review ? 'PUT' : 'POST',
          headers: authHeaders(),
          body: JSON.stringify(form)
        }
      );
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Failed to save'); setSaving(false); return; }
      onSaved();
    } catch (e) { setError('Network error'); setSaving(false); }
  };

  const input = 'w-full px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30';
  const label = 'text-[10px] text-white/40 uppercase tracking-widest mb-1.5 block';

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#1a1a1a] border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold">{review ? 'Edit Review' : 'Add Review'}</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded"><X className="w-4 h-4 text-white/50" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded px-3 py-2">{error}</p>}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Reviewer Name *</label>
              <input className={input} placeholder="Isabelle M." value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className={label}>Location</label>
              <input className={input} placeholder="Paris, France" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
            </div>
          </div>

          <div>
            <label className={label}>Review Text *</label>
            <textarea className={input + ' h-24 resize-none'} placeholder="This product exceeded my expectations..." value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} required />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Product *</label>
              <input className={input} placeholder="Structured Linen Blazer" value={form.product} onChange={e => setForm({ ...form, product: e.target.value })} required />
            </div>
            <div>
              <label className={label}>Avatar Initials</label>
              <input className={input} placeholder="IM" maxLength={2} value={form.avatar} onChange={e => setForm({ ...form, avatar: e.target.value.toUpperCase() })} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Rating</label>
              <div className="flex items-center gap-1 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button key={i} type="button" onClick={() => setForm({ ...form, rating: i + 1 })}
                    className="p-0.5">
                    <Star className={`w-6 h-6 transition ${i < form.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/15 hover:text-white/30'}`} />
                  </button>
                ))}
                <span className="text-xs text-white/40 ml-2">{form.rating}/5</span>
              </div>
            </div>
            <div>
              <label className={label}>Verified Purchase</label>
              <button type="button" onClick={() => setForm({ ...form, verified: !form.verified })}
                className={`mt-1 px-3 py-2 rounded-lg text-xs font-medium border transition ${
                  form.verified ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-white/5 text-white/30 border-white/10'
                }`}>
                {form.verified ? 'Verified' : 'Unverified'}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-2 border-t border-white/10">
            <button type="button" onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="flex-1 px-4 py-2.5 bg-white text-black rounded-lg text-xs font-medium hover:bg-white/90 transition disabled:opacity-50">
              {saving ? 'Saving...' : review ? 'Update Review' : 'Add Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  RETURNS & REFUNDS TAB
// ═══════════════════════════════════════════════════════════════════
function ReturnsTab() {
  const [returns, setReturns] = useState<any[]>([]);
  const [refunds, setRefunds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [subTab, setSubTab] = useState<'returns' | 'refunds'>('returns');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [r1, r2] = await Promise.all([
        fetch(`${API_BASE}/api/admin/returns`, { headers: authHeaders() }),
        fetch(`${API_BASE}/api/admin/refunds`, { headers: authHeaders() }),
      ]);
      const d1 = await r1.json();
      const d2 = await r2.json();
      setReturns(d1.returns || []);
      setRefunds(d2.refunds || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const updateReturnStatus = async (id: number, status: string) => {
    await fetch(`${API_BASE}/api/admin/returns/${id}/status`, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ status }) });
    fetchData();
  };

  const updateRefundStatus = async (id: number, status: string) => {
    await fetch(`${API_BASE}/api/admin/refunds/${id}/status`, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ status }) });
    fetchData();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      <div className="flex gap-1 border-b border-white/10">
        <button onClick={() => setSubTab('returns')}
          className={`px-4 py-2.5 text-xs font-medium border-b-2 transition ${subTab === 'returns' ? 'border-white text-white' : 'border-transparent text-white/40 hover:text-white/70'}`}>
          Returns ({returns.length})
        </button>
        <button onClick={() => setSubTab('refunds')}
          className={`px-4 py-2.5 text-xs font-medium border-b-2 transition ${subTab === 'refunds' ? 'border-white text-white' : 'border-transparent text-white/40 hover:text-white/70'}`}>
          Refunds ({refunds.length})
        </button>
      </div>

      {subTab === 'returns' && (
        <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">ID</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Order</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Customer</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Reason</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Status</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Date</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {returns.map((ret: any) => (
                  <tr key={ret.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-5 py-3 text-xs font-mono text-white/50">#{ret.id}</td>
                    <td className="px-5 py-3 text-xs text-white/70">{ret.orderNumber}</td>
                    <td className="px-5 py-3 text-xs text-white/50">{ret.userName || ret.userEmail}</td>
                    <td className="px-5 py-3 text-xs text-white/50 max-w-[200px] truncate">{ret.reason}</td>
                    <td className="px-5 py-3"><StatusBadge status={ret.status} /></td>
                    <td className="px-5 py-3 text-xs text-white/40">{new Date(ret.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3">
                      {ret.status === 'pending' && (
                        <div className="flex gap-1">
                          <button onClick={() => updateReturnStatus(ret.id, 'approved')} className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-[10px] font-medium border border-green-500/20 hover:bg-green-500/20 transition">Approve</button>
                          <button onClick={() => updateReturnStatus(ret.id, 'rejected')} className="px-2 py-1 bg-red-500/10 text-red-400 rounded text-[10px] font-medium border border-red-500/20 hover:bg-red-500/20 transition">Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {returns.length === 0 && (
                  <tr><td colSpan={7} className="py-12 text-center text-white/30 text-sm">No returns requested</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'refunds' && (
        <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">ID</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Order</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Amount</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Status</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Date</th>
                  <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {refunds.map((rf: any) => (
                  <tr key={rf.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-5 py-3 text-xs font-mono text-white/50">#{rf.id}</td>
                    <td className="px-5 py-3 text-xs text-white/70">{rf.orderNumber}</td>
                    <td className="px-5 py-3 text-xs font-medium text-white/80">${rf.amount}</td>
                    <td className="px-5 py-3"><StatusBadge status={rf.status} /></td>
                    <td className="px-5 py-3 text-xs text-white/40">{new Date(rf.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-3">
                      {rf.status === 'pending' && (
                        <div className="flex gap-1">
                          <button onClick={() => updateRefundStatus(rf.id, 'approved')} className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-[10px] font-medium border border-green-500/20 hover:bg-green-500/20 transition">Approve</button>
                          <button onClick={() => updateRefundStatus(rf.id, 'rejected')} className="px-2 py-1 bg-red-500/10 text-red-400 rounded text-[10px] font-medium border border-red-500/20 hover:bg-red-500/20 transition">Reject</button>
                        </div>
                      )}
                      {rf.status === 'approved' && (
                        <button onClick={() => updateRefundStatus(rf.id, 'completed')} className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded text-[10px] font-medium border border-blue-500/20 hover:bg-blue-500/20 transition">Mark Complete</button>
                      )}
                    </td>
                  </tr>
                ))}
                {refunds.length === 0 && (
                  <tr><td colSpan={6} className="py-12 text-center text-white/30 text-sm">No refund requests</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  COUPONS TAB
// ═══════════════════════════════════════════════════════════════════
function CouponsTab() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE}/api/admin/coupons`, { headers: authHeaders() });
      const d = await r.json();
      setCoupons(d.coupons || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchCoupons(); }, []);

  const handleDelete = async (id: number) => {
    await fetch(`${API_BASE}/api/admin/coupons/${id}`, { method: 'DELETE', headers: authHeaders() });
    fetchCoupons();
    setDeleteId(null);
  };

  const toggleActive = async (coupon: any) => {
    await fetch(`${API_BASE}/api/admin/coupons/${coupon.id}`, {
      method: 'PUT', headers: authHeaders(),
      body: JSON.stringify({ active: !coupon.active })
    });
    fetchCoupons();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-medium">Coupon Codes</h2>
          <p className="text-[11px] text-white/30 mt-0.5">{coupons.length} coupons total</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-white text-black px-4 py-2.5 rounded-lg text-xs font-medium hover:bg-white/90 transition">
          <Plus className="w-4 h-4" /> Create Coupon
        </button>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Code</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Type</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Value</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Min Order</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Uses</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Expires</th>
              <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Status</th>
              <th className="text-right text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-5 py-3">
                  <span className="text-xs font-mono font-medium text-white/80 bg-white/5 px-2 py-1 rounded">{coupon.code}</span>
                </td>
                <td className="px-5 py-3 text-xs text-white/50 capitalize">{coupon.type}</td>
                <td className="px-5 py-3 text-xs font-medium text-white/80">
                  {coupon.type === 'percentage' ? `${coupon.value}%` : `$${coupon.value}`}
                </td>
                <td className="px-5 py-3 text-xs text-white/50">{coupon.minOrder > 0 ? `$${coupon.minOrder}` : '-'}</td>
                <td className="px-5 py-3 text-xs text-white/50">
                  {coupon.usedCount}/{coupon.maxUses || 'unlimited'}
                </td>
                <td className="px-5 py-3 text-xs text-white/40">
                  {coupon.expiresAt ? new Date(coupon.expiresAt).toLocaleDateString() : 'Never'}
                </td>
                <td className="px-5 py-3">
                  <button onClick={() => toggleActive(coupon)}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium border transition ${
                      coupon.active ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-white/5 text-white/30 border-white/10'
                    }`}>
                    {coupon.active ? 'Active' : 'Disabled'}
                  </button>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => { setEditing(coupon); setShowForm(true); }} className="p-1.5 hover:bg-white/10 rounded transition">
                      <Edit2 className="w-3.5 h-3.5 text-white/50 hover:text-white" />
                    </button>
                    <button onClick={() => setDeleteId(coupon.id)} className="p-1.5 hover:bg-red-500/10 rounded transition">
                      <Trash2 className="w-3.5 h-3.5 text-white/50 hover:text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {coupons.length === 0 && (
              <tr><td colSpan={8} className="py-12 text-center text-white/30 text-sm">No coupons created yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && <CouponForm coupon={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { fetchCoupons(); setShowForm(false); setEditing(null); }} />}

      {deleteId && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-sm w-full p-6">
            <h3 className="text-sm font-semibold mb-2">Delete Coupon</h3>
            <p className="text-sm text-white/50 mb-6">Are you sure? This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CouponForm({ coupon, onClose, onSaved }: { coupon: any; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    code: coupon?.code || '',
    type: coupon?.type || 'percentage',
    value: coupon?.value || '',
    minOrder: coupon?.minOrder || '',
    maxUses: coupon?.maxUses || '',
    expiresAt: coupon?.expiresAt ? coupon.expiresAt.slice(0, 10) : '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await fetch(
        coupon ? `${API_BASE}/api/admin/coupons/${coupon.id}` : `${API_BASE}/api/admin/coupons`,
        {
          method: coupon ? 'PUT' : 'POST',
          headers: authHeaders(),
          body: JSON.stringify({
            ...form,
            value: parseFloat(form.value) || 0,
            minOrder: parseFloat(form.minOrder) || 0,
            maxUses: parseInt(form.maxUses) || 0,
            expiresAt: form.expiresAt || null,
          })
        }
      );
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Failed'); setSaving(false); return; }
      onSaved();
    } catch (e) { setError('Network error'); setSaving(false); }
  };

  const input = 'w-full px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30';
  const label = 'text-[10px] text-white/40 uppercase tracking-widest mb-1.5 block';

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">{coupon ? 'Edit Coupon' : 'Create Coupon'}</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded"><X className="w-4 h-4 text-white/50" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded px-3 py-2">{error}</p>}
          <div>
            <label className={label}>Coupon Code *</label>
            <input className={input} placeholder="SUMMER20" value={form.code} onChange={e => setForm({ ...form, code: e.target.value.toUpperCase() })} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Type</label>
              <select className={input + ' bg-[#1a1a1a]'} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
            </div>
            <div>
              <label className={label}>Value *</label>
              <input className={input} type="number" step="0.01" placeholder={form.type === 'percentage' ? '20' : '10'} value={form.value} onChange={e => setForm({ ...form, value: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Min Order ($)</label>
              <input className={input} type="number" step="0.01" placeholder="0" value={form.minOrder} onChange={e => setForm({ ...form, minOrder: e.target.value })} />
            </div>
            <div>
              <label className={label}>Max Uses</label>
              <input className={input} type="number" placeholder="0 = unlimited" value={form.maxUses} onChange={e => setForm({ ...form, maxUses: e.target.value })} />
            </div>
          </div>
          <div>
            <label className={label}>Expires At</label>
            <input className={input} type="date" value={form.expiresAt} onChange={e => setForm({ ...form, expiresAt: e.target.value })} />
          </div>
          <div className="flex gap-3 pt-2 border-t border-white/10">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-white/10 rounded-lg text-xs font-medium hover:bg-white/5 transition">Cancel</button>
            <button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-white text-black rounded-lg text-xs font-medium hover:bg-white/90 transition disabled:opacity-50">
              {saving ? 'Saving...' : coupon ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  INVENTORY TAB
// ═══════════════════════════════════════════════════════════════════
function InventoryTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<any>({});

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE}/api/admin/inventory`, { headers: authHeaders() });
      const d = await r.json();
      setData(d);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchInventory(); }, []);

  const saveEdit = async (id: number) => {
    await fetch(`${API_BASE}/api/admin/inventory/${id}`, {
      method: 'PUT', headers: authHeaders(),
      body: JSON.stringify(editValues)
    });
    setEditingId(null);
    fetchInventory();
  };

  const startEdit = (product: any) => {
    setEditingId(product.id);
    setEditValues({ stockQuantity: product.stockQuantity, sku: product.sku || '', barcode: product.barcode || '' });
  };

  if (loading) return <LoadingSpinner />;

  const totalInventoryValue = (data?.products || []).reduce((s: number, p: any) => s + p.price * (p.stockQuantity || 0), 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard icon={<Package className="w-5 h-5" />} label="Total Products" value={String(data?.totalProducts || 0)} />
        <MetricCard icon={<Hash className="w-5 h-5" />} label="Total Stock" value={String(data?.totalStock || 0)} units="units" />
        <MetricCard icon={<AlertCircle className="w-5 h-5" />} label="Low Stock" value={String(data?.lowStockCount || 0)} sub="5 or fewer" accent={data?.lowStockCount > 0 ? 'text-amber-400' : undefined} />
        <MetricCard icon={<AlertTriangle className="w-5 h-5" />} label="Out of Stock" value={String(data?.outOfStockCount || 0)} accent={data?.outOfStockCount > 0 ? 'text-red-400' : undefined} />
      </div>

      {data?.lowStock?.length > 0 && (
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <p className="text-xs font-medium text-amber-300">Low Stock Alert</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.lowStock.map((p: any) => (
              <span key={p.id} className="text-[11px] text-white/50 bg-white/5 px-2 py-1 rounded">
                {p.name} ({p.stockQuantity} left)
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-sm font-medium">Inventory Management</h3>
          <span className="text-[11px] text-white/30">Total value: ${totalInventoryValue.toLocaleString()}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Product</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Category</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Price</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Stock</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">SKU</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Barcode</th>
                <th className="text-right text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(data?.products || []).map((product: any) => {
                const isEditing = editingId === product.id;
                const stockColor = product.stockQuantity === 0 ? 'text-red-400' : product.stockQuantity <= 5 ? 'text-amber-400' : 'text-white/80';
                return (
                  <tr key={product.id} className={`border-b border-white/5 transition ${isEditing ? 'bg-white/[0.05]' : 'hover:bg-white/[0.02]'}`}>
                    <td className="px-5 py-3 text-sm text-white/90 font-medium">{product.name}</td>
                    <td className="px-5 py-3 text-xs text-white/50">{product.category}</td>
                    <td className="px-5 py-3 text-xs text-white/70">${product.price}</td>
                    <td className="px-5 py-3">
                      {isEditing ? (
                        <input type="number" min="0" value={editValues.stockQuantity}
                          onChange={e => setEditValues({ ...editValues, stockQuantity: parseInt(e.target.value) || 0 })}
                          className="w-20 px-2 py-1 bg-white/[0.05] border border-white/20 rounded text-xs text-white focus:outline-none" />
                      ) : (
                        <span className={`text-xs font-medium ${stockColor}`}>{product.stockQuantity}</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      {isEditing ? (
                        <input value={editValues.sku}
                          onChange={e => setEditValues({ ...editValues, sku: e.target.value })}
                          className="w-24 px-2 py-1 bg-white/[0.05] border border-white/20 rounded text-xs text-white focus:outline-none" />
                      ) : (
                        <span className="text-xs text-white/40 font-mono">{product.sku || '-'}</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      {isEditing ? (
                        <input value={editValues.barcode}
                          onChange={e => setEditValues({ ...editValues, barcode: e.target.value })}
                          className="w-28 px-2 py-1 bg-white/[0.05] border border-white/20 rounded text-xs text-white focus:outline-none" />
                      ) : (
                        <span className="text-xs text-white/40 font-mono">{product.barcode || '-'}</span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {isEditing ? (
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => setEditingId(null)} className="p-1.5 hover:bg-white/10 rounded text-[10px] text-white/50">Cancel</button>
                          <button onClick={() => saveEdit(product.id)} className="p-1.5 bg-white text-black rounded text-[10px] font-medium">Save</button>
                        </div>
                      ) : (
                        <button onClick={() => startEdit(product)} className="p-1.5 hover:bg-white/10 rounded transition">
                          <Edit2 className="w-3.5 h-3.5 text-white/50 hover:text-white" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  CUSTOMERS TAB
// ═══════════════════════════════════════════════════════════════════
function CustomersTab() {
  const [metrics, setMetrics] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('mui-commerce-auth-token');
    const h = { 'Authorization': `Bearer ${token}` };
    fetch(`${API_BASE}/api/admin/customers/metrics`, { headers: h }).then(r => r.json()).then(setMetrics).catch(() => {});
    fetch(`${API_BASE}/api/admin/users`, { headers: h }).then(r => r.json()).then(setUsers).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard icon={<Users className="w-5 h-5" />} label="Total Customers" value={String(metrics?.totalCustomers || users.length || 0)} />
        <MetricCard icon={<UserCheck className="w-5 h-5" />} label="With Orders" value={String(metrics?.customersWithOrders || 0)} />
        <MetricCard icon={<TrendingUp className="w-5 h-5" />} label="Avg Orders / Customer" value={(metrics?.avgOrdersPerCustomer || 0).toFixed(1)} />
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-medium">All Users</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Name</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Email</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Role</th>
                <th className="text-left text-[10px] text-white/30 uppercase tracking-widest px-5 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: any) => (
                <tr key={u.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-5 py-3 text-sm text-white/80">{u.name}</td>
                  <td className="px-5 py-3 text-xs text-white/50">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                      u.role === 'admin' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-white/5 text-white/50 border-white/10'
                    }`}>{u.role}</span>
                  </td>
                  <td className="px-5 py-3 text-xs text-white/40">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={4} className="py-12 text-center text-white/30 text-sm">No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  AUDIT LOGS TAB
// ═══════════════════════════════════════════════════════════════════
function AuditLogsTab() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('mui-commerce-auth-token');
    fetch(`${API_BASE}/api/admin/audit-logs?limit=200`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => { setLogs(d.logs || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const actionIcon = (action: string) => {
    if (action.includes('coupon')) return <Tag className="w-3.5 h-3.5 text-blue-400" />;
    if (action.includes('refund')) return <DollarSign className="w-3.5 h-3.5 text-orange-400" />;
    if (action.includes('inventory')) return <Package className="w-3.5 h-3.5 text-green-400" />;
    if (action.includes('order')) return <ShoppingCart className="w-3.5 h-3.5 text-purple-400" />;
    return <FileText className="w-3.5 h-3.5 text-white/40" />;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">Audit Trail</h2>
        <span className="text-[11px] text-white/30">{logs.length} entries</span>
      </div>

      <div className="bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
        {logs.length === 0 ? (
          <div className="py-12 text-center text-white/30 text-sm">No audit logs yet. Actions will appear here as you manage the store.</div>
        ) : (
          <div className="divide-y divide-white/5">
            {logs.map((log) => (
              <div key={log.id} className="px-5 py-3 flex items-center gap-3 hover:bg-white/[0.02] transition">
                <div className="p-1.5 bg-white/5 rounded shrink-0">{actionIcon(log.action)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-white/70">{log.action.replace(/_/g, ' ')}</span>
                    {log.target && <span className="text-[11px] text-white/30 font-mono">{log.target}</span>}
                  </div>
                  {log.changes && (
                    <p className="text-[11px] text-white/30 mt-0.5 truncate">{log.changes}</p>
                  )}
                </div>
                <span className="text-[11px] text-white/20 shrink-0">{new Date(log.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  SETTINGS TAB
// ═══════════════════════════════════════════════════════════════════
function SettingsTab() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('mui-commerce-auth-token');
    fetch(`${API_BASE}/api/admin/settings`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => { setSettings(d.settings || {}); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`${API_BASE}/api/admin/settings`, {
        method: 'PUT', headers: authHeaders(),
        body: JSON.stringify(settings)
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) { console.error(e); }
    setSaving(false);
  };

  const update = (key: string, value: string) => setSettings(prev => ({ ...prev, [key]: value }));

  if (loading) return <LoadingSpinner />;

  const input = 'w-full px-3 py-2.5 bg-white/[0.03] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30';
  const label = 'text-[10px] text-white/40 uppercase tracking-widest mb-1.5 block';

  const settingSections = [
    {
      title: 'Store Information',
      fields: [
        { key: 'store_name', label: 'Store Name', placeholder: 'MU Commerce' },
        { key: 'store_email', label: 'Store Email', placeholder: 'support@mu-commerce.com', type: 'email' },
        { key: 'store_phone', label: 'Store Phone', placeholder: '+1 (555) 123-4567' },
        { key: 'store_address', label: 'Store Address', placeholder: '123 Fashion Ave, New York, NY 10001' },
      ]
    },
    {
      title: 'Shipping',
      fields: [
        { key: 'free_shipping_threshold', label: 'Free Shipping Threshold ($)', placeholder: '200', type: 'number' },
        { key: 'default_shipping_rate', label: 'Default Shipping Rate ($)', placeholder: '9.99', type: 'number' },
        { key: 'shipping_methods', label: 'Shipping Methods (comma separated)', placeholder: 'Standard,Express,Premium' },
      ]
    },
    {
      title: 'Notifications',
      fields: [
        { key: 'email_new_order', label: 'Email on New Order', type: 'toggle' },
        { key: 'email_low_stock', label: 'Email on Low Stock', type: 'toggle' },
      ]
    },
    {
      title: 'Appearance',
      fields: [
        { key: 'theme_mode', label: 'Theme', type: 'select', options: ['dark', 'light'] },
        { key: 'currency', label: 'Currency', type: 'select', options: ['USD', 'EUR', 'GBP', 'AED'] },
      ]
    },
  ];

  return (
    <div className="space-y-6">
      {settingSections.map(section => (
        <div key={section.title} className="bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">{section.title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.fields.map(field => (
              <div key={field.key}>
                <label className={label}>{field.label}</label>
                {field.type === 'toggle' ? (
                  <button onClick={() => update(field.key, settings[field.key] === 'true' ? 'false' : 'true')}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border transition ${
                      settings[field.key] === 'true' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-white/5 text-white/30 border-white/10'
                    }`}>
                    {settings[field.key] === 'true' ? 'Enabled' : 'Disabled'}
                  </button>
                ) : field.type === 'select' ? (
                  <select className={input + ' bg-[#1a1a1a]'} value={settings[field.key] || ''} onChange={e => update(field.key, e.target.value)}>
                    <option value="">Select...</option>
                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <input className={input} type={field.type || 'text'} placeholder={field.placeholder}
                    value={settings[field.key] || ''} onChange={e => update(field.key, e.target.value)} />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center justify-end gap-3">
        {saved && <span className="text-xs text-green-400">Settings saved!</span>}
        <button onClick={handleSave} disabled={saving}
          className="px-6 py-2.5 bg-white text-black rounded-lg text-xs font-medium hover:bg-white/90 transition disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  ANALYTICS TAB
// ═══════════════════════════════════════════════════════════════════
function AnalyticsTab() {
  const [trends, setTrends] = useState<any[]>([]);
  const [shipping, setShipping] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('mui-commerce-auth-token');
    const h = { 'Authorization': `Bearer ${token}` };
    fetch(`${API_BASE}/api/admin/sales/trends`, { headers: h }).then(r => r.json()).then(setTrends).catch(() => {});
    fetch(`${API_BASE}/api/admin/shipping`, { headers: h }).then(r => r.json()).then(setShipping).catch(() => {});
  }, []);

  const trendData = (trends || []).map((t: any) => ({
    date: t.date?.slice(5) || '',
    orders: t.orderCount || 0,
    revenue: t.revenue || 0,
  }));

  const carrierData = Object.entries(shipping?.topCarriers || {}).map(([name, count]) => ({ name, value: count }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">Sales Trends (7 Days)</h3>
          {trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" stroke="#fff" strokeWidth={2} dot={{ fill: '#fff', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[280px] flex items-center justify-center text-white/30 text-sm">No sales data yet</div>
          )}
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-6">
          <h3 className="text-sm font-medium mb-4">Shipping by Carrier</h3>
          {carrierData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={carrierData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {carrierData.map((_: any, i: number) => <Cell key={i} fill={['#3b82f6', '#10b981', '#f59e0b'][i % 3]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[280px] flex items-center justify-center text-white/30 text-sm">No shipping data yet</div>
          )}
          <div className="flex flex-wrap gap-3 mt-3">
            {carrierData.map((c: any, i: number) => (
              <div key={c.name} className="flex items-center gap-1.5 text-[11px] text-white/50">
                <span className="w-2 h-2 rounded-full" style={{ background: ['#3b82f6', '#10b981', '#f59e0b'][i % 3] }} />
                {c.name}: {c.value}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard icon={<BarChart3 className="w-5 h-5" />} label="Total Shipments" value={String(shipping?.totalShipments || 0)} />
        <MetricCard icon={<DollarSign className="w-5 h-5" />} label="Avg Shipping Cost" value={`$${(shipping?.avgShippingCost || 0).toFixed(2)}`} />
        <MetricCard icon={<Truck className="w-5 h-5" />} label="Active Carriers" value={String(carrierData.length)} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  SHARED LOADING SPINNER
// ═══════════════════════════════════════════════════════════════════
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
    </div>
  );
}
