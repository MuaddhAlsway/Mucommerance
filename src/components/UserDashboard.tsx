/**
 * User Dashboard - Luxury Experience
 * Comprehensive personal dashboard with orders, tracking, and preferences
 */

import { useState, useEffect } from 'react';
import {
  Package, Heart, MapPin, Bell, Settings, LogOut, Eye,
  ChevronRight, Calendar, Clock, Truck, CheckCircle,
  ArrowRight, Star, Plus, Trash2, Edit2, Download
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4001';

interface UserDashboardProps {
  user: any;
  onLogout: () => void;
}

export default function UserDashboard({ user, onLogout }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'tracking' | 'addresses' | 'wishlist' | 'preferences'>('overview');
  const [orders, setOrders] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem('mui-commerce-auth-token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const [ordersRes, addressesRes, wishlistRes, statsRes] = await Promise.all([
        fetch(`${API_BASE}/api/user/orders`, { headers }),
        fetch(`${API_BASE}/api/addresses`, { headers }),
        fetch(`${API_BASE}/api/user/wishlist-items`, { headers }),
        fetch(`${API_BASE}/api/user/stats`, { headers })
      ]);

      const [ordersData, addressesData, wishlistData, statsData] = await Promise.all([
        ordersRes.json(),
        addressesRes.json(),
        wishlistRes.json(),
        statsRes.json()
      ]);

      setOrders(ordersData);
      setAddresses(addressesData);
      setWishlist(wishlistData);
      setStats(statsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading Your Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome, {user?.name}</h1>
            <p className="text-sm text-slate-500">Your Personal Shopping Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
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
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-8 overflow-x-auto">
            {(['overview', 'orders', 'tracking', 'addresses', 'wishlist', 'preferences'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition capitalize whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'overview' ? '📊 Overview' : 
                 tab === 'orders' ? '🛍️ Orders' :
                 tab === 'tracking' ? '📦 Tracking' :
                 tab === 'addresses' ? '📍 Addresses' :
                 tab === 'wishlist' ? '❤️ Wishlist' : '⚙️ Settings'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {activeTab === 'overview' && <OverviewTab stats={stats} orders={orders} />}
        {activeTab === 'orders' && <OrdersTab orders={orders} />}
        {activeTab === 'tracking' && <TrackingTab orders={orders} />}
        {activeTab === 'addresses' && <AddressesTab addresses={addresses} onRefresh={fetchUserData} />}
        {activeTab === 'wishlist' && <WishlistTab wishlist={wishlist} />}
        {activeTab === 'preferences' && <PreferencesTab user={user} />}
      </main>
    </div>
  );
}

function OverviewTab({ stats, orders }: { stats: any; orders: any[] }) {
  const recentOrder = orders?.[0];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          label="Total Orders"
          value={stats?.totalOrders || 0}
          icon="🛍️"
          change="This year"
        />
        <StatCard
          label="Total Spent"
          value={`$${stats?.totalSpent?.toLocaleString() || 0}`}
          icon="💳"
          change="All time"
        />
        <StatCard
          label="Active Shipments"
          value={orders?.filter((o: any) => o.status === 'shipped').length || 0}
          icon="📦"
          change="In transit"
        />
        <StatCard
          label="Saved Addresses"
          value="3"
          icon="📍"
          change="Quick checkout"
        />
      </div>

      {/* Recent Activity & Next Shipment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Next Expected Delivery */}
        {recentOrder && (
          <div className="bg-white rounded-lg border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">📦 Next Expected Delivery</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-600">Order {recentOrder.orderNumber}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{recentOrder.shippingMethodName || 'Standard Shipping'}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Estimated Arrival</p>
                    <p className="text-lg font-semibold text-slate-900">July 18, 2026</p>
                  </div>
                  <Truck className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <button className="w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition font-medium text-sm">
                View Tracking
              </button>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">⚡ Quick Actions</h3>
          <div className="space-y-3">
            <QuickActionButton icon={<Heart className="w-4 h-4" />} label="View Wishlist" badge="3 items" />
            <QuickActionButton icon={<MapPin className="w-4 h-4" />} label="Manage Addresses" badge="3 saved" />
            <QuickActionButton icon={<Package className="w-4 h-4" />} label="Return an Item" badge="30 days" />
            <QuickActionButton icon={<Download className="w-4 h-4" />} label="Download Invoices" badge="PDF" />
          </div>
        </div>
      </div>

      {/* Recent Orders Preview */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Recent Orders</h3>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </div>
        <div className="space-y-3">
          {orders?.slice(0, 3).map((order: any) => (
            <div key={order.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition cursor-pointer">
              <div>
                <p className="font-medium text-slate-900">{order.orderNumber}</p>
                <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                  order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {order.status}
                </span>
                <span className="font-semibold text-slate-900">${order.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, change }: any) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 hover:border-slate-300 transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-600 font-medium">{label}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          <p className="text-xs text-slate-500 mt-2">{change}</p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}

function QuickActionButton({ icon, label, badge }: any) {
  return (
    <button className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition group">
      <div className="flex items-center gap-3">
        <div className="text-slate-600 group-hover:text-slate-900 transition">{icon}</div>
        <span className="font-medium text-slate-900 group-hover:text-slate-700">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded">{badge}</span>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
      </div>
    </button>
  );
}

function OrdersTab({ orders }: { orders: any[] }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Order ID</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Date</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Total</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {orders?.map((order: any) => (
            <tr key={order.id} className="hover:bg-slate-50 transition">
              <td className="px-6 py-4 text-sm font-mono text-slate-900">{order.orderNumber}</td>
              <td className="px-6 py-4 text-sm text-slate-600">{new Date(order.createdAt).toLocaleDateString()}</td>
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
              <td className="px-6 py-4 text-sm flex gap-2">
                <button className="p-1 hover:bg-blue-100 rounded transition">
                  <Eye className="w-4 h-4 text-blue-600" />
                </button>
                <button className="p-1 hover:bg-purple-100 rounded transition">
                  <Truck className="w-4 h-4 text-purple-600" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TrackingTab({ orders }: { orders: any[] }) {
  const shippedOrders = orders.filter(o => o.status === 'shipped');

  return (
    <div className="space-y-6">
      {shippedOrders.map((order: any) => (
        <div key={order.id} className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{order.orderNumber}</h3>
              <p className="text-sm text-slate-500">{order.shippingMethodName || 'Standard Shipping'}</p>
            </div>
            <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">In Transit</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div>
                <p className="font-medium text-slate-900">Order Confirmed</p>
                <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex">
              <div className="flex flex-col items-center mr-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <div className="w-1 h-12 bg-slate-200 my-1"></div>
              </div>
              <div>
                <p className="font-medium text-slate-900">In Transit</p>
                <p className="text-sm text-slate-500">Estimated: July 18, 2026</p>
              </div>
            </div>

            <div className="flex items-center gap-4 opacity-50">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                  <Package className="w-6 h-6 text-slate-400" />
                </div>
              </div>
              <div>
                <p className="font-medium text-slate-900">Delivered</p>
                <p className="text-sm text-slate-500">Expected by July 18</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-50 rounded-lg">
            <p className="text-sm font-medium text-slate-900">Tracking Number</p>
            <p className="text-lg font-mono font-bold text-slate-900 mt-1">9400111899223456789012</p>
            <button className="mt-3 text-blue-600 text-sm font-medium hover:underline">Track on carrier website →</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function AddressesTab({ addresses, onRefresh }: any) {
  return (
    <div className="space-y-6">
      <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition">
        <Plus className="w-5 h-5" />
        Add New Address
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses?.map((address: any) => (
          <div key={address.id} className={`border-2 rounded-lg p-6 transition ${
            address.isDefault ? 'border-slate-900 bg-slate-50' : 'border-slate-200 hover:border-slate-300'
          }`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-slate-900">{address.name}</p>
                <p className="text-sm text-slate-600 mt-2">{address.street1}</p>
                {address.street2 && <p className="text-sm text-slate-600">{address.street2}</p>}
                <p className="text-sm text-slate-600">{address.city}, {address.state} {address.zip}</p>
              </div>
              {address.isDefault && (
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">Default</span>
              )}
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 rounded hover:bg-slate-50 transition text-sm">
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 rounded hover:bg-red-50 transition text-sm text-red-600">
                <Trash2 className="w-4 h-4" />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WishlistTab({ wishlist }: { wishlist: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {wishlist?.map((item: any) => (
        <div key={item.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition">
          <div className="relative bg-slate-100 h-48 overflow-hidden group">
            {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition" />}
            <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:bg-red-50 transition">
              <Heart className="w-5 h-5 text-red-600 fill-red-600" />
            </button>
          </div>
          <div className="p-4">
            <p className="text-xs text-slate-600 font-medium uppercase">{item.category}</p>
            <h4 className="font-semibold text-slate-900 mt-1 line-clamp-2">{item.name}</h4>
            <div className="flex items-center gap-1 mt-2 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-xs text-slate-600 ml-1">({item.reviews})</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">${item.price}</span>
              <button className="px-3 py-1 bg-slate-900 text-white text-xs font-medium rounded hover:bg-slate-800 transition">
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function PreferencesTab({ user }: { user: any }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 max-w-2xl">
      <h3 className="text-lg font-semibold text-slate-900 mb-6">Account Preferences</h3>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-900">Email Notifications</p>
            <p className="text-sm text-slate-600">Get updates about your orders and offers</p>
          </div>
          <label className="flex items-center cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">SMS Notifications</p>
              <p className="text-sm text-slate-600">Receive shipment updates via text</p>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="w-5 h-5" />
            </label>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">Marketing Offers</p>
              <p className="text-sm text-slate-600">Exclusive deals and new collection announcements</p>
            </div>
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </label>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <button className="w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition font-medium">
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
