// Al Rifai Market store — Vercel Blob persistence (Mainnet).
//
// Single state record (products, supportSettings, adminPin, orders,
// archive) in a site-scoped blob store, read with strong consistency so
// an admin save is visible on the very next page load. This replaces the
// old Supabase backend, whose function never ran in the previous
// deployment (function files sat in the site root) and whose client sync
// also crashed on an undefined variable, so nothing ever persisted.
//
// Access model:
//   GET  (no token)      -> public: products + supportSettings only.
//   GET  (Pi token)      -> admin: full state incl. adminPin;
//                           customer: public fields + their own orders.
//   POST admin-state     -> admin only (Pi username == ADMIN_PI_USERNAME).
//   POST order           -> any signed-in Pi user, appends/dedupes.
//   POST hide-order      -> owner hides order from own history (admin keeps it).
//   POST delete-order    -> admin only, permanent.
//
// Limitation: read-modify-write on one record. At this shop's scale
// (one admin, occasional orders) that is fine; simultaneous writes could
// overwrite each other, mitigated for orders by merging in server orders
// newer than the admin client's last known updatedAt.

const PI_ME_URL = 'https://api.minepi.com/v2/me';
const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const STORE_NAME = 'al-rifai-market';
const STATE_KEY = 'state';
const MAX_STATE_BYTES = 4_500_000;
const CATEGORIES = ['perfumes', 'electronics', 'phones', 'accessories', 'clothes'];
const COUNTRIES = [
  { code: 'kuwait', ar: 'الكويت', en: 'Kuwait' },
  { code: 'egypt', ar: 'مصر', en: 'Egypt' },
  { code: 'saudi', ar: 'السعودية', en: 'Saudi Arabia' },
  { code: 'uae', ar: 'الإمارات', en: 'UAE' },
  { code: 'qatar', ar: 'قطر', en: 'Qatar' },
  { code: 'bahrain', ar: 'البحرين', en: 'Bahrain' },
  { code: 'oman', ar: 'عُمان', en: 'Oman' },
  { code: 'jordan', ar: 'الأردن', en: 'Jordan' }
];
const DEFAULT_STOCK = 10;
const ORDER_STATUSES = ['new', 'preparing', 'shipped', 'delivered', 'cancelled'];
function normalizeCountry(value) {
  const v = String(value ?? '').trim().toLowerCase();
  const hit = COUNTRIES.find(c => c.code === v || c.ar === v || c.en.toLowerCase() === v);
  return hit ? hit.code : '';
}
function normalizeShopSettings(input) {
  const s = input && typeof input === 'object' ? input : {};
  const min = Number(s.minOrder);
  return {
    deliveryCountry: normalizeCountry(s.deliveryCountry), // '' = not set by admin yet: no restriction
    minOrder: Number.isFinite(min) && min > 0 ? Math.round(min * 100) / 100 : 0
  };
}
function productStock(p) {
  const n = Number(p?.stock);
  return p && p.stock !== undefined && p.stock !== null && Number.isFinite(n) ? Math.max(0, Math.floor(n)) : DEFAULT_STOCK;
}
function normalizeOrderStatus(status) {
  const s = String(status || '').trim().toLowerCase();
  return ORDER_STATUSES.includes(s) ? s : 'new';
}

function reply(statusCode, body) {
  return { statusCode, headers: JSON_HEADERS, body: JSON.stringify(body) };
}

function env(name) {
  return String(process.env[name] || '').trim();
}

function isAdmin(user) {
  const expected = env('ADMIN_PI_USERNAME') || 'Ahmedzah71';
  return Boolean(user && String(user.username || '').trim().toLowerCase() === expected.toLowerCase());
}

async function getPiUser(accessToken) {
  if (!accessToken) return null;
  const response = await fetch(PI_ME_URL, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!response.ok) return null;
  return response.json();
}

// Storage adapter: Vercel Blob, single JSON record at a fixed pathname.
// Requires BLOB_READ_WRITE_TOKEN (added when a Blob store is connected
// to the Vercel project). Without it, reads return uninitialized state
// and writes fail clearly instead of silently losing data.
const STATE_PATH = 'al-rifai-market/state.json';
let storeFactoryOverride = null;

async function openStore() {
  if (storeFactoryOverride) return storeFactoryOverride();
  const token = env('BLOB_READ_WRITE_TOKEN');
  if (!token) {
    return {
      async get() { return null; },
      async set() {
        const error = new Error('Blob storage not configured');
        error.statusCode = 503;
        throw error;
      }
    };
  }
  const { put, list } = await import('@vercel/blob');
  return {
    async get() {
      if (!token) return null;
      const { blobs } = await list({ prefix: STATE_PATH, token });
      const blob = blobs.find(b => b.pathname === STATE_PATH);
      if (!blob) return null;
      const response = await fetch(blob.downloadUrl || blob.url, {
        cache: 'no-store',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) return null;
      return response.json();
    },
    async set(key, value) {
      if (!token) {
        const error = new Error('Blob storage not configured');
        error.statusCode = 503;
        throw error;
      }
      await put(STATE_PATH, value, {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
        token
      });
    }
  };
}

function emptyState() {
  return {
    initialized: false,
    products: [],
    supportSettings: { email: '', phone: '' },
    shopSettings: normalizeShopSettings(null),
    adminPin: '1234',
    orders: [],
    archive: [],
    updatedAt: 0
  };
}

async function readState(store) {
  const raw = await store.get();
  if (!raw || typeof raw !== 'object') return emptyState();
  return {
    initialized: raw.initialized === true,
    products: Array.isArray(raw.products) ? raw.products : [],
    supportSettings: {
      email: String(raw.supportSettings?.email || ''),
      phone: String(raw.supportSettings?.phone || '')
    },
    shopSettings: normalizeShopSettings(raw.shopSettings),
    adminPin: String(raw.adminPin || '1234'),
    orders: Array.isArray(raw.orders) ? raw.orders : [],
    archive: Array.isArray(raw.archive) ? raw.archive : [],
    updatedAt: Number(raw.updatedAt || 0)
  };
}

async function writeState(store, state) {
  state.updatedAt = Date.now();
  const serialized = JSON.stringify(state);
  if (Buffer.byteLength(serialized, 'utf8') > MAX_STATE_BYTES) {
    const error = new Error('State too large');
    error.statusCode = 413;
    throw error;
  }
  await store.set(STATE_KEY, serialized);
  return state;
}

// ---------- validation / sanitization ----------

function str(value, max) {
  return String(value ?? '').slice(0, max);
}

function num(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function isSafeImg(img) {
  return !img.includes('..') && /^(https:\/\/|data:image\/|img\/[A-Za-z0-9._/-]+$)/i.test(img);
}

function sanitizeProduct(product) {
  if (!product || typeof product !== 'object') return null;
  const img = str(product.img, 800_000);
  if (img && !isSafeImg(img)) return null;
  const price = num(product.price, NaN);
  if (!Number.isFinite(price) || price < 0 || price > 1_000_000) return null;
  const id = typeof product.id === 'number' ? product.id : str(product.id, 64);
  if (id === '' || id === null || id === undefined) return null;
  return {
    id,
    cat: CATEGORIES.includes(product.cat) ? product.cat : str(product.cat, 40),
    name_ar: str(product.name_ar, 200),
    name_en: str(product.name_en, 200),
    price,
    img,
    desc_ar: str(product.desc_ar, 2000),
    desc_en: str(product.desc_en, 2000),
    rating: Math.min(5, Math.max(0, num(product.rating, 4.7))),
    reviews: Math.max(0, Math.floor(num(product.reviews, 0))),
    stock: productStock(product)
  };
}

function sanitizeOrderItem(item) {
  if (!item || typeof item !== 'object') return null;
  return {
    id: typeof item.id === 'number' ? item.id : str(item.id, 64),
    cat: str(item.cat, 40),
    name_ar: str(item.name_ar, 200),
    name_en: str(item.name_en, 200),
    price: Math.max(0, num(item.price, 0)),
    img: isSafeImg(str(item.img, 800_000)) ? str(item.img, 800_000) : '',
    quantity: Math.max(1, Math.min(999, Math.floor(num(item.quantity, 1)) || 1))
  };
}

function sanitizeOrder(order) {
  if (!order || typeof order !== 'object') return null;
  const shipping = order.shipping && typeof order.shipping === 'object' ? order.shipping : {};
  const orderNumber = str(order.orderNumber || order.id, 64);
  if (!orderNumber && !order.paymentId) return null;
  return {
    id: orderNumber,
    orderNumber,
    paymentId: order.paymentId ? str(order.paymentId, 128) : null,
    amount: Math.max(0, num(order.amount, 0)),
    shipping: {
      name: str(shipping.name, 200),
      phone: str(shipping.phone, 80),
      address: str(shipping.address, 500),
      city: str(shipping.city, 200),
      country: normalizeCountry(shipping.country)
    },
    items: (Array.isArray(order.items) ? order.items : []).slice(0, 100).map(sanitizeOrderItem).filter(Boolean),
    timestamp: num(order.timestamp, Date.now()) || Date.now(),
    status: normalizeOrderStatus(order.status),
    customerUsername: str(order.customerUsername, 80),
    hiddenForCustomer: order.hiddenForCustomer === true
  };
}

function sanitizeAdminState(input) {
  if (!input || typeof input !== 'object') return null;
  if (!Array.isArray(input.products) || input.products.length > 500) return null;
  if (!Array.isArray(input.orders) || input.orders.length > 1000) return null;
  if (!Array.isArray(input.archive) || input.archive.length > 1000) return null;
  const products = input.products.map(sanitizeProduct);
  if (products.some(p => p === null)) return null;
  const adminPin = str(input.adminPin, 32);
  if (!/^\d{4,32}$/.test(adminPin)) return null;
  const support = input.supportSettings && typeof input.supportSettings === 'object' ? input.supportSettings : {};
  const email = str(support.email, 160).trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return {
    products,
    orders: input.orders.map(sanitizeOrder).filter(Boolean),
    archive: input.archive.map(sanitizeOrder).filter(Boolean),
    adminPin,
    supportSettings: { email, phone: str(support.phone, 80).trim() },
    shopSettings: normalizeShopSettings(input.shopSettings)
  };
}

function orderKey(order) {
  if (order.paymentId) return `pay:${order.paymentId}`;
  return `num:${String(order.customerUsername || '').toLowerCase()}:${order.orderNumber}`;
}

// ---------- handler ----------

async function handler(event) {
  try {
    if (event.httpMethod !== 'GET' && event.httpMethod !== 'POST') {
      return reply(405, { error: 'Method Not Allowed' });
    }

    const authorization = String(event.headers?.authorization || event.headers?.Authorization || '');
    const fallback = String(event.headers?.['x-pi-access-token'] || event.headers?.['X-Pi-Access-Token'] || '');
    const token = authorization.replace(/^Bearer\s+/i, '').trim() || fallback.trim();

    let user = null;
    if (token) {
      user = await getPiUser(token);
      if (!user) return reply(401, { error: 'Invalid Pi session' });
    }

    const store = await openStore();
    const state = await readState(store);
    const admin = isAdmin(user);

    if (event.httpMethod === 'GET') {
      if (!user) {
        return reply(200, {
          initialized: state.initialized,
          products: state.initialized ? state.products : [],
          supportSettings: state.supportSettings,
          shopSettings: state.shopSettings,
          updatedAt: state.updatedAt
        });
      }
      if (admin) {
        return reply(200, { ...state, isAdmin: true, username: user.username || null });
      }
      const username = String(user.username || '').toLowerCase();
      const own = list => list.filter(o => !o.hiddenForCustomer && String(o.customerUsername || '').toLowerCase() === username);
      return reply(200, {
        initialized: state.initialized,
        products: state.initialized ? state.products : [],
        supportSettings: state.supportSettings,
        shopSettings: state.shopSettings,
        orders: own(state.orders),
        archive: own(state.archive),
        updatedAt: state.updatedAt,
        isAdmin: false,
        username: user.username || null
      });
    }

    // POST requires a verified Pi session.
    if (!user) return reply(401, { error: 'Pi authentication required' });

    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch {
      return reply(400, { error: 'Invalid JSON' });
    }

    if (body.action === 'order') {
      const order = sanitizeOrder({ ...(body.order || {}), customerUsername: String(user.username || '') });
      if (!order) return reply(400, { error: 'Invalid order' });
      const key = orderKey(order);
      const exists = [...state.orders, ...state.archive].some(o => orderKey(o) === key);
      if (!exists) {
        // Delivery-country, minimum-order and stock rules are enforced
        // here too, so bypassing the checkout screen cannot create an order.
        if (state.shopSettings.deliveryCountry && order.shipping.country !== state.shopSettings.deliveryCountry) {
          return reply(422, { error: 'delivery_country_not_supported', deliveryCountry: state.shopSettings.deliveryCountry });
        }
        const byId = new Map(state.products.map(p => [String(p.id), p]));
        let computedTotal = 0;
        const wanted = new Map();
        for (const item of order.items) {
          const prod = byId.get(String(item.id));
          computedTotal += (prod ? Number(prod.price) : Number(item.price)) * item.quantity;
          wanted.set(String(item.id), (wanted.get(String(item.id)) || 0) + item.quantity);
        }
        computedTotal = Math.round(computedTotal * 100) / 100;
        if (state.shopSettings.minOrder > 0 && computedTotal < state.shopSettings.minOrder) {
          return reply(422, { error: 'below_minimum_order', minOrder: state.shopSettings.minOrder });
        }
        if (state.initialized) {
          for (const [id, qty] of wanted) {
            const prod = byId.get(id);
            if (!prod || productStock(prod) < qty) {
              return reply(422, { error: 'out_of_stock', productId: id });
            }
          }
          for (const [id, qty] of wanted) {
            const prod = byId.get(id);
            prod.stock = Math.max(0, productStock(prod) - qty);
          }
        }
        state.orders.unshift(order);
      }
      // Preserve initialized flag: a customer order must not mark the
      // catalogue as initialized before the admin's first save.
      await writeState(store, state);
      return reply(200, { ok: true, duplicate: exists, updatedAt: state.updatedAt });
    }

    if (body.action === 'hide-order') {
      // Customer "deletes" from their own history: flag only, the admin
      // record stays complete. Owner only.
      const orderNumber = str(body.orderNumber, 64);
      const paymentId = body.paymentId ? str(body.paymentId, 128) : '';
      const username = String(user.username || '').toLowerCase();
      let hidden = 0;
      for (const list of [state.orders, state.archive]) {
        for (const o of list) {
          if ((String(o.orderNumber) === orderNumber || (paymentId && o.paymentId === paymentId)) &&
              String(o.customerUsername || '').toLowerCase() === username) {
            o.hiddenForCustomer = true; hidden++;
          }
        }
      }
      await writeState(store, state);
      return reply(200, { ok: true, hidden, updatedAt: state.updatedAt });
    }

    if (body.action === 'delete-order') {
      const orderNumber = str(body.orderNumber, 64);
      const paymentId = body.paymentId ? str(body.paymentId, 128) : '';
      const username = String(user.username || '').toLowerCase();
      const removable = o =>
        (String(o.orderNumber) === orderNumber || (paymentId && o.paymentId === paymentId)) &&
        admin;
      const before = state.orders.length + state.archive.length;
      state.orders = state.orders.filter(o => !removable(o));
      state.archive = state.archive.filter(o => !removable(o));
      await writeState(store, state);
      return reply(200, { ok: true, removed: before - (state.orders.length + state.archive.length), updatedAt: state.updatedAt });
    }

    if (body.action === 'admin-state') {
      if (!admin) return reply(403, { error: 'Admin access required' });
      const clean = sanitizeAdminState(body.state);
      if (!clean) return reply(400, { error: 'Invalid state' });

      // Merge in customer orders that arrived after the admin client's
      // last known snapshot, so an admin save cannot clobber them.
      // Orders the admin deliberately deleted/archived are older than
      // that snapshot, so they stay deleted.
      const baseUpdatedAt = num(body.baseUpdatedAt, 0);
      const clientKeys = new Set([...clean.orders, ...clean.archive].map(orderKey));
      const serverMovedOn = baseUpdatedAt > 0 && state.updatedAt > baseUpdatedAt;
      const newerServerOrders = serverMovedOn
        ? state.orders.filter(o => !clientKeys.has(orderKey(o)))
        : [];

      const next = {
        initialized: true,
        products: clean.products,
        supportSettings: clean.supportSettings,
        shopSettings: clean.shopSettings,
        adminPin: clean.adminPin,
        orders: [...newerServerOrders, ...clean.orders],
        archive: clean.archive,
        updatedAt: state.updatedAt
      };
      await writeState(store, next);
      return reply(200, { ok: true, updatedAt: next.updatedAt, orders: next.orders, archive: next.archive });
    }

    return reply(400, { error: 'Unknown action' });
  } catch (error) {
    console.error('Store failed:', String(error?.message || error).slice(0, 240));
    return reply(error.statusCode || 500, { error: error.statusCode === 413 ? 'State too large' : 'Store unavailable' });
  }
}




// Vercel adapter: convert req/res to the handler event shape.
module.exports = async (req, res) => {
  const event = {
    httpMethod: req.method,
    headers: req.headers || {},
    body: req.method === 'GET' ? '' : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}))
  };
  const result = await handler(event);
  if (result.headers) for (const [k, v] of Object.entries(result.headers)) res.setHeader(k, v);
  res.status(result.statusCode || 200).send(result.body || '');
};
