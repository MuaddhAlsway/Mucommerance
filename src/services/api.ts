/**
 * Frontend API Client
 * Handles all communication with backend endpoints
 * Production-ready with error handling and request/response types
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4001';

// ───────────────────────────────────────────────────────────────────────
// TYPES
// ───────────────────────────────────────────────────────────────────────

export interface ShippingRate {
  id: string;
  carrier: string;
  service: string;
  estimatedDays: string;
  price: number;
  description: string;
  zone: string;
}

export interface ShippingAddress {
  street1: string;
  street2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface ValidatedAddress {
  valid: boolean;
  address?: ShippingAddress;
  errors?: string[];
}

export interface Shipment {
  id: string;
  orderId: number;
  orderNumber: string;
  status: string;
  carrier: string;
  service: string;
  trackingNumber: string;
  labelUrl: string;
  estimatedDelivery: string;
  actualDelivery?: string;
}

export interface TrackingEvent {
  timestamp: string;
  status: string;
  location: string;
  details?: string;
}

export interface TrackingInfo {
  trackingNumber: string;
  carrier: string;
  status: string;
  currentLocation: string;
  estimatedDelivery: string;
  events: TrackingEvent[];
}

export interface OrderDetails {
  id: number;
  orderNumber: string;
  status: string;
  total: number;
  shipping: number;
  shippingMethod: string;
  items: any[];
  createdAt: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export interface UserStats {
  totalOrders: number;
  totalSpent: number;
  recentOrders: OrderDetails[];
}

export interface AdminDashboard {
  totalCustomers: number;
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  pendingOrders: number;
  shippedOrders: number;
  totalProducts: number;
  recentOrders: any[];
  orderStatus: Record<string, number>;
  revenue: Record<string, number>;
  shipping: Record<string, any>;
}

// ───────────────────────────────────────────────────────────────────────
// UTILITY FUNCTIONS
// ───────────────────────────────────────────────────────────────────────

function getAuthToken(): string | null {
  return localStorage.getItem('auth_token');
}

async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response;
}

// ───────────────────────────────────────────────────────────────────────
// SHIPPING ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const shippingAPI = {
  /**
   * Get shipping rates for cart items
   */
  async getRates(
    cartItems: any[],
    toZip: string,
    toCity: string,
    toState: string,
    toCountry: string,
    weight: number = 32
  ): Promise<ShippingRate[]> {
    const response = await fetchWithAuth('/api/shipping/rates', {
      method: 'POST',
      body: JSON.stringify({
        cartItems,
        toZip,
        toCity,
        toState,
        toCountry,
        weight,
      }),
    });
    return response.json();
  },

  /**
   * Get Shippo rates (if using Shippo specifically)
   */
  async getShippoRates(
    cartItems: any[],
    toZip: string,
    toCity: string,
    toState: string,
    toCountry: string,
    weight: number = 32
  ): Promise<ShippingRate[]> {
    const response = await fetchWithAuth('/api/shipping/rates/shippo', {
      method: 'POST',
      body: JSON.stringify({
        cartItems,
        toZip,
        toCity,
        toState,
        toCountry,
        weight,
      }),
    });
    return response.json();
  },

  /**
   * Validate shipping address
   */
  async validateAddress(address: ShippingAddress): Promise<ValidatedAddress> {
    const response = await fetchWithAuth('/api/shipping/validate-address', {
      method: 'POST',
      body: JSON.stringify({ address }),
    });
    return response.json();
  },

  /**
   * Create shipment label
   */
  async createLabel(
    orderId: number,
    carrier: string,
    service: string,
    toAddress: ShippingAddress & { name: string },
    weight: number = 32
  ): Promise<Shipment> {
    const response = await fetchWithAuth('/api/shipping/create-label', {
      method: 'POST',
      body: JSON.stringify({
        orderId,
        carrier,
        service,
        toAddress,
        weight,
      }),
    });
    return response.json();
  },

  /**
   * Track shipment
   */
  async trackShipment(trackingNumber: string, carrier: string): Promise<TrackingInfo> {
    const response = await fetchWithAuth(
      `/api/shipping/track/${trackingNumber}?carrier=${carrier}`,
      { method: 'GET' }
    );
    return response.json();
  },

  /**
   * Get order shipment
   */
  async getOrderShipment(orderId: number): Promise<Shipment & { events: TrackingEvent[] }> {
    const response = await fetchWithAuth(
      `/api/orders/${orderId}/shipment`,
      { method: 'GET' }
    );
    return response.json();
  },
};

// ───────────────────────────────────────────────────────────────────────
// ADDRESS ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const addressAPI = {
  /**
   * Get all user addresses
   */
  async getAddresses(): Promise<any[]> {
    const response = await fetchWithAuth('/api/addresses', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Save new address
   */
  async saveAddress(addressData: any): Promise<any> {
    const response = await fetchWithAuth('/api/addresses', {
      method: 'POST',
      body: JSON.stringify(addressData),
    });
    return response.json();
  },

  /**
   * Delete address
   */
  async deleteAddress(addressId: number): Promise<void> {
    await fetchWithAuth(`/api/addresses/${addressId}`, {
      method: 'DELETE',
    });
  },
};

// ───────────────────────────────────────────────────────────────────────
// USER DASHBOARD ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const userAPI = {
  /**
   * Get all user orders
   */
  async getOrders(): Promise<OrderDetails[]> {
    const response = await fetchWithAuth('/api/user/orders', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get single order details
   */
  async getOrder(orderId: number): Promise<OrderDetails> {
    const response = await fetchWithAuth(`/api/user/orders/${orderId}`, {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get order tracking info
   */
  async getOrderTracking(orderId: number): Promise<TrackingInfo> {
    const response = await fetchWithAuth(`/api/user/orders/${orderId}/tracking`, {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Check return eligibility
   */
  async checkReturnEligibility(orderId: number): Promise<{ eligible: boolean; daysRemaining: number }> {
    const response = await fetchWithAuth(
      `/api/user/orders/${orderId}/return-eligibility`,
      { method: 'GET' }
    );
    return response.json();
  },

  /**
   * Get user statistics
   */
  async getStats(): Promise<UserStats> {
    const response = await fetchWithAuth('/api/user/stats', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get recently shipped orders
   */
  async getRecentlyShipped(): Promise<OrderDetails[]> {
    const response = await fetchWithAuth('/api/user/recently-shipped', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get activity timeline
   */
  async getActivity(): Promise<any[]> {
    const response = await fetchWithAuth('/api/user/activity', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get wishlist items
   */
  async getWishlist(): Promise<any[]> {
    const response = await fetchWithAuth('/api/user/wishlist-items', {
      method: 'GET',
    });
    return response.json();
  },
};

// ───────────────────────────────────────────────────────────────────────
// ADMIN ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const adminAPI = {
  /**
   * Get admin dashboard
   */
  async getDashboard(): Promise<AdminDashboard> {
    const response = await fetchWithAuth('/api/admin/dashboard', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get revenue metrics
   */
  async getRevenue(): Promise<any> {
    const response = await fetchWithAuth('/api/admin/revenue', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get customer metrics
   */
  async getCustomerMetrics(): Promise<any> {
    const response = await fetchWithAuth('/api/admin/customers/metrics', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get product performance
   */
  async getProductPerformance(): Promise<any> {
    const response = await fetchWithAuth('/api/admin/products/performance', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get sales trends
   */
  async getSalesTrends(): Promise<any> {
    const response = await fetchWithAuth('/api/admin/sales/trends', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get shipping metrics
   */
  async getShippingMetrics(): Promise<any> {
    const response = await fetchWithAuth('/api/admin/shipping', {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Update order status
   */
  async updateOrderStatus(orderId: number, status: string): Promise<any> {
    const response = await fetchWithAuth(`/api/admin/orders/${orderId}/update-status`, {
      method: 'POST',
      body: JSON.stringify({ status }),
    });
    return response.json();
  },

  /**
   * Get order fulfillment info
   */
  async getOrderFulfillment(orderId: number): Promise<any> {
    const response = await fetchWithAuth(
      `/api/admin/orders/${orderId}/fulfill`,
      { method: 'GET' }
    );
    return response.json();
  },
};

// ───────────────────────────────────────────────────────────────────────
// AUTH ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const authAPI = {
  /**
   * Login user
   */
  async login(email: string, password: string): Promise<{ token: string; user: any }> {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }
    return data;
  },

  /**
   * Register user
   */
  async register(email: string, password: string, name: string): Promise<{ token: string; user: any }> {
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || 'Registration failed');
    }

    const data = await response.json();
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }
    return data;
  },

  /**
   * Logout
   */
  logout(): void {
    localStorage.removeItem('auth_token');
  },

  /**
   * Get current user
   */
  async getCurrentUser(): Promise<any> {
    const response = await fetchWithAuth('/api/auth/me', {
      method: 'GET',
    });
    return response.json();
  },
};

// ───────────────────────────────────────────────────────────────────────
// PRODUCTS ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const productsAPI = {
  /**
   * Get all products
   */
  async getProducts(): Promise<any[]> {
    const response = await fetch(`${API_URL}/api/products`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    return response.json();
  },

  /**
   * Get product by ID
   */
  async getProduct(id: number): Promise<any> {
    const response = await fetch(`${API_URL}/api/products/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }

    return response.json();
  },
};

// ───────────────────────────────────────────────────────────────────────
// ORDERS ENDPOINTS
// ───────────────────────────────────────────────────────────────────────

export const ordersAPI = {
  /**
   * Create order from cart
   */
  async createOrder(cartItems: any[], shippingInfo: any): Promise<any> {
    const response = await fetchWithAuth('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ cartItems, shippingInfo }),
    });
    return response.json();
  },

  /**
   * Get order
   */
  async getOrder(orderId: number): Promise<any> {
    const response = await fetchWithAuth(`/api/orders/${orderId}`, {
      method: 'GET',
    });
    return response.json();
  },

  /**
   * Get all orders
   */
  async getOrders(): Promise<any[]> {
    const response = await fetchWithAuth('/api/orders', {
      method: 'GET',
    });
    return response.json();
  },
};

export default {
  shippingAPI,
  addressAPI,
  userAPI,
  adminAPI,
  authAPI,
  productsAPI,
  ordersAPI,
};
