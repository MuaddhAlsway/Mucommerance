# Frontend Integration Guide

This guide shows how to integrate the React frontend with the production backend APIs.

---

## Quick Start

### 1. API Client Setup

The frontend API client is ready to use:

```typescript
// src/services/api.ts
import {
  shippingAPI,
  userAPI,
  adminAPI,
  authAPI,
  ordersAPI,
} from '@/services/api';
```

### 2. React Hooks

Custom hooks are available for easier integration:

```typescript
// src/hooks/useShipping.ts
import { useShipping } from '@/hooks/useShipping';

// src/hooks/useUser.ts
import { useUser } from '@/hooks/useUser';

// src/hooks/useAdmin.ts
import { useAdmin } from '@/hooks/useAdmin';
```

---

## Implementation Examples

### Example 1: Shipping Methods Page

Connect real shipping rates to the checkout page:

```typescript
import { useState } from 'react';
import { useShipping } from '@/hooks/useShipping';

function ShippingMethodsPage({ cart, address }) {
  const { rates, loading, error, fetchRates } = useShipping();
  const [selectedRate, setSelectedRate] = useState<string | null>(null);

  // Fetch rates when component mounts or address changes
  useEffect(() => {
    if (address) {
      fetchRates(
        cart,
        address.zip,
        address.city,
        address.state,
        address.country,
        32 // weight in oz
      ).catch(err => console.error('Failed to load rates:', err));
    }
  }, [address, cart]);

  if (loading) return <div>Loading shipping rates...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Select Shipping Method</h2>
      
      {rates.map((rate) => (
        <div key={rate.id} className="border p-4 mb-2 cursor-pointer hover:bg-gray-50">
          <input
            type="radio"
            name="shipping"
            value={rate.id}
            checked={selectedRate === rate.id}
            onChange={() => setSelectedRate(rate.id)}
          />
          <div className="inline-block ml-3">
            <p className="font-semibold">{rate.description}</p>
            <p className="text-gray-500">{rate.estimatedDays} days</p>
            <p className="text-lg font-bold text-green-600">${rate.price}</p>
          </div>
        </div>
      ))}
      
      <button
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
        disabled={!selectedRate}
        onClick={() => {
          // Proceed to payment with selected rate
          const rate = rates.find(r => r.id === selectedRate);
          // Continue checkout...
        }}
      >
        Continue to Payment
      </button>
    </div>
  );
}
```

### Example 2: User Orders Page

Display user's orders with real tracking:

```typescript
import { useEffect } from 'react';
import { useUser } from '@/hooks/useUser';
import { Truck, Package, Check } from 'lucide-react';

function UserOrdersPage() {
  const { orders, loading, error, fetchOrders } = useUser();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Your Orders</h1>
      
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order }) {
  const statusIcons = {
    pending: <Package className="w-5 h-5" />,
    shipped: <Truck className="w-5 h-5" />,
    delivered: <Check className="w-5 h-5" />,
  };

  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">{order.orderNumber}</p>
          <p className="text-gray-500 text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="flex items-center gap-2">
          {statusIcons[order.status as keyof typeof statusIcons]}
          <span className="capitalize font-medium">{order.status}</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t">
        <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
        
        {order.trackingNumber && (
          <div className="mt-2">
            <p className="text-sm text-gray-600">
              Tracking: <span className="font-mono">{order.trackingNumber}</span>
            </p>
            {order.estimatedDelivery && (
              <p className="text-sm text-gray-600">
                Expected: {new Date(order.estimatedDelivery).toLocaleDateString()}
              </p>
            )}
          </div>
        )}
      </div>
      
      <button className="mt-4 text-blue-600 hover:underline">
        View Details & Tracking
      </button>
    </div>
  );
}
```

### Example 3: Admin Dashboard

Connect admin metrics:

```typescript
import { useEffect } from 'react';
import { useAdmin } from '@/hooks/useAdmin';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function AdminDashboard() {
  const { dashboard, loading, error, fetchDashboard } = useAdmin();

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!dashboard) return <div>No data</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <MetricCard
          label="Total Orders"
          value={dashboard.totalOrders}
          change={+5}
        />
        <MetricCard
          label="Total Revenue"
          value={`$${dashboard.totalRevenue.toFixed(2)}`}
          change={+12.5}
        />
        <MetricCard
          label="Total Customers"
          value={dashboard.totalCustomers}
          change={+3}
        />
        <MetricCard
          label="Avg Order Value"
          value={`$${dashboard.avgOrderValue.toFixed(2)}`}
          change={-2.3}
        />
      </div>

      {/* Order Status Chart */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">Order Status Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={Object.entries(dashboard.orderStatus).map(([status, count]) => ({
            status,
            count
          }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={Object.entries(dashboard.revenue).map(([date, amount]) => ({
            date,
            amount
          }))}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="amount" stroke="#10b981" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Order ID</th>
              <th className="text-left py-2">Customer</th>
              <th className="text-left py-2">Total</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {dashboard.recentOrders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{order.orderNumber}</td>
                <td className="py-2">{order.userEmail}</td>
                <td className="py-2 font-semibold">${order.total.toFixed(2)}</td>
                <td className="py-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MetricCard({ label, value, change }) {
  const isPositive = change >= 0;
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      <p className={`text-sm mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '↑' : '↓'} {Math.abs(change)}%
      </p>
    </div>
  );
}
```

### Example 4: Checkout with Address Validation

```typescript
import { useState } from 'react';
import { useShipping } from '@/hooks/useShipping';
import { addressAPI } from '@/services/api';

function CheckoutPage() {
  const { validateAddress } = useShipping();
  const [address, setAddress] = useState({
    street1: '',
    city: '',
    state: '',
    zip: '',
    country: 'US',
  });
  const [validationResult, setValidationResult] = useState(null);
  const [saved, setSaved] = useState(false);

  const handleValidate = async () => {
    try {
      const result = await validateAddress(address);
      setValidationResult(result);
    } catch (err) {
      console.error('Validation error:', err);
    }
  };

  const handleSaveAddress = async () => {
    try {
      await addressAPI.saveAddress({
        ...address,
        isDefault: true,
      });
      setSaved(true);
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
      
      <input
        type="text"
        placeholder="Street Address"
        value={address.street1}
        onChange={(e) => setAddress({ ...address, street1: e.target.value })}
        className="w-full p-2 border rounded mb-2"
      />
      
      <input
        type="text"
        placeholder="City"
        value={address.city}
        onChange={(e) => setAddress({ ...address, city: e.target.value })}
        className="w-full p-2 border rounded mb-2"
      />
      
      <input
        type="text"
        placeholder="State"
        value={address.state}
        onChange={(e) => setAddress({ ...address, state: e.target.value })}
        className="w-full p-2 border rounded mb-2"
      />
      
      <input
        type="text"
        placeholder="ZIP Code"
        value={address.zip}
        onChange={(e) => setAddress({ ...address, zip: e.target.value })}
        className="w-full p-2 border rounded mb-4"
      />
      
      <button
        onClick={handleValidate}
        className="w-full bg-blue-600 text-white py-2 rounded mb-4"
      >
        Validate Address
      </button>
      
      {validationResult && (
        <div className={`p-3 rounded mb-4 ${
          validationResult.valid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {validationResult.valid ? (
            <p>✓ Address is valid</p>
          ) : (
            <p>✗ Address validation failed: {validationResult.errors?.join(', ')}</p>
          )}
        </div>
      )}
      
      {validationResult?.valid && (
        <button
          onClick={handleSaveAddress}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          {saved ? 'Address Saved ✓' : 'Save Address & Continue'}
        </button>
      )}
    </div>
  );
}
```

---

## Environment Configuration

### Development

```bash
# .env.local
VITE_API_URL=http://localhost:4001
VITE_APP_NAME=MU Commerce
VITE_APP_VERSION=1.0.0
```

### Production

```bash
# .env.production
VITE_API_URL=https://api.mu-commerce.com
VITE_APP_NAME=MU Commerce
VITE_APP_VERSION=1.0.0
```

Access in your code:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
const appName = import.meta.env.VITE_APP_NAME;
const appVersion = import.meta.env.VITE_APP_VERSION;
```

---

## Error Handling

All API calls include error handling:

```typescript
try {
  const rates = await shippingAPI.getRates(
    cart,
    zip,
    city,
    state,
    country
  );
} catch (error) {
  // Errors are automatically logged
  console.error('Shipping error:', error.message);
  
  // Show user-friendly error
  toast.error('Could not load shipping rates. Please try again.');
  
  // Fallback to mock rates
  return mockRates;
}
```

---

## Authentication Flow

### Login

```typescript
import { authAPI } from '@/services/api';

async function handleLogin(email: string, password: string) {
  try {
    const { token, user } = await authAPI.login(email, password);
    
    // Token is automatically saved to localStorage
    console.log('Logged in as:', user.name);
    
    // Redirect to dashboard
    navigate('/dashboard');
  } catch (error) {
    console.error('Login failed:', error.message);
  }
}
```

### Protected Requests

All authenticated requests automatically include the Bearer token:

```typescript
// This automatically adds: Authorization: Bearer {token}
const orders = await userAPI.getOrders();
```

### Logout

```typescript
import { authAPI } from '@/services/api';

function handleLogout() {
  authAPI.logout(); // Clears token from localStorage
  navigate('/login');
}
```

---

## Real-Time Updates

For real-time tracking updates, implement polling:

```typescript
import { useEffect, useState } from 'react';
import { userAPI } from '@/services/api';

function OrderTrackingPage({ orderId }) {
  const [tracking, setTracking] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // Poll every 30 seconds
    const interval = setInterval(async () => {
      try {
        const data = await userAPI.getOrderTracking(orderId);
        setTracking(data);
        setLastUpdate(new Date());
      } catch (error) {
        console.error('Tracking update failed:', error);
      }
    }, 30000);

    // Initial load
    userAPI.getOrderTracking(orderId).then(setTracking);

    return () => clearInterval(interval);
  }, [orderId]);

  return (
    <div>
      <h2>Order Tracking</h2>
      <p>Last updated: {lastUpdate.toLocaleTimeString()}</p>
      
      {tracking && (
        <>
          <p>Current Status: {tracking.status}</p>
          <p>Location: {tracking.currentLocation}</p>
          <p>Estimated Delivery: {tracking.estimatedDelivery}</p>
          
          <h3>Timeline</h3>
          {tracking.events.map((event, idx) => (
            <div key={idx} className="border-l-2 pl-4 mb-4">
              <p className="font-semibold">{event.status}</p>
              <p className="text-gray-500">{event.location}</p>
              <p className="text-sm">{new Date(event.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
```

---

## Testing the Integration

### 1. Test Shipping Rates

```typescript
// In browser console or test file
import { shippingAPI } from '@/services/api';

const rates = await shippingAPI.getRates(
  [{
    product: { id: 1, name: 'Test', price: 100 },
    quantity: 1,
  }],
  '90210',
  'Beverly Hills',
  'CA',
  'US'
);

console.log('Rates:', rates);
```

### 2. Test User Orders

```typescript
import { userAPI } from '@/services/api';

// Must be logged in
const orders = await userAPI.getOrders();
console.log('Orders:', orders);
```

### 3. Test Admin Dashboard

```typescript
import { adminAPI } from '@/services/api';

// Must be admin
const dashboard = await adminAPI.getDashboard();
console.log('Dashboard:', dashboard);
```

---

## Checklist: Frontend Integration

- [ ] API client created (`src/services/api.ts`)
- [ ] React hooks created (`src/hooks/*`)
- [ ] Environment variables set (`.env.local`, `.env.production`)
- [ ] Shipping rates integrated into checkout
- [ ] User orders page connected
- [ ] Admin dashboard connected
- [ ] Address validation working
- [ ] Error handling in place
- [ ] Authentication working
- [ ] Real-time updates (optional)
- [ ] Testing completed

---

## Support

- **API Reference**: See `SHIPPING_INTEGRATION_GUIDE.md`
- **Backend Issues**: See server logs (`npm run server`)
- **Frontend Issues**: Check browser console
- **Database**: Check Turso dashboard

---

**Status**: Frontend integration ready
**Last Updated**: July 12, 2026
**Version**: 1.0.0
