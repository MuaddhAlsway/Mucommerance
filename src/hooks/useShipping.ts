/**
 * React Hook: useShipping
 * Manages shipping-related API calls and state
 */

import { useState, useCallback } from 'react';
import { shippingAPI, ShippingRate, Shipment, TrackingInfo } from '@/services/api';

export function useShipping() {
  const [rates, setRates] = useState<ShippingRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = useCallback(
    async (
      cartItems: any[],
      toZip: string,
      toCity: string,
      toState: string,
      toCountry: string,
      weight?: number
    ) => {
      setLoading(true);
      setError(null);
      try {
        const data = await shippingAPI.getRates(
          cartItems,
          toZip,
          toCity,
          toState,
          toCountry,
          weight
        );
        setRates(data);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch rates';
        setError(message);
        console.error('Shipping rates error:', message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const trackShipment = useCallback(
    async (trackingNumber: string, carrier: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await shippingAPI.trackShipment(trackingNumber, carrier);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to track shipment';
        setError(message);
        console.error('Tracking error:', message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const validateAddress = useCallback(async (address: any) => {
    setLoading(true);
    setError(null);
    try {
      const data = await shippingAPI.validateAddress(address);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to validate address';
      setError(message);
      console.error('Address validation error:', message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    rates,
    loading,
    error,
    fetchRates,
    trackShipment,
    validateAddress,
  };
}
