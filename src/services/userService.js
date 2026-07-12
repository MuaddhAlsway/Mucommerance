/**
 * User Service
 * Provides user dashboard data: orders, tracking, addresses
 */

/**
 * Get user's orders with shipment information
 */
export async function getUserOrders(db, userId) {
  try {
    const orders = await db.all(
      `SELECT * FROM orders WHERE userId = ? ORDER BY createdAt DESC`,
      userId
    );

    // Get shipment info for each order
    const ordersWithShipping = await Promise.all(
      orders.map(async (order) => {
        const shipment = await db.get(
          `SELECT * FROM shipments WHERE orderId = ?`,
          order.id
        );

        const tracking = [];
        if (shipment) {
          const events = await db.all(
            `SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC`,
            shipment.id
          );
          tracking.push(...events);
        }

        return {
          ...order,
          items: JSON.parse(order.items),
          shipment: shipment ? {
            ...shipment,
            events: tracking,
          } : null,
        };
      })
    );

    return ordersWithShipping;
  } catch (error) {
    console.error('Error getting user orders:', error);
    throw error;
  }
}

/**
 * Get single order with full tracking details
 */
export async function getOrderWithTracking(db, orderId, userId) {
  try {
    const order = await db.get(
      `SELECT * FROM orders WHERE id = ? AND userId = ?`,
      orderId,
      userId
    );

    if (!order) {
      return null;
    }

    // Get shipment
    const shipment = await db.get(
      `SELECT * FROM shipments WHERE orderId = ?`,
      orderId
    );

    // Get tracking events
    let events = [];
    if (shipment) {
      events = await db.all(
        `SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp DESC`,
        shipment.id
      );
    }

    return {
      ...order,
      items: JSON.parse(order.items),
      shipment: shipment ? {
        ...shipment,
        events: events,
      } : null,
    };
  } catch (error) {
    console.error('Error getting order with tracking:', error);
    throw error;
  }
}

/**
 * Get user's saved addresses
 */
export async function getUserAddresses(db, userId) {
  try {
    const addresses = await db.all(
      `SELECT * FROM addresses WHERE userId = ? ORDER BY isDefault DESC, createdAt DESC`,
      userId
    );

    return addresses.map(addr => ({
      ...addr,
      isDefault: Boolean(addr.isDefault),
    }));
  } catch (error) {
    console.error('Error getting user addresses:', error);
    throw error;
  }
}

/**
 * Get default address
 */
export async function getDefaultAddress(db, userId) {
  try {
    const address = await db.get(
      `SELECT * FROM addresses WHERE userId = ? AND isDefault = 1 LIMIT 1`,
      userId
    );

    return address || null;
  } catch (error) {
    console.error('Error getting default address:', error);
    throw error;
  }
}

/**
 * Get user's order statistics
 */
export async function getUserOrderStats(db, userId) {
  try {
    // Total orders
    const totalOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ?`,
      userId
    );

    // Total spent
    const totalSpent = await db.get(
      `SELECT SUM(total) as total FROM orders WHERE userId = ? AND status IN (?, ?)`,
      userId,
      'paid',
      'shipped'
    );

    // Average order value
    const avgOrder = await db.get(
      `SELECT AVG(total) as average FROM orders WHERE userId = ? AND status IN (?, ?)`,
      userId,
      'paid',
      'shipped'
    );

    // Pending orders
    const pendingOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = ?`,
      userId,
      'pending'
    );

    // Shipped orders
    const shippedOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = ?`,
      userId,
      'shipped'
    );

    // Delivered orders
    const deliveredOrders = await db.get(
      `SELECT COUNT(*) as count FROM orders WHERE userId = ? AND status = ?`,
      userId,
      'delivered'
    );

    return {
      totalOrders: totalOrders?.count || 0,
      totalSpent: parseFloat((totalSpent?.total || 0).toFixed(2)),
      avgOrderValue: parseFloat((avgOrder?.average || 0).toFixed(2)),
      pendingOrders: pendingOrders?.count || 0,
      shippedOrders: shippedOrders?.count || 0,
      deliveredOrders: deliveredOrders?.count || 0,
    };
  } catch (error) {
    console.error('Error getting user order stats:', error);
    throw error;
  }
}

/**
 * Get tracking timeline for order
 */
export async function getTrackingTimeline(db, orderId) {
  try {
    const shipment = await db.get(
      `SELECT * FROM shipments WHERE orderId = ?`,
      orderId
    );

    if (!shipment) {
      return {
        status: 'pending',
        events: [],
        estimatedDelivery: null,
      };
    }

    const events = await db.all(
      `SELECT * FROM tracking_events WHERE shipmentId = ? ORDER BY timestamp ASC`,
      shipment.id
    );

    return {
      status: shipment.status,
      carrier: shipment.carrier,
      service: shipment.service,
      trackingNumber: shipment.trackingNumber,
      labelUrl: shipment.labelUrl,
      estimatedDelivery: shipment.estimatedDelivery,
      actualDelivery: shipment.actualDelivery,
      events: events,
    };
  } catch (error) {
    console.error('Error getting tracking timeline:', error);
    throw error;
  }
}

/**
 * Get recently shipped orders
 */
export async function getRecentlyShippedOrders(db, userId, limit = 5) {
  try {
    const orders = await db.all(
      `SELECT o.* FROM orders o
       INNER JOIN shipments s ON o.id = s.orderId
       WHERE o.userId = ? AND (s.status = 'purchased' OR s.status = 'in_transit')
       ORDER BY o.createdAt DESC
       LIMIT ?`,
      userId,
      limit
    );

    return orders.map(order => ({
      ...order,
      items: JSON.parse(order.items),
    }));
  } catch (error) {
    console.error('Error getting recently shipped orders:', error);
    throw error;
  }
}

/**
 * Get wish list items
 */
export async function getUserWishlist(db, userId) {
  try {
    const user = await db.get(
      `SELECT wishlist FROM users WHERE id = ?`,
      userId
    );

    if (!user) {
      return [];
    }

    const wishlistIds = JSON.parse(user.wishlist);
    if (wishlistIds.length === 0) {
      return [];
    }

    const placeholders = wishlistIds.map(() => '?').join(',');
    const products = await db.all(
      `SELECT * FROM products WHERE id IN (${placeholders})`,
      ...wishlistIds
    );

    return products.map(p => ({
      ...p,
      isNew: Boolean(p.isNew),
      isBestseller: Boolean(p.isBestseller),
      isTrending: Boolean(p.isTrending),
      colors: JSON.parse(p.colors),
      sizes: JSON.parse(p.sizes),
    }));
  } catch (error) {
    console.error('Error getting wishlist:', error);
    throw error;
  }
}

/**
 * Get user's activity timeline
 */
export async function getUserActivityTimeline(db, userId, limit = 20) {
  try {
    const activities = [];

    // Get recent orders
    const orders = await db.all(
      `SELECT id, orderNumber, status, total, createdAt FROM orders WHERE userId = ? ORDER BY createdAt DESC LIMIT ?`,
      userId,
      limit
    );

    activities.push(
      ...orders.map(o => ({
        type: 'order',
        title: `Order ${o.orderNumber}`,
        description: `Total: $${o.total} - Status: ${o.status}`,
        timestamp: o.createdAt,
        icon: 'package',
      }))
    );

    // Sort by timestamp descending
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return activities.slice(0, limit);
  } catch (error) {
    console.error('Error getting user activity timeline:', error);
    throw error;
  }
}

/**
 * Get order return eligibility
 */
export async function checkReturnEligibility(db, orderId, userId) {
  try {
    const order = await db.get(
      `SELECT * FROM orders WHERE id = ? AND userId = ?`,
      orderId,
      userId
    );

    if (!order) {
      return { eligible: false, reason: 'Order not found' };
    }

    // Check if order is delivered
    const shipment = await db.get(
      `SELECT * FROM shipments WHERE orderId = ?`,
      orderId
    );

    if (!shipment || shipment.status !== 'delivered') {
      return { eligible: false, reason: 'Order not yet delivered' };
    }

    // Check if within 30 days
    const orderDate = new Date(order.createdAt);
    const now = new Date();
    const daysElapsed = Math.floor((now - orderDate) / (1000 * 60 * 60 * 24));

    if (daysElapsed > 30) {
      return { eligible: false, reason: `Return window closed (${daysElapsed} days)` };
    }

    return {
      eligible: true,
      daysRemaining: 30 - daysElapsed,
      reason: 'Eligible for return',
    };
  } catch (error) {
    console.error('Error checking return eligibility:', error);
    throw error;
  }
}
