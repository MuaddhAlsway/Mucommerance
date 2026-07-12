/**
 * React Hook: useAdmin
 * Manages admin-related API calls and state
 */

import { useState, useCallback } from 'react';
import { adminAPI, AdminDashboard } from '@/services/api';

export function useAdmin() {
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.getDashboard();
      setDashboard(data);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch dashboard';
      setError(message);
      console.error('Admin dashboard error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getRevenue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.getRevenue();
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch revenue';
      setError(message);
      console.error('Revenue error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCustomerMetrics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.getCustomerMetrics();
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch customer metrics';
      setError(message);
      console.error('Customer metrics error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getProductPerformance = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.getProductPerformance();
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch product performance';
      setError(message);
      console.error('Product performance error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getSalesTrends = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.getSalesTrends();
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch sales trends';
      setError(message);
      console.error('Sales trends error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getShippingMetrics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.getShippingMetrics();
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch shipping metrics';
      setError(message);
      console.error('Shipping metrics error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateOrderStatus = useCallback(async (orderId: number, status: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminAPI.updateOrderStatus(orderId, status);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update order status';
      setError(message);
      console.error('Update order status error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    dashboard,
    loading,
    error,
    fetchDashboard,
    getRevenue,
    getCustomerMetrics,
    getProductPerformance,
    getSalesTrends,
    getShippingMetrics,
    updateOrderStatus,
  };
}
