# Shipping Integration Guide

This guide covers the real shipping integrations built into MU Commerce, including EasyPost, Shippo, and direct carrier APIs.

## Overview

The application now includes production-ready shipping integrations with:
- **EasyPost** (Primary) - Unified API for USPS, UPS, FedEx, DHL, OnTrac
- **Shippo** (Backup) - Alternative carrier integration
- **Direct Carrier APIs** - FedEx, UPS, USPS native integrations
- **Mock Rates** - Fallback for testing/development

## Setup Instructions

### 1. Choose Your Shipping Provider

#### Option A: EasyPost (Recommended)
EasyPost is the simplest to set up and supports the most carriers.

1. **Create Account**: https://www.easypost.com/signup
2. **Get Test API Key**: Dashboard → API Keys → Copy Test Key
3. **Update `.env`**:
   ```
   EASYPOST_API_KEY=test_pk_xxxxxxxxxxxxxxxxxxxxxxxx
   ```
4. **Shipping Origin**:
   ```
   SHIPPING_ORIGIN_ZIP=10001
   SHIPPING_ORIGIN_COUNTRY=US
   ```

#### Option B: Shippo (Alternative)
Shippo has a generous free tier and excellent UI.

1. **Create Account**: https://goshippo.com/signup
2. **Get API Token**: Settings → API Tokens
3. **Update `.env`**:
   ```
   SHIPPO_API_TOKEN=shippo_test_xxxxxxxxxxxxxxxxxxxxxxxx
   ```

#### Option C: Direct Carrier APIs
For direct integration with carriers:

**USPS**:
```
USPS_ACCOUNT_ID=your_usps_account_id
```

**UPS**:
```
UPS_ACCOUNT_NUMBER=your_ups_account
UPS_ACCESS_KEY=your_ups_access_key
UPS_PASSWORD=your_ups_password
```

**FedEx**:
```
FEDEX_ACCOUNT_NUMBER=your_fedex_account
FEDEX_METER_NUMBER=your_fedex_meter
FEDEX_KEY=your_fedex_key
FEDEX_PASSWORD=your_fedex_password
```

### 2. Install Dependencies

The application includes updated `package.json` with shipping dependencies:

```bash
npm install
```

This installs:
- `easypost` - EasyPost SDK
- `shippo` - Shippo SDK  
- `node-fetch` - HTTP requests

### 3. Database Schema

Three new tables are automatically created:

**`shipments`** - Stores shipment records
```sql
id, orderId, orderNumber, status, carrier, service, 
trackingNumber, labelUrl, estimatedDelivery, actualDelivery, 
weight, createdAt, updatedAt
```

**`tracking_events`** - Stores tracking history
```sql
id, shipmentId, timestamp, status, location, details, createdAt
```

**`addresses`** - Stores customer shipping addresses
```sql
id, userId, name, street1, street2, city, state, zip, 
country, isDefault, createdAt
```

## API Endpoints

### Get Shipping Rates

**Endpoint**: `POST /api/shipping/rates`

**Request**:
```json
{
  "cartItems": [
    {
      "product": { "id": 1, "name": "Blazer", "price": 485 },
      "quantity": 1,
      "size": "M",
      "color": "#111111"
    }
  ],
  "toZip": "90210",
  "toCity": "Beverly Hills",
  "toState": "CA",
  "toCountry": "US",
  "weight": 32
}
```

**Response**:
```json
[
  {
    "id": "rate_123",
    "carrier": "USPS",
    "service": "Priority Mail",
    "estimatedDays": "2-3",
    "price": 8.99,
    "description": "USPS - Priority Mail",
    "zone": "domestic"
  },
  {
    "id": "rate_456",
    "carrier": "UPS",
    "service": "Ground",
    "estimatedDays": "3-5",
    "price": 12.50,
    "description": "UPS - Ground",
    "zone": "domestic"
  }
]
```

### Validate Address

**Endpoint**: `POST /api/shipping/validate-address`

**Request**:
```json
{
  "address": {
    "street1": "123 Main St",
    "street2": "Apt 4B",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "US"
  }
}
```

**Response**:
```json
{
  "valid": true,
  "address": { /* validated address object */ }
}
```

### Create Shipment Label

**Endpoint**: `POST /api/shipping/create-label`

**Headers**: `Authorization: Bearer {token}`

**Request**:
```json
{
  "orderId": 1,
  "carrier": "USPS",
  "service": "Priority Mail",
  "toAddress": {
    "name": "Jane Doe",
    "street1": "123 Madison Ave",
    "street2": "Apt 4B",
    "city": "New York",
    "state": "NY",
    "zip": "10001",
    "country": "US"
  },
  "weight": 32
}
```

**Response**:
```json
{
  "id": "ship_123",
  "orderId": 1,
  "orderNumber": "#MU-12345",
  "status": "purchased",
  "carrier": "USPS",
  "service": "Priority Mail",
  "trackingNumber": "9400111899223456789012",
  "labelUrl": "https://example.com/labels/ship_123.pdf",
  "estimatedDelivery": "2026-07-15T00:00:00.000Z"
}
```

### Track Shipment

**Endpoint**: `GET /api/shipping/track/:trackingNumber?carrier=USPS`

**Response**:
```json
{
  "trackingNumber": "9400111899223456789012",
  "carrier": "USPS",
  "status": "in_transit",
  "currentLocation": "Distribution Center, Memphis, TN",
  "estimatedDelivery": "2026-07-15T00:00:00.000Z",
  "events": [
    {
      "timestamp": "2026-07-12T10:30:00Z",
      "status": "picked_up",
      "location": "New York, NY"
    }
  ]
}
```

### Get Order Shipment

**Endpoint**: `GET /api/orders/:orderId/shipment`

**Headers**: `Authorization: Bearer {token}`

**Response**: Full shipment record with tracking events

### Address Management

#### Save Address
**POST** `/api/addresses`
- Required: `name`, `street1`, `city`, `state`, `zip`
- Optional: `street2`, `country`, `isDefault`

#### Get Addresses
**GET** `/api/addresses`
- Returns all user addresses

#### Delete Address
**DELETE** `/api/addresses/:addressId`

## Frontend Integration

### ShippingMethodsPage Component

The existing `ShippingMethodsPage` component will be updated to call the real shipping rates:

```typescript
const response = await fetch('/api/shipping/rates', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    cartItems: cart,
    toZip: shippingAddress.zip,
    toCity: shippingAddress.city,
    toState: shippingAddress.state,
    toCountry: shippingAddress.country
  })
});
```

### Address Form Component

New component for address management:

```typescript
// Save address
const response = await fetch('/api/addresses', {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(addressData)
});

// Get user addresses
const response = await fetch('/api/addresses', {
  headers: { 'Authorization': `Bearer ${token}` }
});
```

## Testing & Development

### Mock Rates (No API Keys Needed)

The system will automatically use mock rates when:
1. No API key is configured
2. API key is set to `test_key` placeholder value
3. API calls fail

Mock rates include:
- **Domestic**: USPS Priority, Express; UPS Ground, 2-Day; FedEx Ground, Overnight
- **International**: USPS International, FedEx Priority, UPS Express

### Test API Keys

For safe testing without real charges:

**EasyPost Test Mode**:
- Account type: "test"
- No real shipments or charges
- Create shipments with test addresses

**Shippo Test Mode**:
- Automatically enabled for test API tokens
- Free tier includes 100 test transactions/month

## Production Deployment

### Cloudflare Workers Setup

1. **Install Wrangler**:
   ```bash
   npm install -g wrangler
   ```

2. **Update Environment Variables** in `wrangler.toml`:
   ```toml
   [env.production]
   vars = { EASYPOST_API_KEY = "pk_live_..." }
   
   [[env.production.vars]]
   name = "SHIPPING_ORIGIN_ZIP"
   value = "10001"
   ```

3. **Deploy**:
   ```bash
   wrangler deploy --env production
   ```

### Turso Database

1. **Create Database**:
   ```bash
   turso db create mu-commerce
   ```

2. **Copy Connection String**:
   ```bash
   turso db show mu-commerce --full
   ```

3. **Update Environment**:
   ```
   DATABASE_URL=libsql://...
   ```

### Vercel Frontend

1. **Deploy**:
   ```bash
   vercel deploy --prod
   ```

2. **Set Environment Variables** in Vercel dashboard:
   ```
   VITE_API_URL=https://your-cloudflare-domain.com
   ```

## Carrier-Specific Setup

### USPS
1. Sign up for USPS Web Tools
2. Request account number and password
3. Configure in `.env`:
   ```
   USPS_ACCOUNT_ID=your_id
   ```

### UPS
1. Create UPS Developer account: https://www.ups.com/upsdeveloper
2. Get credentials from dashboard
3. Use "Test" mode initially:
   ```
   UPS_PASSWORD=your_test_password
   ```

### FedEx
1. Enroll in FedEx Ship Manager: https://www.fedex.com/en-us/developer/webservices.html
2. Request API credentials
3. **Important**: Use test endpoint during development

## Troubleshooting

### Rates Not Returning
**Issue**: Empty or null rates response
**Solutions**:
1. Check API key configuration: `echo $EASYPOST_API_KEY`
2. Verify address data (ZIP, country required)
3. Check backend logs: `npm run server` output
4. Use mock rates for testing

### Label Creation Fails
**Issue**: Error when creating shipment label
**Solutions**:
1. Verify carrier API is live (not in test mode)
2. Check weight is set (default 32 oz = 2 lbs)
3. Validate "to" address with `/api/shipping/validate-address`
4. Confirm enough account balance/credits

### Tracking Not Working
**Issue**: Tracking returns "unknown" status
**Solutions**:
1. Wait 24-48 hours after shipment (carriers delay updates)
2. Verify tracking number is correct
3. Ensure carrier parameter matches label carrier
4. Check carrier website directly for comparison

## Webhook Handling

### Stripe Webhook
Already configured to handle `checkout.session.completed` event and send order confirmation email.

### Carrier Webhooks (Future)
Webhooks can be configured for automatic tracking updates:

```javascript
// Example: EasyPost Webhook Handler
app.post('/api/webhooks/easypost', async (req, res) => {
  const { result } = req.body;
  
  if (result.tracker) {
    const { tracking_code, status, estimated_delivery_date } = result.tracker;
    // Update tracking_events table
  }
  
  res.json({ ok: true });
});
```

## Performance Optimization

### Rate Caching
Consider caching rates for same zip/weight combinations:

```javascript
const rateCache = new Map();
const cacheKey = `${toZip}-${weight}`;

if (rateCache.has(cacheKey)) {
  return rateCache.get(cacheKey);
}

const rates = await getShippingRates(...);
rateCache.set(cacheKey, rates); // 1 hour TTL

return rates;
```

### Batch Label Creation
For bulk orders:

```javascript
const shipmentPromises = orders.map(order =>
  createShipment(order.details)
);
const shipments = await Promise.all(shipmentPromises);
```

## Support & Resources

- **EasyPost Docs**: https://www.easypost.com/api
- **Shippo Docs**: https://goshippo.com/docs/
- **Stripe Docs**: https://stripe.com/docs
- **Cloudflare Workers**: https://developers.cloudflare.com/workers/
- **Turso**: https://docs.turso.tech/

---

**Last Updated**: July 2026
**Version**: 1.0.0
