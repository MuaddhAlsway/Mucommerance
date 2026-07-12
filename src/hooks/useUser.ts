/**
 * React Hook: useUser
 * Manages user-related API calls and state
 */

import { useState, useCallback } from 'react';
import { userAPI, OrderDetails, UserStats } from '@/services/api';

export function useUser() {
  const [orders, setOrders] = useState<OrderDetails[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userAPI.getOrders();
      setOrders(data);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch orders';
      setError(message);
      console.error('User orders error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userAPI.getStats();
      setStats(data);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch stats';
      setError(message);
      console.error('User stats error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getOrderTracking = useCallback(async (orderId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await userAPI.getOrderTracking(orderId);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch tracking';
      setError(message);
      console.error('Tracking error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const checkReturnEligibility = useCallback(async (orderId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await userAPI.checkReturnEligibility(orderId);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to check return eligibility';
      setError(message);
      console.error('Return eligibility error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    orders,
    stats,
    loading,
    error,
    fetchOrders,
    fetchStats,
    getOrderTracking,
    checkReturnEligibility,
  };
}
