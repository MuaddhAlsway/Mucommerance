/**
 * Admin Dashboard - Luxury E-Commerce Management
 * Professional management interface for admin users
 */

import { useState, useEffect } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Package, Users, TrendingUp, DollarSign, ShoppingCart,
  Plus, Edit2, Trash2, Eye, Search, Filter, Download,
  Calendar, Clock, AlertCircle, CheckCircle, Truck,
  Star, MessageSquare, Settings, LogOut
} from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
  onNavigation: (page: string) => void;
}

export default function AdminDashboard({ onLogout, onNavigation }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers' | 'analytics'>('overview');
  const [products, setProducts] = useState<any[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch('http://localhost:4001/api/admin/dashboard', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setDashboard(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">MU Commerce Admin</h1>
            <p className="text-sm text-slate-500">Management Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition">
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
            <button onClick={onLogout} className="p-2 hover:bg-red-50 rounded-lg transition">
              <LogOut className="w-5 h-5 text-red-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8">
            {(['overview', 'products', 'orders', 'customers', 'analytics'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition capitalize ${
                  activeTab === tab
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && <OverviewTab dashboard={dashboard} />}
        {activeTab === 'products' && <ProductsTab products={products} setProducts={setProducts} setShowAddProduct={setShowAddProduct} setEditingProduct={setEditingProduct} showAddProduct={showAddProduct} editingProduct={editingProduct} />}
        {activeTab === 'orders' && <OrdersTab dashboard={dashboard} />}
        {activeTab === 'customers' && <CustomersTab dashboard={dashboard} />}
        {activeTab === 'analytics' && <AnalyticsTab dashboard={dashboard} />}
      </main>
    </div>
  );
}

function OverviewTab({ dashboard }: { dashboard: any }) {
  return (
    <div className="space-y-8">
      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Total Revenue"
          value={`$${dashboard?.totalRevenue?.toLocaleString() || '0'}`}
          change="+12.5%"
          trend="up"
        />
        <MetricCard
          icon={<ShoppingCart className="w-6 h-6" />}
          label="Total Orders"
          value={dashboard?.totalOrders?.toString() || '0'}
          change="+8.2%"
          trend="up"
        />
        <MetricCard
          icon={<Users className="w-6 h-6" />}
          label="Total Customers"
          value={dashboard?.totalCustomers?.toString() || '0'}
          change="+5.3%"
          trend="up"
        />
        <MetricCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Avg Order Value"
          value={`$${dashboard?.avgOrderValue?.toLocaleString() || '0'}`}
          change="+3.1%"
          trend="up"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Order Status Distribution">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={Object.entries(dashboard?.orderStatus || {}).map(([name, value]) => ({ name, value }))}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {['#3b82f6', '#10b981', '#f59e0b', '#ef4444'].map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue Trend">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={Object.entries(dashboard?.revenue || {}).map(([date, amount]) => ({ date, amount }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Orders */}
      <ChartCard title="Recent Orders">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Order ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Customer</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {dashboard?.recentOrders?.slice(0, 5).map((order: any) => (
                <tr key={order.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4 text-sm font-mono text-slate-900">{order.orderNumber}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.userEmail}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-900">${order.total}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}

function MetricCard({ icon, label, value, change, trend }: any) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 hover:border-slate-300 transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-600 font-medium">{label}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          <p className={`text-sm mt-2 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {change} from last month
          </p>
        </div>
        <div className="p-3 bg-slate-100 rounded-lg text-slate-700">{icon}</div>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-6">{title}</h3>
      {children}
    </div>
  );
}

function ProductsTab({ products, setProducts, setShowAddProduct, setEditingProduct, showAddProduct, editingProduct }: any) {
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:4001/api/products');
      const data = await response.json();
      setAllProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
        <button
          onClick={() => setShowAddProduct(true)}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {showAddProduct && <ProductForm onClose={() => setShowAddProduct(false)} onRefresh={fetchProducts} product={editingProduct} />}

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Product</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Price</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Rating</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((product) => (
              <tr key={product.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt={product.name} className="w-10 h-10 rounded object-cover" />
                    <div>
                      <p className="font-medium text-slate-900">{product.name}</p>
                      <p className="text-sm text-slate-500">{product.material}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{product.category}</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-900">${product.price}</td>
                <td className="px-6 py-4 text-sm text-slate-600 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  {product.rating}
                </td>
                <td className="px-6 py-4 text-sm flex gap-2">
                  <button className="p-1 hover:bg-blue-100 rounded transition" onClick={() => setEditingProduct(product)}>
                    <Edit2 className="w-4 h-4 text-blue-600" />
                  </button>
                  <button className="p-1 hover:bg-red-100 rounded transition">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductForm({ onClose, onRefresh, product }: any) {
  const [formData, setFormData] = useState(product || {
    name: '',
    price: 0,
    category: '',
    gender: 'Unisex',
    description: '',
    material: '',
    image: '',
    colors: [],
    sizes: []
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('auth_token');
      const response = await fetch(
        product ? `http://localhost:4001/api/products/${product.id}` : 'http://localhost:4001/api/products',
        {
          method: product ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      if (response.ok) {
        onRefresh();
        onClose();
      }
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-900">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="col-span-2 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="col-span-2 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 h-24"
              required
            />
            <input
              type="text"
              placeholder="Material"
              value={formData.material}
              onChange={(e) => setFormData({ ...formData, material: e.target.value })}
              className="col-span-2 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="col-span-2 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
              required
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition font-medium"
            >
              {product ? 'Update Product' : 'Add Product'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-slate-200 py-2 rounded-lg hover:bg-slate-50 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function OrdersTab({ dashboard }: { dashboard: any }) {
  return (
    <ChartCard title="Orders Management">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Order ID</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Customer</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Tracking</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {dashboard?.recentOrders?.map((order: any) => (
              <tr key={order.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 text-sm font-mono text-slate-900">{order.orderNumber}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{order.userEmail}</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-900">${order.total}</td>
                <td className="px-6 py-4 text-sm">
                  <select className="px-3 py-1 border border-slate-200 rounded text-xs font-medium bg-white">
                    <option selected>{order.status}</option>
                    <option>pending</option>
                    <option>processing</option>
                    <option>shipped</option>
                    <option>delivered</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm flex items-center gap-2 text-slate-600">
                  <Truck className="w-4 h-4" />
                  {order.trackingNumber || 'N/A'}
                </td>
                <td className="px-6 py-4 text-sm flex gap-2">
                  <button className="p-1 hover:bg-blue-100 rounded transition">
                    <Eye className="w-4 h-4 text-blue-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartCard>
  );
}

function CustomersTab({ dashboard }: { dashboard: any }) {
  return (
    <div className="space-y-6">
      <ChartCard title="Customer Insights">
        <div className="grid grid-cols-3 gap-6">
          <div className="border-r border-slate-200 pr-6">
            <p className="text-sm text-slate-600">Total Customers</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">{dashboard?.totalCustomers}</p>
          </div>
          <div className="border-r border-slate-200 pr-6">
            <p className="text-sm text-slate-600">Avg Order Value</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">${dashboard?.avgOrderValue?.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Repeat Rate</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">42%</p>
          </div>
        </div>
      </ChartCard>
    </div>
  );
}

function AnalyticsTab({ dashboard }: { dashboard: any }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <ChartCard title="Sales By Category">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { category: 'Blazers', sales: 240 },
              { category: 'Dresses', sales: 380 },
              { category: 'Accessories', sales: 200 },
              { category: 'Footwear', sales: 220 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Shipping Methods">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Standard', value: 40 },
                  { name: 'Express', value: 35 },
                  { name: 'Overnight', value: 25 },
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                <Cell fill="#3b82f6" />
                <Cell fill="#10b981" />
                <Cell fill="#f59e0b" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
