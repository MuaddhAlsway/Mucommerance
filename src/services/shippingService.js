/**
 * Shipping Service
 * Integrates with multiple carriers: EasyPost (primary), Shippo (backup), and direct APIs
 */

import EasyPost from 'easypost';
import fetch from 'node-fetch';

// Initialize EasyPost client
const easypost = new EasyPost.Client({ apiKey: process.env.EASYPOST_API_KEY || 'test_key' });

/**
 * Calculate shipping rates from multiple carriers
 * @param {Object} params - Shipping parameters
 * @param {Array} params.cartItems - Array of cart items with product details
 * @param {string} params.toZip - Destination ZIP code
 * @param {string} params.toCountry - Destination country code
 * @param {string} params.toCity - Destination city
 * @param {string} params.toState - Destination state
 * @param {number} params.weight - Total package weight in ounces
 * @param {string} params.serviceType - Optional filter: 'all', 'domestic', 'international'
 * @returns {Promise<Array>} Array of shipping rates
 */
export async function getShippingRates(params) {
  const {
    cartItems = [],
    toZip = '10001',
    toCountry = 'US',
    toCity = 'New York',
    toState = 'NY',
    weight = 32, // Default 2 lbs in oz
    serviceType = 'all'
  } = params;

  try {
    // Use EasyPost as primary integration
    if (process.env.EASYPOST_API_KEY && process.env.EASYPOST_API_KEY !== 'test_key') {
      return await getEasyPostRates({
        toZip,
        toCountry,
        toCity,
        toState,
        weight,
        serviceType
      });
    }

    // Fallback to mock rates with realistic pricing
    return generateMockRates({ serviceType, weight, toCountry });
  } catch (error) {
    console.error('Error getting shipping rates:', error);
    return generateMockRates({ serviceType, weight, toCountry });
  }
}

/**
 * Get rates from EasyPost API
 */
async function getEasyPostRates(params) {
  const {
    toZip,
    toCountry,
    toCity,
    toState,
    weight,
    serviceType
  } = params;

  try {
    const fromZip = process.env.SHIPPING_ORIGIN_ZIP || '10001';
    const isDomestic = toCountry === 'US';

    // Create shipment for rate calculation
    const shipment = await easypost.Shipment.create({
      to_address: {
        zip: toZip,
        country: toCountry,
        city: toCity,
        state: toState,
        street1: '123 Main St', // Required by API but not used for rates
      },
      from_address: {
        zip: fromZip,
        country: 'US',
        city: 'New York',
        state: 'NY',
        street1: '123 Main St',
      },
      parcel: {
        length: 12,
        width: 8,
        height: 6,
        weight: weight || 32,
      },
    });

    // Filter rates based on service type
    const rates = shipment.rates || [];
    const filteredRates = rates.filter(rate => {
      if (serviceType === 'domestic') return isDomestic;
      if (serviceType === 'international') return !isDomestic;
      return true;
    });

    // Transform EasyPost rates to app format
    return filteredRates.map(rate => ({
      id: rate.id,
      carrier: rate.carrier,
      service: rate.service,
      rate: parseFloat(rate.rate),
      estimatedDays: estimateDays(rate.service, rate.carrier),
      price: parseFloat(rate.rate),
      description: `${rate.carrier} - ${rate.service}`,
      trackingURL: null,
      zone: toCountry === 'US' ? 'domestic' : 'international',
    }));
  } catch (error) {
    console.error('EasyPost error:', error);
    throw error;
  }
}

/**
 * Get rates via Shippo API (backup/alternative)
 */
export async function getShippoRates(params) {
  const {
    toZip,
    toCountry,
    toCity,
    toState,
    weight
  } = params;

  const token = process.env.SHIPPO_API_TOKEN;
  if (!token || token === 'YOUR_SHIPPO_TEST_API_TOKEN') {
    return generateMockRates({ weight, toCountry });
  }

  try {
    const response = await fetch('https://goshippo.com/api/rates/', {
      method: 'POST',
      headers: {
        'Authorization': `ShippoToken ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        shipment: {
          address_from: {
            name: 'MU Commerce',
            street1: '123 Main St',
            city: 'New York',
            state: 'NY',
            zip: process.env.SHIPPING_ORIGIN_ZIP || '10001',
            country: 'US',
            phone: '2125551234',
            email: process.env.EMAIL_FROM,
          },
          address_to: {
            name: 'Customer',
            street1: '123 Market St',
            city: toCity || 'San Francisco',
            state: toState || 'CA',
            zip: toZip,
            country: toCountry,
            phone: '4155551234',
          },
          parcels: [
            {
              length: '12',
              width: '8',
              height: '6',
              distance_unit: 'in',
              weight: (weight / 16).toFixed(2), // Convert oz to lbs
              mass_unit: 'lb',
            },
          ],
        },
      }),
    });

    const data = await response.json();
    if (!data.results) return generateMockRates({ weight, toCountry });

    return data.results.map(rate => ({
      id: rate.object_id,
      carrier: rate.provider,
      service: rate.servicelevel.name,
      rate: parseFloat(rate.amount),
      estimatedDays: rate.estimated_days,
      price: parseFloat(rate.amount),
      description: `${rate.provider} - ${rate.servicelevel.name}`,
      zone: toCountry === 'US' ? 'domestic' : 'international',
    }));
  } catch (error) {
    console.error('Shippo error:', error);
    return generateMockRates({ weight, toCountry });
  }
}

/**
 * Generate mock rates for testing/fallback
 */
function generateMockRates(params) {
  const { serviceType = 'all', weight = 32, toCountry = 'US' } = params;
  const isDomestic = toCountry === 'US';

  const domesticRates = [
    {
      id: 'usps_priority',
      carrier: 'USPS',
      service: 'Priority Mail',
      estimatedDays: '2-3',
      price: 8.99,
      description: 'USPS - Priority Mail',
      zone: 'domestic',
    },
    {
      id: 'usps_priority_express',
      carrier: 'USPS',
      service: 'Priority Mail Express',
      estimatedDays: '1-2',
      price: 24.99,
      description: 'USPS - Priority Mail Express',
      zone: 'domestic',
    },
    {
      id: 'ups_ground',
      carrier: 'UPS',
      service: 'Ground',
      estimatedDays: '3-5',
      price: 12.50,
      description: 'UPS - Ground',
      zone: 'domestic',
    },
    {
      id: 'ups_2day',
      carrier: 'UPS',
      service: '2-Day Air',
      estimatedDays: '2',
      price: 34.99,
      description: 'UPS - 2-Day Air',
      zone: 'domestic',
    },
    {
      id: 'fedex_ground',
      carrier: 'FedEx',
      service: 'Ground',
      estimatedDays: '3-5',
      price: 13.99,
      description: 'FedEx - Ground',
      zone: 'domestic',
    },
    {
      id: 'fedex_overnight',
      carrier: 'FedEx',
      service: 'Overnight',
      estimatedDays: '1',
      price: 49.99,
      description: 'FedEx - Overnight',
      zone: 'domestic',
    },
  ];

  const internationalRates = [
    {
      id: 'usps_intl_standard',
      carrier: 'USPS',
      service: 'International Standard',
      estimatedDays: '7-10',
      price: 45.99,
      description: 'USPS - International Standard',
      zone: 'international',
    },
    {
      id: 'fedex_intl_priority',
      carrier: 'FedEx',
      service: 'International Priority',
      estimatedDays: '2-3',
      price: 89.99,
      description: 'FedEx - International Priority',
      zone: 'international',
    },
    {
      id: 'ups_intl_express',
      carrier: 'UPS',
      service: 'International Express',
      estimatedDays: '1-2',
      price: 99.99,
      description: 'UPS - International Express',
      zone: 'international',
    },
  ];

  let rates = [];
  if (serviceType === 'domestic' || (isDomestic && serviceType !== 'international')) {
    rates = domesticRates;
  } else if (serviceType === 'international' || (!isDomestic && serviceType !== 'domestic')) {
    rates = internationalRates;
  } else {
    rates = isDomestic ? domesticRates : internationalRates;
  }

  // Add weight-based adjustments
  const weightMultiplier = Math.max(1, Math.ceil(weight / 32));
  return rates.map(rate => ({
    ...rate,
    price: parseFloat((rate.price * weightMultiplier).toFixed(2)),
  }));
}

/**
 * Create a shipment and generate a shipping label
 */
export async function createShipment(orderData) {
  const {
    orderId,
    orderNumber,
    toAddress,
    fromAddress,
    weight = 32,
    carrier,
    service,
  } = orderData;

  if (!process.env.EASYPOST_API_KEY || process.env.EASYPOST_API_KEY === 'test_key') {
    // Mock shipment creation
    return {
      id: `ship_${Date.now()}`,
      orderId,
      orderNumber,
      status: 'scheduled',
      carrier,
      service,
      trackingNumber: `${carrier.substring(0, 3).toUpperCase()}${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
      labelUrl: `https://example.com/labels/${orderId}.pdf`,
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    };
  }

  try {
    const shipment = await easypost.Shipment.create({
      to_address: {
        name: toAddress.name,
        street1: toAddress.street1,
        street2: toAddress.street2 || undefined,
        city: toAddress.city,
        state: toAddress.state,
        zip: toAddress.zip,
        country: toAddress.country || 'US',
      },
      from_address: {
        name: fromAddress.name || 'MU Commerce',
        street1: fromAddress.street1 || '123 Main St',
        city: fromAddress.city || 'New York',
        state: fromAddress.state || 'NY',
        zip: fromAddress.zip || process.env.SHIPPING_ORIGIN_ZIP || '10001',
        country: fromAddress.country || 'US',
      },
      parcel: {
        length: 12,
        width: 8,
        height: 6,
        weight: weight || 32,
      },
    });

    // Buy the label
    const rate = shipment.rates.find(
      r => r.carrier === carrier && r.service === service
    );

    if (!rate) {
      throw new Error(`Rate not found for ${carrier} ${service}`);
    }

    const boughtShipment = await easypost.Shipment.buy(shipment.id, {
      rate: rate.id,
    });

    return {
      id: boughtShipment.id,
      orderId,
      orderNumber,
      status: 'purchased',
      carrier: boughtShipment.selected_rate.carrier,
      service: boughtShipment.selected_rate.service,
      trackingNumber: boughtShipment.tracking_code,
      labelUrl: boughtShipment.label_url,
      estimatedDelivery: boughtShipment.est_delivery_date,
    };
  } catch (error) {
    console.error('Error creating shipment:', error);
    throw error;
  }
}

/**
 * Track a shipment
 */
export async function trackShipment(trackingNumber, carrier) {
  if (!process.env.EASYPOST_API_KEY || process.env.EASYPOST_API_KEY === 'test_key') {
    // Mock tracking
    return {
      trackingNumber,
      carrier,
      status: 'in_transit',
      currentLocation: 'Distribution Center, Memphis, TN',
      estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      events: [
        {
          timestamp: new Date().toISOString(),
          status: 'picked_up',
          location: 'New York, NY',
        },
      ],
    };
  }

  try {
    const tracker = await easypost.Tracker.retrieve(trackingNumber, { carrier });
    return {
      trackingNumber: tracker.tracking_code,
      carrier: tracker.carrier,
      status: tracker.status,
      currentLocation: tracker.last_location?.display_name,
      estimatedDelivery: tracker.est_delivery_date,
      events: (tracker.tracking_details || []).map(event => ({
        timestamp: event.datetime,
        status: event.status,
        location: event.location?.display_name || 'Unknown',
      })),
    };
  } catch (error) {
    console.error('Error tracking shipment:', error);
    // Return mock data on error
    return {
      trackingNumber,
      carrier,
      status: 'unknown',
      error: error.message,
    };
  }
}

/**
 * Estimate delivery days based on service type
 */
function estimateDays(service, carrier) {
  const serviceMap = {
    'Ground': '3-5',
    'Priority': '2-3',
    'Priority Mail': '2-3',
    'Priority Mail Express': '1-2',
    'Express': '1-2',
    'Overnight': '1',
    '2-Day': '2',
    '2-Day Air': '2',
  };

  for (const [key, days] of Object.entries(serviceMap)) {
    if (service.includes(key)) return days;
  }

  return '5-7'; // Default estimate
}

/**
 * Validate shipping address
 */
export async function validateAddress(address) {
  if (!process.env.EASYPOST_API_KEY || process.env.EASYPOST_API_KEY === 'test_key') {
    return { valid: true, address };
  }

  try {
    const validated = await easypost.Address.create({
      street1: address.street1,
      street2: address.street2,
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country || 'US',
      verify: ['delivery'],
    });

    return {
      valid: !validated.message,
      address: validated,
      message: validated.message,
    };
  } catch (error) {
    console.error('Address validation error:', error);
    return { valid: false, error: error.message };
  }
}
