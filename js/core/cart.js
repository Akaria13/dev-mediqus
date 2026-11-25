/* -----------------------------------------------------------------------
 * 6. CART, FREE LAUNCH SHIPPING & REFILL CREDIT ENGINE (PREPAID-ONLY)
 * --------------------------------------------------------------------- */
function getCartTotals() {
  let itemCount = 0;
  let mrpTotal = 0;
  let regularTotal = 0;
  let cleanserQty = 0;
  let sunscreenQty = 0;

  state.cart.forEach(item => {
    const p = PRODUCTS[item.id];
    if (!p) return;
    itemCount += item.qty;
    mrpTotal += p.mrp * item.qty;
    regularTotal += p.price * item.qty;
    if (item.id === 'cleanser') cleanserQty += item.qty;
    if (item.id === 'sunscreen') sunscreenQty += item.qty;
  });

  const duoPairs = Math.min(cleanserQty, sunscreenQty);
  const duoDiscount = duoPairs * DUO_DISCOUNT;
  let twinDiscount = 0;
  if (!duoOffer().available) {
    if (stockStatus('cleanser') === 'out' && sunscreenQty >= 2) twinDiscount = Math.floor(sunscreenQty / 2) * TWIN_SAVE;
    else if (stockStatus('sunscreen') === 'out' && cleanserQty >= 2) twinDiscount = Math.floor(cleanserQty / 2) * TWIN_SAVE;
  }
  const afterDuoSubtotal = Math.max(0, regularTotal - duoDiscount - twinDiscount);
  const creditBalance = userCredit();
  const creditApplied = state.applyCredit ? Math.min(creditBalance, afterDuoSubtotal) : 0;
  const payableSubtotal = Math.max(0, afterDuoSubtotal - creditApplied);
  const shippingCost = 0; // Launch Offer: Free Express Shipping on all orders
  const grandTotal = payableSubtotal + shippingCost;
  const totalSavings = mrpTotal - payableSubtotal;
  const creditToEarn = Math.round(payableSubtotal * 0.05);

  const hasCleanser = cleanserQty > 0;
  const hasSunscreen = sunscreenQty > 0;

  return {
    itemCount,
    mrpTotal,
    regularTotal,
    duoPairs,
    duoDiscount,
    twinDiscount,
    afterDuoSubtotal,
    creditBalance,
    creditApplied,
    payableSubtotal,
    shippingCost,
    grandTotal,
    totalSavings,
    creditToEarn,
    hasCleanser,
    hasSunscreen
  };
}

function addToCart(productId, openDrawer = true, mode = 'cart', btn = null) {
  if (stockStatus(productId) === 'out') { openWaitlist(productId); return; }
  const run = () => {
    const existing = state.cart.find(i => i.id === productId);
    if (existing) {
      if (existing.qty >= maxQty(productId)) {
        showToast(stockOf(productId) < MAX_QTY_PER_SKU ? `ONLY ${stockOf(productId)} IN STOCK` : `MAX ${MAX_QTY_PER_SKU} UNITS PER PRODUCT`);
        if (openDrawer) openCart(mode);
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, qty: 1 });
    }
    persistBag();
    updateBagBadge();
    if (openDrawer) openCart(mode);
    else showToast(`ADDED ${PRODUCTS[productId].shortName.toUpperCase()} TO BAG`);
  };
  if (btn) withButtonLock(btn, 'ADDING...', run);
  else run();
}

function addTwinPack(productId, btn = null) {
  if (stockOf(productId) < 2) { addToCart(productId, true, 'cart', btn); return; }
  const run = () => {
    const cap = maxQty(productId);
    const existing = state.cart.find(i => i.id === productId);
    if (existing) existing.qty = Math.min(cap, Math.max(2, existing.qty + 1));
    else state.cart.push({ id: productId, qty: Math.min(cap, 2) });
    persistBag();
    updateBagBadge();
    openCart('cart');
  };
  if (btn) withButtonLock(btn, 'ADDING...', run);
  else run();
}

function addDailyDuo(openDrawer = true, mode = 'cart', btn = null) {
  const _d = duoOffer();
  if (!_d.available) {
    showToast('THE DAILY DUO IS TEMPORARILY UNAVAILABLE');
    if (_d.inStock.length === 1) addToCart(_d.inStock[0], openDrawer, mode, btn); else openWaitlist('duo');
    return;
  }
  const run = () => {
    const hasSunscreen = state.cart.some(i => i.id === 'sunscreen');
    const hasCleanser = state.cart.some(i => i.id === 'cleanser');
    if (!hasSunscreen) state.cart.push({ id: 'sunscreen', qty: 1 });
    if (!hasCleanser) state.cart.push({ id: 'cleanser', qty: 1 });
    persistBag();
    updateBagBadge();
    if (openDrawer) {
      openCart(mode);
      if (hasSunscreen && hasCleanser) showToast('THE DAILY DUO IS ALREADY IN YOUR BAG');
    }
  };
  if (btn) withButtonLock(btn, 'ADDING...', run);
  else run();
}

function ensureInCart(productId, mode = 'cart') {
  if (stockStatus(productId) === 'out') { openWaitlist(productId); return; }
  if (!state.cart.some(i => i.id === productId)) state.cart.push({ id: productId, qty: 1 });
  persistBag();
  updateBagBadge();
  openCart(mode);
}

/* Optimistic cart: the UI updates instantly (under the 400ms Doherty threshold); the server sync runs in the
   background and rolls back with a message if it fails. */
function syncCartToServer(snapshot) {
  // On Shopify: return fetch('/cart/change.js', { method: 'POST', ... }).then(r => { if (!r.ok) throw new Error('sync'); });
  return new Promise(resolve => setTimeout(resolve, SYNC_DELAY_MS));
}
function applyCartChange(prev, removedLine) {
  persistBag();
  updateBagBadge();
  renderDrawer();
  if (removedLine) {
    state.lastRemoved = removedLine;
    showToast(`REMOVED ${PRODUCTS[removedLine.id].shortName.toUpperCase()}`, { actionLabel: '[UNDO]', onAction: undoLastRemove, duration: 4200 });
  }
  syncCartToServer(state.cart).catch(() => {
    state.cart = prev;
    persistBag();
    updateBagBadge();
    renderDrawer();
    showToast('COULD NOT UPDATE YOUR BAG. TRY AGAIN');
  });
}
function updateQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;
  if (delta > 0 && item.qty >= maxQty(productId)) {
    showToast(stockOf(productId) < MAX_QTY_PER_SKU ? `ONLY ${stockOf(productId)} IN STOCK` : `MAX ${MAX_QTY_PER_SKU} UNITS PER PRODUCT`);
    return;
  }
  const prev = JSON.parse(JSON.stringify(state.cart));
  item.qty = Math.min(maxQty(productId), item.qty + delta);
  let removed = null;
  if (item.qty <= 0) { removed = { id: productId, qty: 1 }; state.cart = state.cart.filter(i => i.id !== productId); }
  applyCartChange(prev, removed);
}

function removeFromCart(productId) {
  const existing = state.cart.find(i => i.id === productId);
  if (!existing) return;
  const prev = JSON.parse(JSON.stringify(state.cart));
  state.cart = state.cart.filter(i => i.id !== productId);
  applyCartChange(prev, { id: existing.id, qty: existing.qty });
}

function undoLastRemove() {
  if (!state.lastRemoved) return;
  const { id, qty } = state.lastRemoved;
  state.lastRemoved = null;
  if (stockStatus(id) === 'out') {
    showToast(`${PRODUCTS[id].shortName.toUpperCase()} IS NOW SOLD OUT`);
    return;
  }
  const cap = maxQty(id);
  const existing = state.cart.find(i => i.id === id);
  if (existing) {
    existing.qty = Math.min(cap, existing.qty + qty);
  } else {
    state.cart.push({ id, qty: Math.min(cap, qty) });
  }
  persistBag();
  updateBagBadge();
  if (state.drawerOpen) renderDrawer();
  showToast(`RESTORED ${PRODUCTS[id].shortName.toUpperCase()} TO BAG`);
}

function updateBagBadge() {
  const { itemCount } = getCartTotals();
  ['nav-bag-count', 'mobile-bag-count'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const nextText = `[${itemCount}]`;
    if (el.textContent !== nextText) {
      el.textContent = nextText;
      el.classList.remove('bag-tick');
      void el.offsetWidth;
      el.classList.add('bag-tick');
    }
  });
}

