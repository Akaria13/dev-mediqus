/* -----------------------------------------------------------------------
 * 3. APPLICATION STATE (PER-PHONE ISOLATION · PREPAID-ONLY · LAUNCH FREE SHIP)
 * --------------------------------------------------------------------- */
const state = {
  view: 'home',
  missingPath: '',
  mobileSlide: 0,
  openAccordion: 0,
  openFaq: -1,
  decodeIdx: 0,
  decodeFlipped: false,
  decodedSet: {},
  skinTone: 'IV',
  cart: [],
  drawerOpen: false,
  drawerMode: 'cart', // 'cart' | 'checkout' | 'receipt'
  checkoutForm: {
    contact: '',
    name: '',
    address: '',
    pincode: '',
    payment: 'UPI' // 'UPI' | 'CARD' | 'NETBANKING' (Prepaid Only)
  },
  lastOrder: null,
  pincode: '',
  pinDraft: '',
  // Real-time async sync flags (prevent double-taps & stale totals on 4G/5G)
  busy: {
    cartItem: null,
    cartSync: false,
    checkout: false,
    pin: false,
    otp: false
  },
  lastRemoved: null,
  paymentError: '',
  // Passwordless OTP Account & Guest Tracking State (Isolated Per 10-Digit Phone)
  user: {
    loggedIn: false,
    phone: '',
    name: 'MEDIQUS Member'
  },
  addresses: DEMO_MODE ? {
    '9876543210': { name: 'Aarav Mehta', address: '402, Linen Residency, Satellite Road, Ahmedabad', pincode: '380015' }
  } : {},
  credits: DEMO_MODE ? { '9876543210': 105 } : {},
  applyCredit: true,
  accountTab: 'overview', // 'overview' | 'orders' | 'credit' | 'address'
  otpStep: 'phone',       // 'phone' | 'code'
  otpPhoneInput: '',
  trackQuery: '',
  trackPhone: '',
  trackChecked: false,
  trackedOrder: null,
  orders: DEMO_MODE ? [{
    id: 'MDQ-2026-4812',
    date: '14 NOV 2026',
    status: 'DELIVERED',
    stage: 4,
    courier: 'BlueDart Express · AWB 7749201842',
    payment: 'UPI',
    contact: '9876543210',
    total: 2099,
    duoDiscount: 199,
    creditUsed: 0,
    creditEarned: 105,
    items: [{ id: 'sunscreen', qty: 1 }, { id: 'cleanser', qty: 1 }]
  }] : []
};

/* HTML-Escaping Helper (Prevents Quote/Input Breakage & XSS) */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanPhone(raw) {
  return String(raw || '').replace(/\D/g, '').slice(-10);
}

function duoPrice() { return PRODUCTS.sunscreen.price + PRODUCTS.cleanser.price - DUO_DISCOUNT; }
function duoMrp() { return PRODUCTS.sunscreen.mrp + PRODUCTS.cleanser.mrp; }
function twinPrice(id) { return PRODUCTS[id].price * 2 - TWIN_SAVE; }
function fmtINR(n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); }
function fmtAwb(str) {
  return String(str || '').replace(/AWB\s*(\d{4})(\d{4})(\d+)/g, 'AWB $1 $2 $3');
}

function trapFocus(container, e) {
  if (e.key !== 'Tab' || !container) return;
  const focusables = Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
    .filter(el => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0], last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

function withButtonLock(btn, label, fn) {
  if (!btn || btn.disabled) return fn();
  const prevHTML = btn.innerHTML;
  const prevMinW = btn.style.minWidth;
  btn.style.minWidth = btn.offsetWidth + 'px';
  btn.disabled = true;
  btn.textContent = label;
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = prevHTML;
    btn.style.minWidth = prevMinW;
    fn();
  }, SYNC_DELAY_MS);
}

function openLabModal() {
  const m = document.getElementById('lab-report-modal');
  if (!m) return;
  state._labReturn = document.activeElement;
  m.classList.remove('hidden');
  const closeBtn = m.querySelector('button');
  if (closeBtn) closeBtn.focus();
}
function closeLabModal() {
  const m = document.getElementById('lab-report-modal');
  if (!m) return;
  m.classList.add('hidden');
  if (state._labReturn && state._labReturn.focus) state._labReturn.focus();
}

function updateStructuredData() {
  const el = document.getElementById('mediqus-jsonld');
  if (!el) return;
  if (state.view === 'sunscreen' || state.view === 'cleanser') {
    const p = PRODUCTS[state.view];
    const relImg = state.view === 'sunscreen' ? MEDIA.sunscreenVessel : MEDIA.cleanserVessel;
    const payload = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: p.name,
      description: p.shortPitch,
      brand: { '@type': 'Brand', name: 'MEDIQUS' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: String(p.price),
        availability: stockOf(p.id) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
      }
    };
    if (relImg) {
      try { payload.image = new URL(relImg, location.href).href; }
      catch (e) { payload.image = relImg; }
    }
    el.textContent = JSON.stringify(payload);
  } else {
    el.textContent = '{}';
  }
}



/* ===================== v10: FORGIVING INPUT (Postel's law) =====================
   Accept +91, spaces, dashes, a leading 0 and pasted text; show back one clean format. */
function normalizePhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
  if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9][0-9]{9}$/.test(d) ? d : '';
}
function fmtPhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if ((String(raw).trim().startsWith('+') && d.startsWith('91')) || (d.length > 10 && d.startsWith('91'))) d = d.slice(2);
  if (d.length > 10 && d.startsWith('0')) d = d.slice(1);
  d = d.slice(0, 10);
  return d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d;
}
function normalizeOrderId(raw) {
  const s = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = s.match(/^(?:MDQ)?(?:2026)?([0-9]{4})$/);
  return m ? `MDQ-2026-${m[1]}` : String(raw || '').trim().toUpperCase();
}
document.addEventListener('input', e => {
  const t = e.target;
  if (!t || !t.getAttribute) return;
  const kind = t.getAttribute('data-fmt');
  if (kind === 'phone') t.value = fmtPhone(t.value);
  else if (kind === 'pin') { t.value = t.value.replace(/\D/g, '').slice(0, 6); if (t.id === 'pdp-pin') state.pinDraft = t.value; }
});

/* ===================== INVENTORY LAYER =====================
   One source of truth for stock. Every Daily Duo CTA, the cart and checkout read from it.
   On Shopify: fill INVENTORY from the Storefront API (variant.quantityAvailable / availableForSale)
   on page load, when the bag opens, and again right before checkout. */
const LOW_STOCK_AT = 10; // "Only N left" shows only when this is TRUE stock, never as fake urgency
const INVENTORY = { sunscreen: { stock: 120 }, cleanser: { stock: 85 } };
let INV_NOTICES = [];
let WAITLIST = [];
try { WAITLIST = JSON.parse(localStorage.getItem('mdq_waitlist_v1') || '[]'); } catch (e) {}

function stockOf(id) { return INVENTORY[id] ? Math.max(0, INVENTORY[id].stock) : 0; }
function stockStatus(id) { const n = stockOf(id); return n <= 0 ? 'out' : n <= LOW_STOCK_AT ? 'low' : 'in'; }
function maxQty(id) { return Math.min(MAX_QTY_PER_SKU, stockOf(id)); }
function duoOffer() {
  const ids = ['sunscreen', 'cleanser'];
  const missing = ids.filter(i => stockOf(i) <= 0), inStock = ids.filter(i => stockOf(i) > 0);
  const left = Math.min(stockOf('sunscreen'), stockOf('cleanser'));
  return { available: missing.length === 0, missing, inStock, left, low: missing.length === 0 && left <= LOW_STOCK_AT };
}
/* Graceful degradation: Duo in stock -> normal CTA. One product left -> sell that product.
   Both out -> capture demand with a waitlist. The shopper never meets a dead button. */
function duoBtn(cls, label) {
  const d = duoOffer();
  if (d.available) return `<button onclick="addDailyDuo(true, 'cart', this)" class="${cls}">${label}</button>`;
  if (d.inStock.length === 1) {
    const p = PRODUCTS[d.inStock[0]];
    return `<button onclick="addToCart('${p.id}', true, 'cart', this)" class="${cls}">SHOP ${p.shortName.toUpperCase()} — ${fmtINR(p.price)}</button>`;
  }
  return `<button onclick="openWaitlist('duo')" class="${cls}">NOTIFY ME WHEN BACK</button>`;
}
function stockTag(id) {
  const s = stockStatus(id);
  if (s === 'out') return '<span class="ml-2 px-2 py-0.5 bg-ink text-parchment font-semibold">SOLD OUT</span>';
  if (s === 'low') return `<span class="ml-2 px-2 py-0.5 border border-amberpharma text-amberpharma font-semibold">ONLY ${stockOf(id)} LEFT</span>`;
  return '';
}

/* Keeps the bag honest: removes sold-out lines, caps quantities, explains what changed. */
function reconcileCart() {
  const qty = id => (state.cart.find(i => i.id === id) || { qty: 0 }).qty;
  const hadDuo = Math.min(qty('sunscreen'), qty('cleanser')) > 0;
  const notices = [];
  state.cart = state.cart.filter(item => {
    const st = stockOf(item.id);
    if (st <= 0) { notices.push({ type: 'out', id: item.id }); return false; }
    if (item.qty > st) { notices.push({ type: 'cap', id: item.id, n: st }); item.qty = st; }
    return true;
  });
  if (hadDuo && Math.min(qty('sunscreen'), qty('cleanser')) === 0) notices.push({ type: 'duoLost' });
  if (notices.length) { INV_NOTICES = notices; persistBag(); updateBagBadge(); }
  return notices;
}
function renderInventoryNotices() {
  if (!INV_NOTICES.length) return '';
  const rows = INV_NOTICES.map(n => {
    const name = n.id ? PRODUCTS[n.id].shortName : '';
    if (n.type === 'out') return `<div>${name} just sold out and was removed from your bag. <button onclick="openWaitlist('${n.id}')" class="underline underline-offset-4 font-semibold">Notify me</button></div>`;
    if (n.type === 'cap') return `<div>Only ${n.n} ${name} available, so we adjusted the quantity.</div>`;
    return '<div>Daily Duo savings were removed: both products must be in stock and in your bag.</div>';
  }).join('');
  return `<div role="status" class="mx-5 mt-4 p-3.5 border border-amberpharma bg-parchment text-sm leading-relaxed text-ink space-y-1">${rows}<button onclick="INV_NOTICES = []; renderDrawer();" class="font-mono text-xs text-graphite underline underline-offset-4 mt-1">DISMISS</button></div>`;
}
function commitInventory(items) { items.forEach(i => { if (INVENTORY[i.id]) INVENTORY[i.id].stock = Math.max(0, INVENTORY[i.id].stock - i.qty); }); }

/* Product page: buy buttons by stock state */
function pdpCTAs(product) {
  const s = stockStatus(product.id);
  if (s === 'out') return `
    <div class="border border-ink bg-linen p-4 mb-3.5">
      <div class="font-semibold text-sm mb-1">Sold out for now</div>
      <p class="text-sm text-graphite mb-3">Leave your mobile number and we will message you the moment ${product.shortName} is back.</p>
      <button onclick="openWaitlist('${product.id}')" class="w-full btn-primary py-3.5 text-xs font-semibold">NOTIFY ME WHEN BACK</button>
    </div>`;
  return `
    ${s === 'low' ? `<div class="mb-2.5 font-mono text-xs font-semibold text-amberpharma">ONLY ${stockOf(product.id)} LEFT IN STOCK</div>` : ''}
    <div class="mb-5">
      <button onclick="addToCart('${product.id}', true, 'cart', this)" class="w-full btn-primary min-h-[52px] py-3.5 text-xs font-semibold">ADD TO BAG — ₹${product.price.toLocaleString('en-IN')}</button>
    </div>`;
}
function pdpDuoFallback(product, other) {
  if (stockStatus(product.id) === 'out' && stockStatus(other.id) !== 'out') return `
    <div class="border border-ink bg-linen p-4">
      <div class="text-sm font-semibold mb-1">${other.shortName} is available now</div>
      <p class="text-xs text-graphite mb-3.5 leading-relaxed">${product.shortName} is sold out, so the Daily Duo is paused. Start with ${other.shortName} today.</p>
      <button onclick="addToCart('${other.id}', true, 'cart')" class="w-full btn-secondary py-3 text-xs font-semibold">SHOP ${other.shortName.toUpperCase()} — ₹${other.price.toLocaleString('en-IN')}</button>
    </div>`;
  if (stockStatus(other.id) === 'out' && stockStatus(product.id) !== 'out') return `
    <div class="border border-ink bg-linen p-4">
      <div class="flex items-center justify-between font-mono text-xs tracking-[0.12em] mb-1">
        <span class="text-amberpharma font-semibold">TWIN PACK · SAVE ${fmtINR(TWIN_SAVE)}</span>
        <span class="text-olive font-semibold">${fmtINR(twinPrice(product.id))}</span>
      </div>
      <p class="text-xs text-graphite mb-3.5 leading-relaxed">${other.shortName} is sold out, so the Duo is paused. Grab 2× ${product.shortName}—one for home, one for your bag.</p>
      <button onclick="addTwinPack('${product.id}', this)" class="w-full btn-checkout py-3 text-xs font-semibold mb-2">+ ADD TWIN PACK (2 BOTTLES) — ${fmtINR(twinPrice(product.id))}</button>
      <button onclick="openWaitlist('${other.id}')" class="w-full font-mono text-xs text-graphite underline underline-offset-4 py-1">OR NOTIFY ME WHEN ${other.shortName.toUpperCase()} RETURNS</button>
    </div>`;
  return '';
}

/* Waitlist (stub: on Shopify use Klaviyo, a back-in-stock app, or Shopify Flow) */
function waitlistLabel(id) { return id === 'duo' ? 'The Daily Duo' : PRODUCTS[id].shortName; }
function openWaitlist(id) {
  state._wlReturn = document.activeElement;
  document.getElementById('wl-item').value = id;
  document.getElementById('wl-title').textContent = `Get notified: ${waitlistLabel(id)}`;
  const prefill = state.user.loggedIn ? state.user.phone : (state.checkoutForm.contact || '');
  document.getElementById('wl-phone').value = prefill ? fmtPhone(prefill) : '';
  document.getElementById('waitlist-modal').classList.remove('hidden');
  document.getElementById('wl-phone').focus();
}
function closeWaitlist() {
  document.getElementById('waitlist-modal').classList.add('hidden');
  if (state._wlReturn && state._wlReturn.focus) state._wlReturn.focus();
}
function submitWaitlist(e) {
  e.preventDefault();
  const phone = normalizePhone(document.getElementById('wl-phone').value);
  if (!phone) { showToast('ENTER A VALID 10-DIGIT MOBILE'); return; }
  WAITLIST.push({ item: document.getElementById('wl-item').value, phone, at: Date.now() });
  try { localStorage.setItem('mdq_waitlist_v1', JSON.stringify(WAITLIST)); } catch (er) {}
  closeWaitlist();
  showToast(`WE WILL MESSAGE +91 ${fmtPhone(phone)} WHEN IT IS BACK`);
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !document.getElementById('waitlist-modal').classList.contains('hidden')) closeWaitlist();
});

/* Announcement bar + preview simulator follow stock */
function applyInventoryUI() {
  const sim = document.getElementById('inv-sim');
  if (sim) {
    sim.classList.toggle('hidden', !DEMO_MODE);
    document.getElementById('inv-sun').value = stockOf('sunscreen');
    document.getElementById('inv-cln').value = stockOf('cleanser');
  }
  const b = document.getElementById('announce-duo');
  if (!b) return;
  const d = duoOffer();
  if (d.available) {
    b.onclick = () => addDailyDuo(true, 'cart');
    b.innerHTML = d.low
      ? `<span class="hidden sm:inline">ONLY ${d.left} DAILY DUOS LEFT — ${fmtINR(duoPrice())}</span><span class="sm:hidden">${d.left} DUOS LEFT — ${fmtINR(duoPrice())}</span>`
      : `<span class="hidden sm:inline">SAVE ₹199 ON THE DAILY DUO — ${fmtINR(duoPrice())}</span><span class="sm:hidden">DAILY DUO — ${fmtINR(duoPrice())}</span>`;
  } else if (d.inStock.length === 1) {
    const out = PRODUCTS[d.missing[0]].shortName.toUpperCase();
    b.onclick = () => openWaitlist(d.missing[0]);
    b.innerHTML = `<span class="hidden sm:inline">${out} SOLD OUT — NOTIFY ME</span><span class="sm:hidden">${out} SOLD OUT</span>`;
  } else {
    b.onclick = () => openWaitlist('duo');
    b.innerHTML = '<span>SOLD OUT — JOIN THE WAITLIST</span>';
  }
}
function refreshAfterInventory() { applyInventoryUI(); renderApp(); handleScroll(); if (state.drawerOpen) renderDrawer(); }
function setStock(id, n) { INVENTORY[id].stock = Math.max(0, parseInt(n, 10) || 0); refreshAfterInventory(); }
function simPreset(p) {
  const P = { cleanserOut: [120, 0], shieldOut: [0, 85], bothOut: [0, 0], low: [4, 6], restore: [120, 85] }[p];
  INVENTORY.sunscreen.stock = P[0]; INVENTORY.cleanser.stock = P[1]; refreshAfterInventory();
}

/* Persistent Bag & Pincode Storage (Zero Visual Footprint · Protects Session Across Refresh) */
function persistBag() {
  try {
    localStorage.setItem('mdq_bag_v1', JSON.stringify(state.cart));
  } catch (e) {}
}

function persistPincode(pin) {
  try {
    if (pin) localStorage.setItem('mdq_pin_v1', pin);
  } catch (e) {}
}

function hydratePersistedState() {
  try {
    const savedBag = JSON.parse(localStorage.getItem('mdq_bag_v1') || '[]');
    if (Array.isArray(savedBag)) {
      state.cart = savedBag
        .filter(i => i && PRODUCTS[i.id] && Number.isInteger(i.qty) && i.qty > 0)
        .map(i => ({ id: i.id, qty: Math.min(MAX_QTY_PER_SKU, i.qty) }));
    }
    const savedPin = localStorage.getItem('mdq_pin_v1') || '';
    if (/^[1-9][0-9]{5}$/.test(savedPin)) {
      state.pincode = savedPin;
      state.pinDraft = savedPin;
      if (!state.checkoutForm.pincode) state.checkoutForm.pincode = savedPin;
    }
  } catch (e) {}
}


/* ---------------- HELPERS: SENTENCE-CASE & IST PINCODE ESTIMATOR ---------------- */
function sc(str) {
  if (!str) return str;
  const PROPER = {
    ph: 'pH',
    fitzpatrick: 'Fitzpatrick',
    indian: 'Indian',
    mediqus: 'MEDIQUS',
    clean: 'Clean',
    'seven™': 'Seven™'
  };
  const s = String(str).split(' ').map(w => {
    if (/^pH$/i.test(w)) return 'pH';
    if (/\d/.test(w) || /^(SPF|ISO|UV[AB]?|MRP|UPI|PEGs?|SLES?|SLS|INCI|PA\++|R&D|[IV]+[–-]?[IV]*)[.,)]*$/.test(w)) return w;
    const lw = w.toLowerCase();
    const core = lw.replace(/[^a-z™-]/g, '');
    return PROPER[core] ? lw.replace(core, PROPER[core]) : lw;
  }).join(' ');
  return s.replace(/(^|·\s|—\s|:\s)([^A-Za-z0-9]*)(?!pH\b)([a-z])/g, (m, a, b, c) => a + b + c.toUpperCase());
}

const SHIP = {
  cutoffHour: 14, // 2 PM IST
  originPrefixes: ['36', '37', '38', '39'], // Gujarat
  metroPrefixes: ['11', '12', '40', '41', '50', '56', '60', '70'],
  remotePrefixes: ['18', '19', '74', '78', '79']
};

/* Always evaluate 2 PM dispatch cutoff in IST (Asia/Kolkata) regardless of visitor VPN/timezone */
function getISTClock() {
  const now = new Date();
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', hour12: false
    }).formatToParts(now);
    const map = Object.fromEntries(parts.map(p => [p.type, Number(p.value)]));
    const date = new Date(map.year, map.month - 1, map.day);
    return { date, hour: map.hour, dayOfWeek: date.getDay() };
  } catch (e) {
    return { date: now, hour: now.getHours(), dayOfWeek: now.getDay() };
  }
}

function addWorkdays(d, n) {
  const x = new Date(d);
  while (n > 0) {
    x.setDate(x.getDate() + 1);
    if (x.getDay() !== 0) n--;
  }
  return x;
}

function estimateDelivery(pin) {
  const p2 = pin.slice(0, 2);
  let z = { name: 'Rest of India', min: 3, max: 5 };
  if (SHIP.originPrefixes.includes(p2)) z = { name: 'Local zone', min: 1, max: 2 };
  else if (SHIP.metroPrefixes.includes(p2)) z = { name: 'Metro', min: 2, max: 4 };
  else if (SHIP.remotePrefixes.includes(p2)) z = { name: 'Remote area', min: 5, max: 8 };
  const ist = getISTClock();
  const sameDay = ist.hour < SHIP.cutoffHour && ist.dayOfWeek !== 0;
  const dispatch = sameDay ? ist.date : addWorkdays(ist.date, 1);
  return { z, a: addWorkdays(dispatch, z.min), b: addWorkdays(dispatch, z.max), sameDay };
}

function pinResultHTML(pin) {
  const fmt = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const e = estimateDelivery(pin);
  return `<strong class="text-ink">Free express delivery ${fmt(e.a)} – ${fmt(e.b)}</strong> to ${esc(pin)}. ${e.sameDay ? 'Order before 2 PM IST for same-day dispatch.' : 'Ships next working day.'}`;
}

function checkPincode(ev) {
  ev.preventDefault();
  if (state.busy.pin) return;
  const input = document.getElementById('pdp-pin');
  const out = document.getElementById('pin-result');
  const btn = ev.target.querySelector('button[type="submit"]');
  const pin = input.value.replace(/\D/g, '');
  const pinSpan = out.querySelector('span') || out;
  if (!/^[1-9][0-9]{5}$/.test(pin)) {
    pinSpan.textContent = 'Enter a valid 6-digit pincode.';
    return;
  }

  state.busy.pin = true;
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'CHECKING...';
  }

  // On Shopify: replace with Shiprocket / Delhivery serviceability API fetch
  setTimeout(() => {
    state.busy.pin = false;
    state.pincode = pin;
    state.pinDraft = pin;
    state.checkoutForm.pincode = pin;
    persistPincode(pin);
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'CHECK';
    }
    pinSpan.innerHTML = pinResultHTML(pin);
  }, SYNC_DELAY_MS);
}

/* ---------------- COOKIE CONSENT (STUB) ---------------- */
function getConsent() {
  try { return localStorage.getItem('mdq_cookie'); } catch (e) { return null; }
}
function showCookieBanner() {
  const el = document.getElementById('cookie-banner');
  if (el) el.classList.remove('hidden');
}
function setCookieConsent(v) {
  try { localStorage.setItem('mdq_cookie', v); } catch (e) {}
  const el = document.getElementById('cookie-banner');
  if (el) el.classList.add('hidden');
  showToast(v === 'all' ? 'COOKIE PREFERENCES SAVED' : 'ESSENTIAL COOKIES ONLY');
}

