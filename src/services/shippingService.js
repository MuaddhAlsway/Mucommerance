/**
 * Shipping Service — Real Shippo API Integration
 * Uses Shippo REST API for rates, labels, tracking, and address validation
 */

const SHIPPO_BASE = 'https://api.goshippo.com';

const DEFAULT_ORIGIN = {
  name: 'MU Commerce',
  street1: '123 Main St',
  city: 'New York',
  state: 'NY',
  zip: '10001',
  country: 'US',
};

const CARRIER_ACCOUNTS = {
  usps: 'usps',
  ups: 'ups',
  fedex: 'fedex',
};

function getApiKey() {
  return typeof SHIPPO_API_KEY !== 'undefined' ? SHIPPO_API_KEY : null;
}

function shippoHeaders(apiKey) {
  return {
    'Authorization': `ShippoToken ${apiKey}`,
    'Content-Type': 'application/json',
  };
}

/**
 * Calculate real shipping rates via Shippo
 */
export async function getShippingRates(params, apiKey, aramexCredentials = null) {
  const {
    cartItems = [],
    toZip = '10001',
    toCountry = 'US',
    toCity = 'New York',
    toState = 'NY',
    weight = 32,
    street1,
  } = params;

  const totalWeightOz = cartItems.reduce((sum, item) => {
    const itemWeight = item.weight || 16;
    return sum + itemWeight * (item.quantity || 1);
  }, 0);
  const weightLbs = Math.max(0.5, (totalWeightOz || weight) / 16);

  const origin = {
    street1: DEFAULT_ORIGIN.street1,
    city: DEFAULT_ORIGIN.city,
    state: DEFAULT_ORIGIN.state,
    zip: DEFAULT_ORIGIN.zip,
    country: DEFAULT_ORIGIN.country,
  };

  const destination = {
    street1: street1 || '456 Customer Ave',
    city: toCity,
    state: toState,
    zip: toZip,
    country: toCountry,
  };

  const [shippoResult, aramexRates] = await Promise.all([
    apiKey
      ? getShippoRatesInternal({ cartItems, toZip, toCountry, toCity, toState, weight, street1 }, apiKey)
      : Promise.resolve({ rates: generateFallbackRates({ weight, toCountry }) }),
    getAramexRates(origin, destination, weightLbs, aramexCredentials),
  ]);

  const finalAramexRates = aramexRates.length > 0
    ? aramexRates
    : generateFallbackRates({ weight: weightLbs, toCountry }).filter(r => r.provider === 'Aramex');

  const allRates = [...(shippoResult.rates || []), ...finalAramexRates];
  return { rates: allRates, error: shippoResult.error || null };
}

async function getShippoRatesInternal(params, apiKey) {
  const {
    cartItems = [],
    toZip = '10001',
    toCountry = 'US',
    toCity = 'New York',
    toState = 'NY',
    weight = 32,
    street1,
  } = params;

  if (!apiKey) {
    return { rates: generateFallbackRates({ weight, toCountry }), source: 'fallback' };
  }

  try {
    const totalWeightOz = cartItems.reduce((sum, item) => {
      const itemWeight = item.weight || 16;
      return sum + itemWeight * (item.quantity || 1);
    }, 0);
    const weightLbs = Math.max(0.5, (totalWeightOz || weight) / 16);

    const shipmentBody = {
      address_from: {
        name: DEFAULT_ORIGIN.name,
        street1: DEFAULT_ORIGIN.street1,
        city: DEFAULT_ORIGIN.city,
        state: DEFAULT_ORIGIN.state,
        zip: DEFAULT_ORIGIN.zip,
        country: DEFAULT_ORIGIN.country,
      },
      address_to: {
        name: 'Customer',
        street1: street1 || '456 Customer Ave',
        city: toCity,
        state: toState,
        zip: toZip,
        country: toCountry,
      },
      parcels: [{
        length: 12,
        width: 10,
        height: 4,
        weight: weightLbs,
        mass_unit: 'lb',
        distance_unit: 'in',
      }],
      async: false,
    };

    const res = await fetch(`${SHIPPO_BASE}/shipments/`, {
      method: 'POST',
      headers: shippoHeaders(apiKey),
      body: JSON.stringify(shipmentBody),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Shippo shipment error:', res.status, err);
      return { rates: generateFallbackRates({ weight, toCountry }), error: `Shippo API ${res.status}: ${err}` };
    }

    const shipment = await res.json();
    console.log('Shippo shipment status:', shipment.status, 'rates count:', (shipment.rates || []).length);
    const rates = (shipment.rates || [])
      .map(r => ({
        id: r.object_id,
        shippoRateId: r.object_id,
        carrier: r.carrier || r.provider || 'Unknown',
        service: r.servicelevel?.name || r.servicelevel?.token || 'Standard',
        serviceLevel: r.servicelevel?.token || 'standard',
        estimatedDays: r.estimated_days || null,
        estimatedDelivery: r.estimated_delivery_date || calculateDeliveryDate(r.estimated_days),
        price: parseFloat(r.amount),
        currency: r.currency || 'USD',
        amount: parseFloat(r.amount),
        durationTerms: r.duration_terms || null,
        zone: toCountry === 'US' ? 'domestic' : 'international',
        provider: r.provider || r.carrier || 'Unknown',
        terms: r.terms || null,
      }));

    if (rates.length === 0) {
      return { rates: generateFallbackRates({ weight, toCountry }), error: 'No successful Shippo rates' };
    }

    return { rates };
  } catch (error) {
    console.error('Shippo API error:', error);
    return { rates: generateFallbackRates({ weight, toCountry }), error: String(error) };
  }
}

/**
 * Get rates via Shippo API (compatibility wrapper)
 */
export async function getShippoRates(params, apiKey, aramexCredentials = null) {
  return getShippingRates(params, apiKey, aramexCredentials);
}

/**
 * Create a shipping label via Shippo transaction
 */
export async function createShipment(orderData, apiKey) {
  const {
    orderId, orderNumber, toAddress, fromAddress,
    carrier, service, weight, rateId,
  } = orderData;

  if (!apiKey) {
    return createMockShipment(orderData);
  }

  try {
    const rate = await fetch(`${SHIPPO_BASE}/rates/${rateId}/`, {
      method: 'GET',
      headers: shippoHeaders(apiKey),
    });

    if (!rate.ok) {
      console.error('Failed to fetch rate:', await rate.text());
      return createMockShipment(orderData);
    }

    const transactionBody = {
      rate: rateId,
      label_file_type: 'PDF',
      async: false,
    };

    const res = await fetch(`${SHIPPO_BASE}/transactions/`, {
      method: 'POST',
      headers: shippoHeaders(apiKey),
      body: JSON.stringify(transactionBody),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Shippo transaction error:', err);
      return createMockShipment(orderData);
    }

    const transaction = await res.json();

    if (transaction.status === 'SUCCESS') {
      return {
        id: transaction.object_id,
        orderId,
        orderNumber,
        status: 'pending',
        carrier: transaction.rate?.provider || carrier || 'Unknown',
        service: transaction.rate?.servicelevel?.name || service || 'Standard',
        trackingNumber: transaction.tracking_number || null,
        labelUrl: transaction.label_url || null,
        eta: transaction.rate?.estimated_delivery_date || calculateDeliveryDate(transaction.rate?.estimated_days),
        estimatedDelivery: transaction.rate?.estimated_delivery_date || calculateDeliveryDate(transaction.rate?.estimated_days),
        cost: transaction.rate?.amount || 0,
        currency: transaction.rate?.currency || 'USD',
        fromAddress: transaction.address_from,
        toAddress: transaction.address_to,
      };
    }

    console.error('Shippo transaction failed:', transaction.messages);
    return createMockShipment(orderData);
  } catch (error) {
    console.error('Shippo createShipment error:', error);
    return createMockShipment(orderData);
  }
}

/**
 * Track a shipment via Shippo
 */
export async function trackShipment(trackingNumber, carrier, apiKey, aramexCredentials = null) {
  if (!trackingNumber) {
    return {
      trackingNumber,
      carrier,
      status: 'unknown',
      currentLocation: null,
      estimatedDelivery: null,
      events: [],
    };
  }

  const isAramex = (carrier || '').toLowerCase().includes('aramex');

  if (isAramex && aramexCredentials) {
    return trackWithAramex([trackingNumber], aramexCredentials);
  }

  if (!apiKey) {
    return {
      trackingNumber,
      carrier,
      status: 'unknown',
      currentLocation: null,
      estimatedDelivery: null,
      events: [],
    };
  }

  try {
    const carrierSlug = normalizeCarrierSlug(carrier);
    const res = await fetch(`${SHIPPO_BASE}/tracks/${carrierSlug}/${trackingNumber}/`, {
      method: 'GET',
      headers: shippoHeaders(apiKey),
    });

    if (!res.ok) {
      return {
        trackingNumber,
        carrier,
        status: 'unknown',
        currentLocation: null,
        estimatedDelivery: null,
        events: [],
      };
    }

    const track = await res.json();
    return {
      trackingNumber: track.tracking_number || trackingNumber,
      carrier: track.carrier || carrier,
      status: mapShippoStatus(track.status),
      currentLocation: track.location || null,
      estimatedDelivery: track.eta || null,
      originalStatus: track.status,
      events: (track.tracking_history || []).map(evt => ({
        timestamp: evt.status_date || evt.timestamp,
        status: evt.status || 'unknown',
        location: evt.location || null,
        details: evt.message || null,
      })),
    };
  } catch (error) {
    console.error('Shippo tracking error:', error);
    return {
      trackingNumber,
      carrier,
      status: 'unknown',
      currentLocation: null,
      estimatedDelivery: null,
      events: [],
    };
  }
}

/**
 * Validate shipping address via Shippo
 */
export async function validateAddress(address, apiKey) {
  if (!apiKey) {
    return { valid: true, address, message: 'Address validation skipped (no API key)' };
  }

  try {
    const res = await fetch(`${SHIPPO_BASE}/addresses/`, {
      method: 'POST',
      headers: shippoHeaders(apiKey),
      body: JSON.stringify({
        name: address.name || 'Customer',
        street1: address.street1 || address.street || '',
        street2: address.street2 || '',
        city: address.city,
        state: address.state,
        zip: address.zip || address.postalCode,
        country: address.country || 'US',
      }),
    });

    if (!res.ok) {
      return { valid: false, address, message: 'Address validation failed' };
    }

    const result = await res.json();
    return {
      valid: result.validation_results?.is_valid !== false,
      address: {
        ...address,
        shippoId: result.object_id,
        validated: true,
      },
      validation: result.validation_results,
      messages: result.messages || [],
    };
  } catch (error) {
    console.error('Shippo address validation error:', error);
    return { valid: true, address, message: 'Address validation skipped (API error)' };
  }
}

/**
 * Create a draft shipment (for checkout rate calculation without label purchase)
 */
export async function createDraftShipment(params, apiKey) {
  const {
    toZip, toCity, toState, toCountry, weight, street1,
    items = [],
  } = params;

  if (!apiKey) {
    return null;
  }

  try {
    const totalWeightOz = items.reduce((sum, item) => {
      const itemWeight = item.weight || 16;
      return sum + itemWeight * (item.quantity || 1);
    }, 0);
    const weightLbs = Math.max(0.5, (totalWeightOz || weight) / 16);

    const res = await fetch(`${SHIPPO_BASE}/shipments/`, {
      method: 'POST',
      headers: shippoHeaders(apiKey),
      body: JSON.stringify({
        address_from: {
          name: DEFAULT_ORIGIN.name,
          street1: DEFAULT_ORIGIN.street1,
          city: DEFAULT_ORIGIN.city,
          state: DEFAULT_ORIGIN.state,
          zip: DEFAULT_ORIGIN.zip,
          country: DEFAULT_ORIGIN.country,
        },
        address_to: {
          name: 'Customer',
          street1: street1 || '456 Customer Ave',
          city: toCity,
          state: toState,
          zip: toZip,
          country: toCountry,
        },
        parcels: [{
          length: 12,
          width: 10,
          height: 4,
          weight: weightLbs,
          mass_unit: 'lb',
          distance_unit: 'in',
        }],
        async: false,
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return {
      shipmentId: data.object_id,
      rates: (data.rates || []).filter(r => r.status === 'SUCCESS'),
    };
  } catch {
    return null;
  }
}

// ─── Aramex SOAP Tracking ─────────────────────────────────────────────────────

const ARAMEX_TRACKING_URL = 'http://ws.aramex.net/shippingapi/tracking/service_1_0.svc';

function buildAramexTrackSoap(waybillNumbers, credentials) {
  const {
    userName, password, version, accountNumber, accountPin, accountEntity, accountCountryCode,
  } = credentials;
  const shipmentsXml = waybillNumbers.map(w => `<soap:ArrayOfstring><soap:string>${escapeXml(w)}</soap:string></soap:ArrayOfstring>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:tns="http://ws.aramex.net/ShippingAPI/v1/"
  xmlns:arr="http://schemas.microsoft.com/2003/10/Serialization/Arrays">
  <soap:Body>
    <tns:ShipmentTrackingRequest>
      <tns:ClientInfo>
        <tns:UserName>${escapeXml(userName)}</tns:UserName>
        <tns:Password>${escapeXml(password)}</tns:Password>
        <tns:Version>${escapeXml(version || 'v1.0')}</tns:Version>
        <tns:AccountNumber>${escapeXml(accountNumber)}</tns:AccountNumber>
        <tns:AccountPin>${escapeXml(accountPin)}</tns:AccountPin>
        <tns:AccountEntity>${escapeXml(accountEntity)}</tns:AccountEntity>
        <tns:AccountCountryCode>${escapeXml(accountCountryCode)}</tns:AccountCountryCode>
      </tns:ClientInfo>
      <tns:Transaction>
        <tns:Reference1>mu-commerce-track</tns:Reference1>
        <tns:Reference2></tns:Reference2>
        <tns:Reference3></tns:Reference3>
        <tns:Reference4></tns:Reference4>
        <tns:Reference5></tns:Reference5>
      </tns:Transaction>
      <tns:Shipments>
        ${waybillNumbers.map(w => `<tns:string>${escapeXml(w)}</tns:string>`).join('\n        ')}
      </tns:Shipments>
      <tns:GetLastTrackingUpdateOnly>false</tns:GetLastTrackingUpdateOnly>
    </tns:ShipmentTrackingRequest>
  </soap:Body>
</soap:Envelope>`;
}

function escapeXml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function extractXmlTag(xml, tag) {
  const regex = new RegExp(`<[^:]*:${tag}[^>]*>([^<]*)<\\/[^:]*:${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}

function extractXmlTagCdata(xml, tag) {
  const regex = new RegExp(`<[^:]*:${tag}[^>]*>([\\s\\S]*?)<\\/[^:]*:${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}

function parseAramexTrackResponse(xml) {
  const hasErrors = extractXmlTag(xml, 'HasErrors');
  if (hasErrors === 'true') {
    const msg = extractXmlTag(xml, 'Message') || 'Aramex returned an error';
    return { error: msg, events: [] };
  }

  const events = [];
  const resultBlocks = xml.split(/<[^:]*:TrackingResult[^>]*>/i).slice(1);

  for (const block of resultBlocks) {
    const waybill = extractXmlTag(block, 'WaybillNumber');
    const code = extractXmlTag(block, 'UpdateCode');
    const description = extractXmlTag(block, 'UpdateDescription');
    const dateTime = extractXmlTag(block, 'UpdateDateTime');
    const location = extractXmlTag(block, 'UpdateLocation');
    const comments = extractXmlTag(block, 'Comments');
    const problemCode = extractXmlTag(block, 'ProblemCode');

    if (description || code) {
      events.push({
        timestamp: dateTime || new Date().toISOString(),
        status: mapAramexStatus(code, description),
        location: location || null,
        details: [description, comments].filter(Boolean).join(' | '),
        code,
        problemCode,
      });
    }
  }

  events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  let status = 'unknown';
  let currentLocation = null;
  if (events.length > 0) {
    status = events[0].status;
    currentLocation = events[0].location;
  }

  return {
    trackingNumber: extractXmlTag(xml, 'WaybillNumber') || events[0]?.code || null,
    carrier: 'Aramex',
    status,
    currentLocation,
    estimatedDelivery: null,
    events,
  };
}

function mapAramexStatus(code, description) {
  const c = (code || '').toLowerCase();
  const d = (description || '').toLowerCase();
  if (d.includes('delivered') || c === 'dl') return 'delivered';
  if (d.includes('out for delivery') || d.includes('with delivery')) return 'out_for_delivery';
  if (d.includes('in transit') || d.includes('received at') || d.includes('departed')) return 'in_transit';
  if (d.includes('picked up') || d.includes('collected')) return 'picked_up';
  if (d.includes('hold') || d.includes('customs')) return 'in_transit';
  if (d.includes('created') || d.includes('registered') || d.includes('shipment alert')) return 'pending';
  if (d.includes('return') || d.includes('rtn')) return 'returned';
  if (d.includes('failed') || d.includes('not delivered') || d.includes('unsuccessful')) return 'failed';
  return 'in_transit';
}

export async function trackWithAramex(trackingNumbers, credentials) {
  if (!credentials || !credentials.userName || !trackingNumbers || trackingNumbers.length === 0) {
    return { events: [], error: 'Missing Aramex credentials or tracking numbers' };
  }

  try {
    const xml = buildAramexTrackSoap(trackingNumbers, credentials);
    const res = await fetch(ARAMEX_TRACKING_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'http://ws.aramex.net/ShippingAPI/v1/Service_1_0/TrackShipments',
      },
      body: xml,
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('Aramex SOAP error:', res.status, err);
      return { events: [], error: `Aramex API ${res.status}` };
    }

    const responseXml = await res.text();
    return parseAramexTrackResponse(responseXml);
  } catch (error) {
    console.error('Aramex tracking error:', error);
    return { events: [], error: String(error) };
  }
}

// ─── Aramex Rate Calculator SOAP ─────────────────────────────────────────────

const ARAMEX_RATE_URL = 'http://ws.aramex.net/shippingapi/ratecalculator/service_1_0.svc';

function buildAramexRateSoap(origin, destination, details, credentials) {
  const { userName, password, version, accountNumber, accountPin, accountEntity, accountCountryCode } = credentials;

  return `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:tns="http://ws.dev.aramex.net/ShippingAPI/v1/">
  <soap:Body>
    <tns:RateCalculatorRequest>
      <tns:ClientInfo>
        <tns:UserName>${escapeXml(userName)}</tns:UserName>
        <tns:Password>${escapeXml(password)}</tns:Password>
        <tns:Version>${escapeXml(version || 'v1.0')}</tns:Version>
        <tns:AccountNumber>${escapeXml(accountNumber)}</tns:AccountNumber>
        <tns:AccountPin>${escapeXml(accountPin)}</tns:AccountPin>
        <tns:AccountEntity>${escapeXml(accountEntity)}</tns:AccountEntity>
        <tns:AccountCountryCode>${escapeXml(accountCountryCode)}</tns:AccountCountryCode>
      </tns:ClientInfo>
      <tns:Transaction>
        <tns:Reference1>mu-commerce-rate</tns:Reference1>
        <tns:Reference2></tns:Reference2>
        <tns:Reference3></tns:Reference3>
        <tns:Reference4></tns:Reference4>
        <tns:Reference5></tns:Reference5>
      </tns:Transaction>
      <tns:OriginAddress>
        <tns:Line1>${escapeXml(origin.street1 || '')}</tns:Line1>
        <tns:City>${escapeXml(origin.city || '')}</tns:City>
        <tns:StateOrProvinceCode>${escapeXml(origin.state || '')}</tns:StateOrProvinceCode>
        <tns:PostCode>${escapeXml(origin.zip || '')}</tns:PostCode>
        <tns:CountryCode>${escapeXml(origin.country || 'US')}</tns:CountryCode>
      </tns:OriginAddress>
      <tns:DestinationAddress>
        <tns:Line1>${escapeXml(destination.street1 || '')}</tns:Line1>
        <tns:City>${escapeXml(destination.city || '')}</tns:City>
        <tns:StateOrProvinceCode>${escapeXml(destination.state || '')}</tns:StateOrProvinceCode>
        <tns:PostCode>${escapeXml(destination.zip || '')}</tns:PostCode>
        <tns:CountryCode>${escapeXml(destination.country || 'US')}</tns:CountryCode>
      </tns:DestinationAddress>
      <tns:ShipmentDetails>
        <tns:Dimensions>
          <tns:Length>${details.length || 12}</tns:Length>
          <tns:Width>${details.width || 10}</tns:Width>
          <tns:Height>${details.height || 4}</tns:Height>
          <tns:Unit>in</tns:Unit>
        </tns:Dimensions>
        <tns:ActualWeight>
          <tns:Unit>lb</tns:Unit>
          <tns:Value>${details.weight || 1}</tns:Value>
        </tns:ActualWeight>
        <tns:ChargeableWeight>
          <tns:Unit>lb</tns:Unit>
          <tns:Value>${details.weight || 1}</tns:Value>
        </tns:ChargeableWeight>
        <tns:DescriptionOfGoods>${escapeXml(details.description || 'E-commerce order')}</tns:DescriptionOfGoods>
        <tns:GoodsOriginCountry>${escapeXml(origin.country || 'US')}</tns:GoodsOriginCountry>
        <tns:NumberOfPieces>${details.pieces || 1}</tns:NumberOfPieces>
        <tns:ProductGroup>${escapeXml(details.productGroup || 'EXP')}</tns:ProductGroup>
        <tns:ProductType>${escapeXml(details.productType || 'PDX')}</tns:ProductType>
        <tns:PaymentType>P</tns:PaymentType>
        <tns:PaymentOptions></tns:PaymentOptions>
      </tns:ShipmentDetails>
    </tns:RateCalculatorRequest>
  </soap:Body>
</soap:Envelope>`;
}

function parseAramexRateResponse(xml) {
  const hasErrors = extractXmlTag(xml, 'HasErrors');
  if (hasErrors === 'true') {
    const msg = extractXmlTag(xml, 'Message') || 'Aramex rate calculation failed';
    return { error: msg, amount: null };
  }

  const currencyCode = extractXmlTag(xml, 'CurrencyCode');
  const value = extractXmlTag(xml, 'TotalAmount');
  const amount = value ? parseFloat(value) : null;

  return { amount, currency: currencyCode || 'USD', error: null };
}

async function getAramexRates(origin, destination, weightLbs, credentials) {
  if (!credentials || !credentials.userName) return [];

  const productTypes = [
    { productGroup: 'DOM', productType: 'PDX', service: 'Priority', label: 'Aramex Priority' },
    { productGroup: 'DOM', productType: 'NDX', service: 'Economy', label: 'Aramex Economy' },
    { productGroup: 'EXP', productType: 'PPX', service: 'Express', label: 'Aramex Express' },
  ];

  const isDomestic = (destination.country || 'US') === (origin.country || 'US');
  const typesToQuery = isDomestic
    ? productTypes.filter(p => p.productGroup === 'DOM')
    : productTypes.filter(p => p.productGroup === 'EXP');

  const results = await Promise.allSettled(
    typesToQuery.map(async (pt) => {
      const xml = buildAramexRateSoap(origin, destination, {
        weight: weightLbs,
        pieces: 1,
        productGroup: pt.productGroup,
        productType: pt.productType,
      }, credentials);

      const res = await fetch(ARAMEX_RATE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/xml; charset=utf-8',
          'SOAPAction': 'http://ws.aramex.net/ShippingAPI/v1/Service_1_0/CalculateRate',
        },
        body: xml,
        signal: AbortSignal.timeout(10000),
      });

      if (!res.ok) throw new Error(`Aramex API ${res.status}`);

      const responseXml = await res.text();
      const parsed = parseAramexRateResponse(responseXml);

      if (parsed.error || parsed.amount === null) throw new Error(parsed.error);

      return {
        id: `aramex_${pt.productType.toLowerCase()}`,
        carrier: 'Aramex',
        service: pt.label,
        serviceLevel: pt.service.toLowerCase(),
        estimatedDays: isDomestic ? 3 : 5,
        estimatedDelivery: calculateDeliveryDate(isDomestic ? 3 : 5),
        price: parsed.amount,
        amount: parsed.amount,
        currency: parsed.currency,
        zone: isDomestic ? 'domestic' : 'international',
        provider: 'Aramex',
        aramexProductType: pt.productType,
        aramexProductGroup: pt.productGroup,
      };
    })
  );

  return results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function calculateDeliveryDate(estimatedDays) {
  if (!estimatedDays) {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    return d.toISOString().split('T')[0];
  }
  const d = new Date();
  d.setDate(d.getDate() + Number(estimatedDays));
  return d.toISOString().split('T')[0];
}

function normalizeCarrierSlug(carrier) {
  if (!carrier) return 'usps';
  const c = carrier.toLowerCase();
  if (c.includes('usps')) return 'usps';
  if (c.includes('ups')) return 'ups';
  if (c.includes('fedex')) return 'fedex';
  if (c.includes('dhl')) return 'dhl_express';
  return c;
}

function mapShippoStatus(status) {
  if (!status) return 'unknown';
  const s = status.toLowerCase();
  if (s === 'delivered') return 'delivered';
  if (s === 'transit' || s === 'in_transit') return 'in_transit';
  if (s === 'pickup') return 'picked_up';
  if (s === 'return' || s === 'return_to_sender') return 'returned';
  if (s === 'failure' || s === 'dead') return 'failed';
  if (s === 'cancelled') return 'cancelled';
  if (s === 'pending') return 'pending';
  return 'unknown';
}

function createMockShipment(orderData) {
  const { orderId, orderNumber, carrier, service } = orderData;
  return {
    id: `ship_${Date.now()}`,
    orderId,
    orderNumber,
    status: 'pending',
    carrier: carrier || 'USPS',
    service: service || 'Priority Mail',
    trackingNumber: `${(carrier || 'USP').substring(0, 3).toUpperCase()}${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
    labelUrl: null,
    estimatedDelivery: calculateDeliveryDate(3),
    eta: calculateDeliveryDate(3),
    cost: 0,
    currency: 'USD',
  };
}

function generateFallbackRates({ weight, toCountry }) {
  const isDomestic = toCountry === 'US';
  const weightMultiplier = Math.max(1, Math.ceil((weight || 32) / 32));

  const domestic = [
    { id: 'usps_priority_fb', carrier: 'USPS', service: 'Priority Mail', serviceLevel: 'priority', estimatedDays: 3, estimatedDelivery: calculateDeliveryDate(3), price: 8.99 * weightMultiplier, amount: 8.99 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'USPS' },
    { id: 'usps_express_fb', carrier: 'USPS', service: 'Priority Mail Express', serviceLevel: 'express', estimatedDays: 2, estimatedDelivery: calculateDeliveryDate(2), price: 24.99 * weightMultiplier, amount: 24.99 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'USPS' },
    { id: 'ups_ground_fb', carrier: 'UPS', service: 'Ground', serviceLevel: 'ground', estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 12.50 * weightMultiplier, amount: 12.50 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'UPS' },
    { id: 'fedex_ground_fb', carrier: 'FedEx', service: 'Ground', serviceLevel: 'ground', estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 13.99 * weightMultiplier, amount: 13.99 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'FedEx' },
    { id: 'fedex_overnight_fb', carrier: 'FedEx', service: 'Overnight', serviceLevel: 'overnight', estimatedDays: 1, estimatedDelivery: calculateDeliveryDate(1), price: 49.99 * weightMultiplier, amount: 49.99 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'FedEx' },
    { id: 'aramex_priority_fb', carrier: 'Aramex', service: 'Priority Domestic', serviceLevel: 'priority', estimatedDays: 3, estimatedDelivery: calculateDeliveryDate(3), price: 9.50 * weightMultiplier, amount: 9.50 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'Aramex', aramexProductType: 'PDX', aramexProductGroup: 'DOM' },
    { id: 'aramex_economy_fb', carrier: 'Aramex', service: 'Economy Domestic', serviceLevel: 'economy', estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 7.25 * weightMultiplier, amount: 7.25 * weightMultiplier, currency: 'USD', zone: 'domestic', provider: 'Aramex', aramexProductType: 'NDX', aramexProductGroup: 'DOM' },
  ];

  const international = [
    { id: 'usps_intl_fb', carrier: 'USPS', service: 'International First-Class', serviceLevel: 'international_first', estimatedDays: 10, estimatedDelivery: calculateDeliveryDate(10), price: 45.99 * weightMultiplier, amount: 45.99 * weightMultiplier, currency: 'USD', zone: 'international', provider: 'USPS' },
    { id: 'fedex_intl_fb', carrier: 'FedEx', service: 'International Priority', serviceLevel: 'international_priority', estimatedDays: 4, estimatedDelivery: calculateDeliveryDate(4), price: 89.99 * weightMultiplier, amount: 89.99 * weightMultiplier, currency: 'USD', zone: 'international', provider: 'FedEx' },
    { id: 'aramex_intl_fb', carrier: 'Aramex', service: 'Express International', serviceLevel: 'express', estimatedDays: 5, estimatedDelivery: calculateDeliveryDate(5), price: 55.00 * weightMultiplier, amount: 55.00 * weightMultiplier, currency: 'USD', zone: 'international', provider: 'Aramex', aramexProductType: 'PPX', aramexProductGroup: 'EXP' },
  ];

  return isDomestic ? domestic : international;
}
