/* ---------------- VIEW 5: PASSWORDLESS OTP ACCOUNT & PRIVACY-SAFE GUEST TRACKING ---------------- */
function renderTimelineGrid(stage, stages) {
  return `
    <div class="grid grid-cols-2 sm:grid-cols-4 border border-ink font-mono text-xs text-center mb-4">
      ${stages.map((st, idx) => {
        const borderCls = [
          idx % 2 === 1 ? 'border-l border-ink' : '',
          idx >= 2 ? 'border-t sm:border-t-0 border-ink' : '',
          idx > 0 ? 'sm:border-l border-ink' : ''
        ].join(' ');
        const stateCls = idx + 1 <= stage ? 'bg-ink text-parchment font-semibold' : 'bg-parchment text-graphite';
        return `<div class="py-2 px-1 ${borderCls} ${stateCls}">${st}</div>`;
      }).join('')}
    </div>
  `;
}

function renderAccountView() {
  const stages = ['CONFIRMED', 'DISPATCHED', 'IN TRANSIT', 'DELIVERED'];
  const tracked = state.trackedOrder;
  const addr = userAddress();

  if (!state.user.loggedIn) {
    return `
      <div class="border-b border-hairline bg-parchment">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs tracking-widest text-graphite">
          <div>
            <button onclick="navigate('home')" class="hover:text-ink underline-offset-4 hover:underline">HOME</button>
            <span class="mx-2">/</span>
            <span class="text-ink font-medium">ACCOUNT &amp; TRACKING</span>
          </div>
          <span>${DEMO_MODE ? 'PREVIEW DATA · SET DEMO_MODE = false BEFORE LAUNCH' : 'NO PASSWORDS · GUEST CHECKOUT ALWAYS AVAILABLE'}</span>
        </div>
      </div>

      <section class="border-b border-ink bg-parchment">
        <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 lg:min-h-[540px]">
          <!-- Left 50%: Passwordless OTP Sign-In -->
          <div class="p-6 sm:p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
            <div>
              <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-3">PASSWORDLESS ACCESS</div>
              <h1 class="font-serif text-4xl sm:text-5xl leading-[1.06] mb-4">Sign in with OTP.</h1>
              <p class="text-sm sm:text-base text-graphite leading-relaxed mb-8 max-w-md">
                No passwords to remember. Enter the mobile number used at checkout to view your order history, live tracking, saved address, and <strong>5% MEDIQUS Refill Credit</strong>.
              </p>

              ${state.otpStep === 'phone' ? `
                <form onsubmit="requestAccountOTP(event)" class="max-w-md space-y-4">
                  <div>
                    <label for="acc-phone" class="block font-mono text-xs tracking-widest text-graphite mb-1.5">10-DIGIT MOBILE NUMBER *</label>
                    <input id="acc-phone" data-fmt="phone" required type="tel" inputmode="tel" value="${esc(state.otpPhoneInput)}" placeholder="98765 43210" ${state.busy.otp ? 'disabled' : ''}
                      class="w-full px-3.5 py-3.5 bg-parchment border border-ink font-sans text-sm focus:bg-linen" />
                  </div>
                  <button type="submit" ${state.busy.otp ? 'disabled' : ''} class="w-full btn-primary py-4 text-xs font-semibold">
                    ${state.busy.otp ? 'SENDING OTP...' : 'SEND 4-DIGIT OTP →'}
                  </button>
                </form>
              ` : `
                <form onsubmit="verifyAccountOTP(event)" class="max-w-md space-y-4">
                  <div class="p-3 border border-ink bg-linen font-mono text-xs">
                    OTP SENT TO +91 ${esc(fmtPhone(state.otpPhoneInput))} ${DEMO_MODE ? '· <span class="text-olive font-semibold">DEMO OTP: 1234 · DEMO NO: 9876543210</span>' : ''}
                  </div>
                  <div>
                    <label for="acc-otp" class="block font-mono text-xs tracking-widest text-graphite mb-1.5">ENTER 4-DIGIT OTP *</label>
                    <input id="acc-otp" required type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="1234" ${state.busy.otp ? 'disabled' : ''}
                      class="w-full px-3.5 py-3.5 bg-parchment border border-ink font-sans text-base tracking-[0.3em] focus:bg-linen" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <button type="button" onclick="resetAccountOTP()" ${state.busy.otp ? 'disabled' : ''} class="btn-secondary py-3.5 text-xs">← CHANGE NUMBER</button>
                    <button type="submit" ${state.busy.otp ? 'disabled' : ''} class="btn-checkout py-3.5 text-xs font-semibold">
                      ${state.busy.otp ? 'VERIFYING...' : 'VERIFY &amp; ENTER'}
                    </button>
                  </div>
                </form>
              `}
            </div>

            <div class="mt-8 pt-4 border-t border-hairline text-xs text-graphite">
              Prefer not to sign in? You can always check out as a guest via Express Checkout—your order automatically earns 5% Refill Credit tied to your mobile number.
            </div>
          </div>

          <!-- Right 50%: Privacy-Safe 2-Factor Guest Order Tracking -->
          <div class="p-6 sm:p-10 lg:p-16 bg-linen/50 flex flex-col justify-between">
            <div>
              <div class="font-mono text-xs tracking-[0.16em] text-olive font-semibold mb-3">GUEST ORDER TRACKING</div>
              <h2 class="font-serif text-4xl sm:text-5xl leading-[1.06] mb-4">Track without signing in.</h2>
              <p class="text-sm sm:text-base text-graphite leading-relaxed mb-8 max-w-md">
                Enter your Order ID and the mobile number used at checkout to inspect live dispatch status.
              </p>

              <form onsubmit="trackGuestOrder(event)" class="max-w-md space-y-4 mb-6">
                <div>
                  <label for="track-id" class="block font-mono text-xs tracking-widest text-graphite mb-1.5">ORDER ID *</label>
                  <input id="track-id" required type="text" value="${esc(state.trackQuery)}" placeholder="MDQ-2026-4812"
                    class="w-full px-3.5 py-3.5 bg-parchment border border-ink font-mono text-sm uppercase focus:bg-linen" />
                </div>
                <div>
                  <label for="track-phone" class="block font-mono text-xs tracking-widest text-graphite mb-1.5">MOBILE NUMBER USED AT CHECKOUT *</label>
                  <input id="track-phone" data-fmt="phone" required type="tel" inputmode="tel" value="${esc(state.trackPhone)}" placeholder="98765 43210"
                    class="w-full px-3.5 py-3.5 bg-parchment border border-ink font-sans text-sm focus:bg-linen" />
                </div>
                <button type="submit" class="w-full btn-checkout py-4 text-xs font-semibold">
                  TRACK DISPATCH STATUS
                </button>
              </form>

              ${tracked ? `
                <div class="max-w-md border border-ink bg-parchment p-5">
                  <div class="flex items-center justify-between font-mono text-xs pb-3 mb-4 border-b border-hairline">
                    <span class="font-semibold text-ink">${esc(tracked.id)}</span>
                    <span class="px-2 py-0.5 border border-olive text-olive font-semibold">${esc(tracked.status)}</span>
                  </div>
                  ${renderTimelineGrid(tracked.stage, stages)}
                  <div class="font-mono text-xs text-graphite space-y-1">
                    <div>COURIER: <span class="text-ink">${esc(fmtAwb(tracked.courier))}</span></div>
                    <div>ITEMS: <span class="text-ink">${tracked.items.map(i => `${i.qty}× ${PRODUCTS[i.id].shortName}`).join(' + ')}</span></div>
                  </div>
                </div>
              ` : `
                <div class="max-w-md border border-hairline bg-parchment p-4 font-mono text-xs text-graphite">
                  ${state.trackChecked ? 'No order matches that Order ID and mobile number. Check both and try again.' : 'Enter the Order ID from your confirmation and the mobile number used at checkout.'}${DEMO_MODE ? ' <span class="text-ink">Demo: MDQ-2026-4812 / 9876543210.</span>' : ''}
                </div>
              `}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* Logged-In Customer Portal (Locked Height Workspace — Zero Footer Shift) */
  return `
    <div class="border-b border-hairline bg-parchment">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between font-mono text-xs tracking-widest text-graphite">
        <div>
          <button onclick="navigate('home')" class="hover:text-ink underline-offset-4 hover:underline">HOME</button>
          <span class="mx-2">/</span>
          <span class="text-ink font-medium">MY ACCOUNT</span>
        </div>
        <span>SIGNED IN: +91 ${esc(fmtPhone(state.user.phone))}</span>
      </div>
    </div>

    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 lg:min-h-[max(720px,calc(100vh-132px))]">
        <aside class="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-ink p-6 sm:p-8 bg-linen/50 flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs text-amberpharma tracking-widest mb-1">MEDIQUS MEMBER</div>
            <div class="font-serif text-3xl text-ink mb-1">${esc(addr.name || state.user.name)}</div>
            <div class="font-mono text-xs text-graphite pb-6 mb-6 border-b border-hairline">+91 ${esc(fmtPhone(state.user.phone))}</div>

            <nav class="space-y-1 font-mono text-xs">
              ${[
                ['overview', 'OVERVIEW'],
                ['orders', `MY ORDERS (${userOrders().length})`],
                ['credit', `REFILL CREDIT (₹${userCredit()})`],
                ['address', 'SAVED ADDRESS']
              ].map(([tab, label]) => `
                <button onclick="setAccountTab('${tab}')" class="w-full text-left px-3.5 py-3 border-l-2 transition-colors ${state.accountTab === tab ? 'border-ink bg-parchment font-semibold text-ink' : 'border-transparent text-graphite hover:text-ink hover:bg-parchment/60'}">
                  ${label}
                </button>
              `).join('')}
            </nav>
          </div>

          <button onclick="logoutAccount()" class="mt-8 w-full btn-secondary py-3 text-xs text-center">
            SIGN OUT →
          </button>
        </aside>

        <div class="lg:col-span-9 p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
          ${state.accountTab === 'overview' ? `
            <div class="space-y-8">
              <div class="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-ink">
                <div class="p-5 border-r border-b border-ink bg-linen/50">
                  <div class="font-mono text-xs text-graphite">REFILL CREDIT</div>
                  <div class="font-mono text-2xl font-semibold text-olive mt-1">₹${userCredit()}</div>
                  <div class="text-xs text-graphite mt-1">Applied in your bag when signed in</div>
                </div>
                <div class="p-5 border-r border-b border-ink bg-parchment">
                  <div class="font-mono text-xs text-graphite">TOTAL ORDERS</div>
                  <div class="font-mono text-2xl font-semibold text-ink mt-1">${userOrders().length}</div>
                  <div class="text-xs text-graphite mt-1">5% credit earned on each</div>
                </div>
                <div class="p-5 border-r border-b border-ink bg-parchment">
                  <div class="font-mono text-xs text-graphite">NEXT REFILL</div>
                  <div class="font-mono text-lg font-semibold text-ink mt-1.5">${(() => {
                    const d = duoOffer();
                    if (d.available) return 'The Daily Duo';
                    if (d.inStock.length === 1) return PRODUCTS[d.inStock[0]].shortName;
                    return 'Restock Waitlist';
                  })()}</div>
                  ${duoBtn('mt-1 font-mono text-xs text-amberpharma underline underline-offset-4', `1-CLICK REORDER →`)}
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-4">
                  <h2 class="font-serif text-3xl">Latest Order &amp; Live Tracking</h2>
                  <button onclick="setAccountTab('orders')" class="font-mono text-xs underline underline-offset-4">VIEW ALL ORDERS</button>
                </div>
                ${userOrders()[0] ? renderOrderCard(userOrders()[0], stages) : renderEmptyState('No orders yet.', 'Your orders and live tracking appear here automatically once placed with this mobile number.', 'START WITH THE DAILY DUO →')}
              </div>
            </div>
          ` : state.accountTab === 'orders' ? `
            <div class="space-y-6">
              <div>
                <h2 class="font-serif text-4xl mb-2">Order History &amp; Tracking</h2>
                <p class="text-sm text-graphite">Track active dispatches or reorder your daily routine in one click.</p>
              </div>
              <div class="space-y-5">
                ${userOrders().length ? userOrders().map(o => renderOrderCard(o, stages)).join('') : renderEmptyState('No orders yet.', 'Your orders and live tracking will appear here after your first purchase. Orders placed as a guest with this mobile number show up automatically.', 'START WITH THE DAILY DUO →')}
              </div>
            </div>
          ` : state.accountTab === 'credit' ? `
            <div class="space-y-6">
              <div>
                <h2 class="font-serif text-4xl mb-2">MEDIQUS Refill Credit</h2>
                <p class="text-sm text-graphite leading-relaxed max-w-xl">
                  No confusing points or spin-the-wheel gimmicks. Every MEDIQUS order automatically earns <strong>5% Refill Credit in real ₹ rupees</strong>—ready to apply directly inside your Apothecary Bag on your next refill.
                </p>
              </div>

              <div class="border border-ink bg-linen p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div class="font-mono text-xs text-graphite">AVAILABLE BALANCE</div>
                  <div class="font-mono text-4xl font-semibold text-olive mt-1">₹${userCredit()}</div>
                  <div class="text-xs text-graphite mt-1">${userCredit() > 0 ? 'Valid for 180 days · Works alongside Daily Duo savings' : 'Earn 5% back on your first order · Valid for 180 days'}</div>
                </div>
                ${duoBtn('btn-primary px-6 py-4 text-xs font-semibold', `${userCredit() > 0 ? `APPLY ₹${userCredit()} TO DAILY DUO →` : 'SHOP THE DAILY DUO →'}`)}
              </div>

              ${userOrders().length === 0 ? renderEmptyState('No credit activity yet.', 'Every order earns 5% Refill Credit, shown here alongside any credit you spend.', 'EARN IT ON THE DAILY DUO →') : `
                <div class="border-t border-l border-ink font-mono text-xs">
                  <div class="grid grid-cols-4 bg-linen font-semibold">
                    <div class="p-3 border-r border-b border-ink">ORDER</div>
                    <div class="p-3 border-r border-b border-ink">DATE</div>
                    <div class="p-3 border-r border-b border-ink text-right">USED</div>
                    <div class="p-3 border-r border-b border-ink text-right">EARNED</div>
                  </div>
                  ${userOrders().map(o => `
                    <div class="grid grid-cols-4 bg-parchment">
                      <div class="p-3 border-r border-b border-ink">${esc(o.id)}</div>
                      <div class="p-3 border-r border-b border-ink text-graphite">${esc(o.date)}</div>
                      <div class="p-3 border-r border-b border-ink text-right text-graphite">${o.creditUsed ? '−₹' + o.creditUsed : '—'}</div>
                      <div class="p-3 border-r border-b border-ink text-right text-olive font-semibold">+₹${o.creditEarned}</div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          ` : `
            <div class="space-y-6">
              <div>
                <h2 class="font-serif text-4xl mb-2">Saved Delivery Address</h2>
                <p class="text-sm text-graphite">Auto-fills into Express Checkout for faster refills.</p>
              </div>
              <form onsubmit="saveAccountAddress(event)" class="max-w-lg border border-ink p-6 bg-parchment space-y-4">
                <div class="flex items-center justify-between font-mono text-xs pb-2 border-b border-hairline">
                  <span class="font-semibold">DEFAULT DELIVERY ADDRESS</span>
                  <span class="px-2 py-0.5 border border-olive text-olive">${addr.address ? 'ACTIVE' : 'NOT SET'}</span>
                </div>
                <div>
                  <label class="block font-mono text-xs text-graphite mb-1">RECIPIENT NAME</label>
                  <input id="saved-addr-name" required type="text" value="${esc(addr.name)}" placeholder="Full Name" class="w-full px-3 py-2.5 bg-parchment border border-ink font-sans text-sm focus:bg-linen" />
                </div>
                <div>
                  <label class="block font-mono text-xs text-graphite mb-1">STREET ADDRESS</label>
                  <input id="saved-addr-line" required type="text" value="${esc(addr.address)}" placeholder="Flat / Building / Street / City" class="w-full px-3 py-2.5 bg-parchment border border-ink font-sans text-sm focus:bg-linen" />
                </div>
                <div>
                  <label class="block font-mono text-xs text-graphite mb-1">PINCODE</label>
                  <input id="saved-addr-pin" data-fmt="pin" required type="text" pattern="[1-9][0-9]{5}" value="${esc(addr.pincode)}" placeholder="380015" class="w-full px-3 py-2.5 bg-parchment border border-ink font-mono text-sm focus:bg-linen" />
                </div>
                <button type="submit" class="btn-checkout px-6 py-3 text-xs font-semibold">
                  SAVE ADDRESS FOR CHECKOUT
                </button>
              </form>
            </div>
          `}
        </div>
      </div>
    </section>
  `;
}

function renderEmptyState(title, body, cta) {
  return `
    <div class="border border-ink bg-linen/50 p-8 sm:p-10 text-center">
      <p class="font-serif text-2xl sm:text-3xl mb-2">${title}</p>
      <p class="text-sm text-graphite mb-6 max-w-sm mx-auto leading-relaxed">${body}</p>
      ${duoBtn('btn-primary px-6 py-3.5 text-xs font-semibold', `${cta}`)}
    </div>
  `;
}

function renderOrderCard(ord, stages) {
  return `
    <div class="border border-ink bg-parchment p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs pb-4 mb-4 border-b border-hairline">
        <div>
          <span class="font-semibold text-ink">${esc(ord.id)}</span>
          <span class="text-graphite ml-3">${esc(ord.date)}</span>
        </div>
        <span class="px-2.5 py-0.5 border border-olive text-olive font-semibold">${esc(ord.status)}</span>
      </div>

      ${renderTimelineGrid(ord.stage, stages)}

      <div class="flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-xs">
        <div class="text-graphite">
          ${ord.items.map(i => `${i.qty} × ${PRODUCTS[i.id].shortName}`).join(' + ')} · <span class="text-ink font-semibold">₹${ord.total.toLocaleString('en-IN')}</span>
        </div>
        <button onclick="reorderItems('${esc(ord.id)}')" class="btn-secondary px-4 py-2 text-xs">
          REORDER ITEMS →
        </button>
      </div>
    </div>
  `;
}

function userCredit() {
  return state.user.loggedIn ? (state.credits[state.user.phone] || 0) : 0;
}

function userAddress() {
  return (state.user.loggedIn && state.addresses[state.user.phone])
    ? state.addresses[state.user.phone]
    : { name: '', address: '', pincode: '' };
}

function userOrders() {
  return state.orders.filter(o => cleanPhone(o.contact) === state.user.phone);
}

function toggleCredit(on) {
  state.applyCredit = on;
  renderDrawer();
}

function lookupOrder() {
  const id = normalizeOrderId(state.trackQuery);
  const ph = cleanPhone(state.trackPhone);
  state.trackedOrder = state.orders.find(o => o.id.toUpperCase() === id && cleanPhone(o.contact) === ph) || null;
  state.trackChecked = true;
}

function requestAccountOTP(e) {
  e.preventDefault();
  if (state.busy.otp) return;
  const _ph = normalizePhone(document.getElementById('acc-phone').value);
  if (!_ph) { showToast('ENTER A VALID 10-DIGIT MOBILE NUMBER'); return; }
  state.otpPhoneInput = _ph;
  state.busy.otp = true;
  renderApp();
  setTimeout(() => {
    state.busy.otp = false;
    state.otpStep = 'code';
    renderApp();
  }, SYNC_DELAY_MS);
}

function resetAccountOTP() {
  state.otpStep = 'phone';
  renderApp();
}

function verifyAccountOTP(e) {
  e.preventDefault();
  if (state.busy.otp) return;
  if (!DEMO_MODE) { showToast('SIGN-IN GOES LIVE WITH THE SHOPIFY BUILD'); return; }
  const code = document.getElementById('acc-otp').value.trim();
  if (code !== '1234') { showToast('INCORRECT OTP (USE 1234 IN DEMO)'); return; }

  state.busy.otp = true;
  renderApp();
  setTimeout(() => {
    state.busy.otp = false;
    state.user.loggedIn = true;
    state.user.phone = state.otpPhoneInput;
    state.checkoutForm.contact = state.user.phone;
    const a = userAddress();
    state.checkoutForm.name = a.name || '';
    state.checkoutForm.address = a.address || '';
    state.checkoutForm.pincode = a.pincode || state.pincode || '';
    updateActiveNav();
    renderApp();
    showToast('SIGNED IN VIA OTP');
  }, SYNC_DELAY_MS);
}

function logoutAccount() {
  state.user.loggedIn = false;
  state.user.phone = '';
  state.otpStep = 'phone';
  state.otpPhoneInput = '';
  state.accountTab = 'overview';
  state.applyCredit = true;
  state.trackedOrder = null;
  state.trackChecked = false;
  state.trackQuery = '';
  state.trackPhone = '';
  state.checkoutForm = { contact: '', name: '', address: '', pincode: state.pincode || '', payment: 'UPI' };
  updateActiveNav();
  renderApp();
  showToast('SIGNED OUT');
}

function setAccountTab(tab) {
  state.accountTab = tab;
  renderAppInPlace();
}

function saveAccountAddress(e) {
  e.preventDefault();
  const saved = {
    name: document.getElementById('saved-addr-name').value.trim(),
    address: document.getElementById('saved-addr-line').value.trim(),
    pincode: document.getElementById('saved-addr-pin').value.trim()
  };
  state.addresses[state.user.phone] = saved;
  state.checkoutForm.name = saved.name;
  state.checkoutForm.address = saved.address;
  state.checkoutForm.pincode = saved.pincode;
  renderApp();
  showToast('DELIVERY ADDRESS UPDATED');
}

function trackGuestOrder(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  state.trackQuery = document.getElementById('track-id').value.trim();
  state.trackPhone = document.getElementById('track-phone').value.trim();
  withButtonLock(btn, 'LOCATING DISPATCH...', () => {
    lookupOrder();
    renderApp();
  });
}

function reorderItems(orderId) {
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  let added = 0;
  const soldOut = [];
  ord.items.forEach(item => {
    if (stockOf(item.id) <= 0) {
      soldOut.push(PRODUCTS[item.id].shortName);
      return;
    }
    const cap = maxQty(item.id);
    const existing = state.cart.find(c => c.id === item.id);
    if (existing) existing.qty = Math.min(cap, existing.qty + item.qty);
    else state.cart.push({ id: item.id, qty: Math.min(cap, item.qty) });
    added++;
  });
  if (added === 0) {
    showToast('ITEMS IN THIS ORDER ARE CURRENTLY SOLD OUT');
    return;
  }
  persistBag();
  updateBagBadge();
  openCart('cart');
  if (soldOut.length) {
    showToast(`${soldOut.join(' & ').toUpperCase()} SOLD OUT · ADDED IN-STOCK ITEMS`);
  }
}

