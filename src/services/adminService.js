/**
 * Admin Service
 * Provides analytics and dashboard metrics for admin users
 */

/**
 * Get dashboard metrics
 * Returns key metrics for admin dashboard
 */
export async function getDashboardMetrics(db) {
  try {
    // Total customers
    const customersResult = await db.get(
      'SELECT COUNT(DISTINCT id) as total FROM users WHERE role = ?',
      'customer'
    );
    const totalCustomers = customersResult?.total || 0;

    // Total orders
    const ordersResult = await db.get(
      'SELECT COUNT(*) as total FROM orders'
    );
    const totalOrders = ordersResult?.total || 0;

    // Total revenue
    const revenueResult = await db.get(
      'SELECT SUM(total) as revenue FROM orders WHERE status IN (?, ?)',
      'paid',
      'shipped'
    );
    const totalRevenue = revenueResult?.revenue || 0;

    // Average order value
    const avgOrderResult = await db.get(
      'SELECT AVG(total) as average FROM orders WHERE status IN (?, ?)',
      'paid',
      'shipped'
    );
    const avgOrderValue = avgOrderResult?.average || 0;

    // Pending orders
    const pendingResult = await db.get(
      'SELECT COUNT(*) as total FROM orders WHERE status = ?',
      'pending'
    );
    const pendingOrders = pendingResult?.total || 0;

    // Shipped orders
    const shippedResult = await db.get(
      'SELECT COUNT(*) as total FROM orders WHERE status = ?',
      'shipped'
    );
    const shippedOrders = shippedResult?.total || 0;

    // Active products
    const productsResult = await db.get(
      'SELECT COUNT(*) as total FROM products'
    );
    const totalProducts = productsResult?.total || 0;

    return {
      metrics: {
        totalCustomers,
        totalOrders,
        totalRevenue: parseFloat(totalRevenue.toFixed(2)),
        avgOrderValue: parseFloat(avgOrderValue.toFixed(2)),
        pendingOrders,
        shippedOrders,
        totalProducts,
      },
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error getting dashboard metrics:', error);
    throw error;
  }
}

/**
 * Get recent orders with details
 */
export async function getRecentOrders(db, limit = 10) {
  try {
    const orders = await db.all(
      `SELECT * FROM orders 
       ORDER BY createdAt DESC 
       LIMIT ?`,
      limit
    );

    return Promise.all(orders.map(async (order) => {
      const shipment = await db.get(
        'SELECT * FROM shipments WHERE orderId = ? ORDER BY createdAt DESC LIMIT 1',
        order.id
      );
      const user = await db.get('SELECT email, name FROM users WHERE id = ?', order.userId);
      return {
        ...order,
        items: JSON.parse(order.items),
        userEmail: user?.email || 'Guest',
        userName: user?.name || 'Guest',
        shipment: shipment || null,
      };
    }));
  } catch (error) {
    console.error('Error getting recent orders:', error);
    throw error;
  }
}

/**
 * Get product performance metrics
 */
export async function getProductPerformance(db) {
  try {
    // This requires order_items table which may not exist yet
    // For now, return basic product metrics
    const products = await db.all(`
      SELECT 
        id,
        name,
        price,
        category,
        rating,
        reviews as review_count,
        isNew,
        isBestseller,
        isTrending
      FROM products
      ORDER BY reviews DESC
      LIMIT 20
    `);

    return products.map(p => ({
      ...p,
      isNew: Boolean(p.isNew),
      isBestseller: Boolean(p.isBestseller),
      isTrending: Boolean(p.isTrending),
    }));
  } catch (error) {
    console.error('Error getting product performance:', error);
    throw error;
  }
}

/**
 * Get sales by category
 */
export async function getSalesByCategory(db) {
  try {
    const categories = await db.all(`
      SELECT category, COUNT(*) as product_count
      FROM products
      GROUP BY category
      ORDER BY product_count DESC
    `);

    return categories;
  } catch (error) {
    console.error('Error getting sales by category:', error);
    throw error;
  }
}

/**
 * Get sales trends (last 7 days)
 */
export async function getSalesTrends(db) {
  try {
    const trends = await db.all(`
      SELECT 
        DATE(createdAt) as date,
        COUNT(*) as orders,
        SUM(total) as revenue
      FROM orders
      WHERE createdAt >= datetime('now', '-7 days')
      GROUP BY DATE(createdAt)
      ORDER BY date DESC
    `);

    return trends.map(t => ({
      date: t.date,
      orders: t.orders,
      revenue: parseFloat(t.revenue.toFixed(2)),
    }));
  } catch (error) {
    console.error('Error getting sales trends:', error);
    throw error;
  }
}

/**
 * Get customer metrics
 */
export async function getCustomerMetrics(db) {
  try {
    // Total customers
    const totalCustomers = await db.get(
      'SELECT COUNT(*) as count FROM users WHERE role = ?',
      'customer'
    );

    // Customers with orders
    const customersWithOrders = await db.get(
      'SELECT COUNT(DISTINCT userId) as count FROM orders'
    );

    // Average orders per customer
    const avgOrders = await db.get(`
      SELECT AVG(order_count) as average FROM (
        SELECT COUNT(*) as order_count
        FROM orders
        GROUP BY userId
      )
    `);

    // Top customers by spending
    const topCustomers = await db.all(`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(o.id) as order_count,
        SUM(o.total) as total_spent
      FROM users u
      LEFT JOIN orders o ON u.id = o.userId
      WHERE u.role = ?
      GROUP BY u.id
      ORDER BY total_spent DESC
      LIMIT 10
    `, 'customer');

    return {
      totalCustomers: totalCustomers?.count || 0,
      customersWithOrders: customersWithOrders?.count || 0,
      avgOrdersPerCustomer: avgOrders?.average || 0,
      topCustomers: topCustomers.map(c => ({
        id: c.id,
        name: c.name,
        email: c.email,
        orderCount: c.order_count,
        totalSpent: parseFloat(c.total_spent.toFixed(2)),
      })),
    };
  } catch (error) {
    console.error('Error getting customer metrics:', error);
    throw error;
  }
}

/**
 * Get order status breakdown
 */
export async function getOrderStatusBreakdown(db) {
  try {
    const statuses = await db.all(`
      SELECT 
        status,
        COUNT(*) as count
      FROM orders
      GROUP BY status
    `);

    const breakdown = {};
    statuses.forEach(s => {
      breakdown[s.status] = s.count;
    });

    return breakdown;
  } catch (error) {
    console.error('Error getting order status breakdown:', error);
    throw error;
  }
}

/**
 * Get revenue metrics
 */
export async function getRevenueMetrics(db) {
  try {
    // Total revenue
    const totalRevenue = await db.get(
      'SELECT SUM(total) as total FROM orders WHERE status IN (?, ?)',
      'paid',
      'shipped'
    );

    // Today's revenue
    const todayRevenue = await db.get(`
      SELECT SUM(total) as total 
      FROM orders 
      WHERE status IN (?, ?) 
      AND DATE(createdAt) = DATE('now')
    `, 'paid', 'shipped');

    // This month's revenue
    const monthRevenue = await db.get(`
      SELECT SUM(total) as total 
      FROM orders 
      WHERE status IN (?, ?) 
      AND strftime('%Y-%m', createdAt) = strftime('%Y-%m', 'now')
    `, 'paid', 'shipped');

    // Revenue by payment status
    const byStatus = await db.all(`
      SELECT 
        status,
        COUNT(*) as count,
        SUM(total) as revenue
      FROM orders
      GROUP BY status
    `);

    return {
      total: parseFloat((totalRevenue?.total || 0).toFixed(2)),
      today: parseFloat((todayRevenue?.total || 0).toFixed(2)),
      thisMonth: parseFloat((monthRevenue?.total || 0).toFixed(2)),
      byStatus: byStatus.map(b => ({
        status: b.status,
        count: b.count,
        revenue: parseFloat(b.revenue.toFixed(2)),
      })),
    };
  } catch (error) {
    console.error('Error getting revenue metrics:', error);
    throw error;
  }
}

/**
 * Get inventory summary
 */
export async function getInventorySummary(db) {
  try {
    // Check if stock_quantity column exists
    const products = await db.all(`
      SELECT 
        id,
        name,
        price,
        category
      FROM products
      LIMIT 1
    `);

    // If we have products, return what we can
    if (products.length > 0) {
      const totalProducts = await db.get(
        'SELECT COUNT(*) as count FROM products'
      );

      const byCategory = await db.all(`
        SELECT category, COUNT(*) as count
        FROM products
        GROUP BY category
      `);

      return {
        totalProducts: totalProducts?.count || 0,
        byCategory: byCategory,
        note: 'Inventory tracking not yet enabled. Run ALTER TABLE products ADD COLUMN stock_quantity INTEGER DEFAULT 0; to enable.',
      };
    }
  } catch (error) {
    console.error('Error getting inventory summary:', error);
    throw error;
  }
}

/**
 * Get deals performance
 */
export async function getDealsPerformance(db) {
  try {
    const deals = await db.all(`
      SELECT * FROM deals
      ORDER BY createdAt DESC
    `);

    return deals.map(d => ({
      ...d,
      active: Boolean(d.active),
    }));
  } catch (error) {
    console.error('Error getting deals performance:', error);
    throw error;
  }
}

/**
 * Get shipping metrics
 */
export async function getShippingMetrics(db) {
  try {
    const totalShipments = await db.get('SELECT COUNT(*) as count FROM shipments');
    const byStatus = await db.all('SELECT status, COUNT(*) as count FROM shipments GROUP BY status');
    const avgShipping = await db.get('SELECT AVG(shipping) as average FROM orders WHERE shipping > 0');
    const topCarriers = await db.all('SELECT carrier, COUNT(*) as count FROM shipments GROUP BY carrier ORDER BY count DESC');
    const pendingShipments = await db.get("SELECT COUNT(*) as count FROM shipments WHERE status = 'pending'");
    const inTransit = await db.get("SELECT COUNT(*) as count FROM shipments WHERE status = 'in_transit'");
    const delivered = await db.get("SELECT COUNT(*) as count FROM shipments WHERE status = 'delivered'");
    const withTracking = await db.get('SELECT COUNT(*) as count FROM shipments WHERE trackingNumber IS NOT NULL');
    const avgDeliveryDays = await db.get(`
      SELECT AVG(julianday(actualDelivery) - julianday(createdAt)) as avg_days
      FROM shipments WHERE actualDelivery IS NOT NULL
    `);
    const onTimeRate = await db.get(`
      SELECT 
        COUNT(CASE WHEN actualDelivery <= estimatedDelivery THEN 1 END) * 100.0 / 
        NULLIF(COUNT(CASE WHEN actualDelivery IS NOT NULL AND estimatedDelivery IS NOT NULL THEN 1 END), 0) as rate
      FROM shipments
    `);

    return {
      totalShipments: totalShipments?.count || 0,
      byStatus: byStatus,
      avgShippingCost: parseFloat((avgShipping?.average || 0).toFixed(2)),
      topCarriers: topCarriers,
      pendingShipments: pendingShipments?.count || 0,
      inTransit: inTransit?.count || 0,
      delivered: delivered?.count || 0,
      withTracking: withTracking?.count || 0,
      avgDeliveryDays: parseFloat((avgDeliveryDays?.avg_days || 0).toFixed(1)),
      onTimeRate: parseFloat((onTimeRate?.rate || 0).toFixed(1)),
    };
  } catch (error) {
    console.error('Error getting shipping metrics:', error);
    throw error;
  }
}
