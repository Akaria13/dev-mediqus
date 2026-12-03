/* -----------------------------------------------------------------------
 * 9. SLIDE-OUT CART & PREPAID GUEST EXPRESS CHECKOUT DRAWER
 * --------------------------------------------------------------------- */
function openCart(mode = 'cart') {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop) return;
  state._returnFocus = document.activeElement;
  state.drawerOpen = true;
  state.drawerMode = mode;
  drawer.inert = false;
  backdrop.classList.remove('opacity-0', 'pointer-events-none');
  drawer.classList.remove('translate-x-full');
  document.documentElement.classList.add('drawer-open');
  document.body.style.overflow = 'hidden';
  renderDrawer();
  drawer.focus();
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop) return;
  state.drawerOpen = false;
  INV_NOTICES = [];
  backdrop.classList.add('opacity-0', 'pointer-events-none');
  drawer.classList.add('translate-x-full');
  document.documentElement.classList.remove('drawer-open');
  document.body.style.overflow = '';
  drawer.inert = true;
  if (state._returnFocus && state._returnFocus.focus) state._returnFocus.focus();
}

function setDrawerMode(mode) {
  state.drawerMode = mode;
  renderDrawer();
}

function renderDrawer() {
  const titleEl = document.getElementById('drawer-title');
  const badgeEl = document.getElementById('drawer-step-badge');
  const contentEl = document.getElementById('drawer-content');
  const footerEl = document.getElementById('drawer-footer');
  if (!titleEl || !badgeEl || !contentEl || !footerEl) return;
  if (state.drawerMode !== 'receipt') {
    const _n = reconcileCart();
    if (_n.length && state.drawerMode === 'checkout') state.drawerMode = 'cart';
  }
  const totals = getCartTotals();

  if (state.drawerMode === 'cart') {
    titleEl.textContent = `APOTHECARY BAG [${totals.itemCount}]`;
    badgeEl.textContent = 'STEP 01/02';

    if (state.cart.length === 0) {
      contentEl.innerHTML = `
        <div class="min-h-full flex flex-col">
          ${renderInventoryNotices()}
          <div class="p-8 text-center flex flex-col items-center justify-center flex-1">
            <div class="font-mono text-xs tracking-widest text-graphite mb-3">YOUR APOTHECARY BAG IS EMPTY</div>
            <p class="font-serif text-3xl mb-6">Begin with The Essential Two.</p>
            ${duoBtn('btn-primary px-6 py-4 text-xs font-semibold mb-3 w-full', `ADD THE DAILY DUO — ${fmtINR(duoPrice())}`)}
            <button onclick="closeCart()" class="btn-secondary px-6 py-3 text-xs w-full">
              CONTINUE EXPLORING
            </button>
          </div>
        </div>
      `;
      footerEl.innerHTML = '';
      return;
    }

    const duoUnlocked = totals.duoPairs > 0;
    const duoProgress = (duoUnlocked || !duoOffer().available) ? 100 : 50;

    /* Only show exact delivery dates when visitor has entered a real pincode */
    const knownPin = state.pincode || state.checkoutForm.pincode || '';
    const fmt = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    const etaLabel = knownPin
      ? `[✓] ARRIVES ${fmt(estimateDelivery(knownPin).a).toUpperCase()} – ${fmt(estimateDelivery(knownPin).b).toUpperCase()}`
      : '[✓] FREE EXPRESS SHIPPING · 2–5 DAYS';

    let upsellHTML = '';
    if (totals.hasSunscreen && !totals.hasCleanser && stockStatus('cleanser') !== 'out') {
      upsellHTML = `
        <div class="mx-5 mt-4 p-4 border border-ink bg-linen">
          <div class="font-mono text-xs text-amberpharma font-semibold tracking-wider mb-1">GOES WELL WITH · SAVE EXTRA ₹199</div>
          <div class="text-sm font-semibold">Add full-size Balancing Cleanser (150 ml)</div>
          <div class="text-xs text-graphite mt-1 mb-3">Unlocks Daily Duo pricing (${fmtINR(duoPrice())} total) + 5% Refill Credit.</div>
          <button onclick="addToCart('cleanser', true, 'cart')" class="w-full btn-primary py-2.5 text-xs font-semibold">
            + ADD BALANCING CLEANSER — ₹800 (INSTEAD OF ₹999)
          </button>
        </div>
      `;
    } else if (totals.hasCleanser && !totals.hasSunscreen && stockStatus('sunscreen') !== 'out') {
      upsellHTML = `
        <div class="mx-5 mt-4 p-4 border border-ink bg-linen">
          <div class="font-mono text-xs text-amberpharma font-semibold tracking-wider mb-1">GOES WELL WITH · SAVE EXTRA ₹199</div>
          <div class="text-sm font-semibold">Add full-size Daily Shield SPF 50+ (50 ml)</div>
          <div class="text-xs text-graphite mt-1 mb-3">Unlocks Daily Duo pricing (${fmtINR(duoPrice())} total) + 5% Refill Credit.</div>
          <button onclick="addToCart('sunscreen', true, 'cart')" class="w-full btn-primary py-2.5 text-xs font-semibold">
            + ADD DAILY SHIELD — ₹1,100 (INSTEAD OF ₹1,299)
          </button>
        </div>
      `;
    }

    if (!upsellHTML && !duoOffer().available) {
      const onlyId = totals.hasSunscreen ? 'sunscreen' : (totals.hasCleanser ? 'cleanser' : null);
      const itemLine = onlyId ? state.cart.find(i => i.id === onlyId) : null;
      if (onlyId && itemLine && itemLine.qty === 1 && stockOf(onlyId) >= 2) {
        upsellHTML = `
          <div class="mx-5 mt-4 p-4 border border-ink bg-linen">
            <div class="font-mono text-xs text-amberpharma font-semibold tracking-wider mb-1">TWIN PACK · SAVE ${fmtINR(TWIN_SAVE)}</div>
            <div class="text-sm font-semibold">Add a 2nd ${PRODUCTS[onlyId].shortName}</div>
            <div class="text-xs text-graphite mt-1 mb-3">Keep one at home and one in your bag while our paired SKU restocks.</div>
            <button onclick="addTwinPack('${onlyId}', this)" class="w-full btn-checkout py-2.5 text-xs font-semibold">
              + ADD 2ND BOTTLE &amp; SAVE ${fmtINR(TWIN_SAVE)}
            </button>
          </div>
        `;
      }
    }

    contentEl.innerHTML = `
      ${renderInventoryNotices()}
      <!-- 2-Step Zeigarnik Routine Meter (01 SHIELD / 02 WASH) -->
      <div class="px-5 py-3.5 border-b border-hairline bg-parchment">
        ${duoOffer().available ? `
          <div class="grid grid-cols-2 gap-2 font-mono text-xs mb-2">
            <div class="px-2.5 py-1.5 border border-ink text-center ${totals.hasSunscreen ? 'bg-ink text-parchment font-semibold' : 'bg-parchment text-graphite'}">01 SHIELD ${totals.hasSunscreen ? '✓' : ''}</div>
            <div class="px-2.5 py-1.5 border border-ink text-center ${totals.hasCleanser ? 'bg-ink text-parchment font-semibold' : 'bg-parchment text-graphite'}">02 WASH ${totals.hasCleanser ? '✓' : ''}</div>
          </div>
          <div class="font-mono text-xs text-olive font-semibold">
            ${duoUnlocked ? `[✓] DAILY SYSTEM COMPLETE · ${fmtINR(DUO_DISCOUNT)} SAVED` : `ROUTINE 50% COMPLETE · ADD STEP ${totals.hasSunscreen ? '02' : '01'} TO SAVE ${fmtINR(DUO_DISCOUNT)}`}
          </div>
        ` : `
          <div class="font-mono text-xs text-olive font-semibold">
            ${totals.twinDiscount > 0 ? `[✓] FREE SHIPPING + ${fmtINR(totals.twinDiscount)} TWIN PACK SAVED` : '[✓] LAUNCH FREE EXPRESS SHIPPING UNLOCKED'}
          </div>
        `}
      </div>

      <!-- Cart Items -->
      <div class="divide-y divide-hairline">
        ${state.cart.map(item => {
          const p = PRODUCTS[item.id];
          const isItemSyncing = state.busy.cartItem === p.id;
          const atMax = item.qty >= maxQty(p.id);
          return `
            <div class="p-5 flex gap-4 transition-opacity duration-150 ${isItemSyncing ? 'opacity-60 pointer-events-none' : ''}">
              <div class="w-16 h-20 bg-linen border border-hairline flex items-center justify-center shrink-0 overflow-hidden">
                ${p.id === 'sunscreen' ? renderSunscreenSVG('h-16') : renderCleanserSVG('h-16')}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex justify-between items-start gap-2">
                  <div>
                    <div class="font-mono text-xs text-amberpharma">${p.stepTag}</div>
                    <div class="text-sm font-semibold truncate">${p.shortName}</div>
                    <div class="font-mono text-xs text-graphite">${p.format}</div>
                  </div>
                  <button onclick="removeFromCart('${p.id}')" ${state.busy.cartSync ? 'disabled' : ''} class="font-mono text-xs text-graphite hover:text-ink underline inline-flex items-center justify-center min-h-[44px] min-w-[44px] -m-2">REMOVE</button>
                </div>

                <div class="flex items-center justify-between mt-3">
                  <div class="inline-flex items-center border border-ink font-mono text-xs">
                    <button onclick="updateQty('${p.id}', -1)" ${state.busy.cartSync ? 'disabled' : ''} class="min-w-[44px] min-h-[44px] hover:bg-linen" aria-label="Decrease quantity">−</button>
                    <span class="min-w-[2.4rem] min-h-[44px] inline-flex items-center justify-center border-x border-ink">${isItemSyncing ? '<span class="sync-dots">···</span>' : item.qty}</span>
                    <button onclick="updateQty('${p.id}', 1)" ${state.busy.cartSync || atMax ? 'disabled' : ''} title="${atMax ? (stockOf(p.id) < MAX_QTY_PER_SKU ? `Only ${stockOf(p.id)} in stock` : `Maximum ${MAX_QTY_PER_SKU} units per product`) : 'Increase quantity'}" class="min-w-[44px] min-h-[44px] hover:bg-linen" aria-label="Increase quantity">+</button>
                  </div>
                  <div class="font-mono text-right">
                    <span class="text-xs text-graphite line-through mr-1.5">₹${(p.mrp * item.qty).toLocaleString('en-IN')}</span>
                    <span class="text-xs font-semibold">₹${(p.price * item.qty).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      ${upsellHTML}

      <!-- Itemized Savings & 5% Refill Credit Summary -->
      <div class="m-5 p-4 border border-hairline bg-parchment space-y-2 font-mono text-xs">
        ${totals.duoDiscount > 0 ? `
          <div class="flex justify-between text-olive">
            <span>THE DAILY DUO SAVINGS</span>
            <span>−₹${totals.duoDiscount.toLocaleString('en-IN')}</span>
          </div>
        ` : ''}
        ${totals.twinDiscount > 0 ? `
          <div class="flex justify-between text-olive">
            <span>TWIN PACK SAVINGS</span>
            <span>−₹${totals.twinDiscount.toLocaleString('en-IN')}</span>
          </div>
        ` : ''}
        ${totals.creditBalance > 0 ? `
          <label class="flex items-center justify-between gap-3 text-olive cursor-pointer">
            <span class="flex items-center gap-2"><input type="checkbox" ${state.applyCredit ? 'checked' : ''} onchange="toggleCredit(this.checked)" class="accent-[#1B1A17]" /> USE REFILL CREDIT (₹${totals.creditBalance} AVAILABLE)</span>
            <span>${totals.creditApplied > 0 ? '−₹' + totals.creditApplied : '—'}</span>
          </label>` : ''}
        <div class="flex justify-between text-olive">
          <span>LAUNCH EXPRESS SHIPPING</span>
          <span>FREE</span>
        </div>
        <div class="flex justify-between text-olive pt-2 border-t border-hairline">
          <span>5% REFILL CREDIT EARNED</span>
          <span>+₹${totals.creditToEarn}</span>
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      ${state.busy.cartSync ? '<div class="sync-bar" aria-hidden="true"></div>' : ''}
      <div class="flex items-center justify-between font-mono text-xs text-olive mb-1.5">
        <span>${etaLabel}</span>
        <span>SAVING ₹${totals.totalSavings.toLocaleString('en-IN')}</span>
      </div>
      <div class="flex justify-between font-mono text-sm font-semibold mb-3">
        <span>TOTAL</span>
        <span>${state.busy.cartSync ? '<span class="sync-dots">···</span>' : `₹${totals.grandTotal.toLocaleString('en-IN')}`}</span>
      </div>
      <button onclick="setDrawerMode('checkout')" ${state.busy.cartSync ? 'disabled' : ''} class="w-full btn-checkout py-3.5 text-xs font-semibold">
        ${state.busy.cartSync ? 'UPDATING BAG...' : 'CHECKOUT →'}
      </button>
      <div class="mt-2.5 text-center font-mono text-[11px] text-graphite">
        ${state.user.loggedIn
          ? `Signed in (+91 ${esc(fmtPhone(state.user.phone))})${totals.creditApplied > 0 ? ` · ₹${totals.creditApplied} Credit applied` : ''} · UPI &amp; Cards`
          : 'No password needed · Free express shipping · UPI &amp; Cards'}
      </div>
    `;
  } else if (state.drawerMode === 'checkout') {
    titleEl.textContent = state.user.loggedIn ? 'EXPRESS CHECKOUT' : 'CHECKOUT';
    badgeEl.textContent = 'STEP 02/02';

    contentEl.innerHTML = `
      <form id="checkout-form" onsubmit="submitOrder(event)" class="p-5 space-y-4">
        <div class="flex items-center justify-between">
          <button type="button" onclick="setDrawerMode('cart')" class="font-mono text-xs text-graphite hover:text-ink">
            ← BACK TO BAG
          </button>
          <span class="font-mono text-xs text-olive">${state.user.loggedIn ? 'SIGNED IN · 1-TAP' : 'NO PASSWORD NEEDED'}</span>
        </div>

        <!-- Compact Order & Credit Summary (Always Visible Even on Direct Express Checkout) -->
        <div class="p-3.5 border border-hairline bg-linen/50 font-mono text-xs space-y-1.5">
          <div class="flex justify-between text-ink font-semibold">
            <span>${state.cart.map(i => `${i.qty}× ${PRODUCTS[i.id].shortName}`).join(' + ')}</span>
            <span>₹${totals.afterDuoSubtotal.toLocaleString('en-IN')}</span>
          </div>
          ${totals.duoDiscount > 0 ? `<div class="flex justify-between text-olive"><span>DAILY DUO SAVINGS</span><span>−₹${totals.duoDiscount}</span></div>` : ''}
          ${totals.twinDiscount > 0 ? `<div class="flex justify-between text-olive"><span>TWIN PACK SAVINGS</span><span>−₹${totals.twinDiscount}</span></div>` : ''}
          ${totals.creditBalance > 0 ? `
            <label class="flex items-center justify-between gap-2 text-olive cursor-pointer pt-1">
              <span class="flex items-center gap-2"><input type="checkbox" ${state.applyCredit ? 'checked' : ''} onchange="syncCheckoutInputs(); toggleCredit(this.checked)" class="accent-[#1B1A17]" /> APPLY ₹${totals.creditBalance} REFILL CREDIT</span>
              <span>${totals.creditApplied > 0 ? '−₹' + totals.creditApplied : '—'}</span>
            </label>` : ''}
          <div class="flex justify-between text-olive">
            <span>LAUNCH EXPRESS SHIPPING</span>
            <span>FREE</span>
          </div>
        </div>

        ${state.user.loggedIn ? `
        <div class="px-3.5 py-2.5 border border-olive/40 bg-linen/50 flex items-center justify-between font-mono text-xs">
          <span class="text-graphite">VERIFIED MOBILE</span>
          <span class="text-ink font-semibold">+91 ${esc(fmtPhone(state.user.phone))} ✓</span>
          <input type="hidden" id="chk-contact" value="${esc(state.user.phone)}" />
        </div>
        ` : `
        <div>
          <label class="block font-mono text-xs tracking-widest text-graphite mb-1">MOBILE NUMBER (TRACKING &amp; REFILL CREDIT) *</label>
          <input required type="tel" inputmode="tel" autocomplete="tel-national" title="10-digit Indian mobile number" id="chk-contact" data-fmt="phone" value="${esc(fmtPhone(state.checkoutForm.contact))}" placeholder="98765 43210"
            class="w-full px-3.5 py-3 bg-parchment border border-ink font-sans text-sm focus:outline-none focus:bg-linen" />
        </div>
        `}

        <div>
          <label class="block font-mono text-xs tracking-widest text-graphite mb-1">FULL NAME *</label>
          <input required type="text" id="chk-name" autocomplete="name" value="${esc(state.checkoutForm.name)}" placeholder="Recipient Name"
            class="w-full px-3.5 py-3 bg-parchment border border-ink font-sans text-sm focus:outline-none focus:bg-linen" />
        </div>

        <div class="grid grid-cols-3 gap-3">
          <div class="col-span-2">
            <label class="block font-mono text-xs tracking-widest text-graphite mb-1">DELIVERY ADDRESS *</label>
            <input required type="text" id="chk-address" autocomplete="street-address" value="${esc(state.checkoutForm.address)}" placeholder="Flat / Building / Street"
              class="w-full px-3.5 py-3 bg-parchment border border-ink font-sans text-sm focus:outline-none focus:bg-linen" />
          </div>
          <div>
            <label class="block font-mono text-xs tracking-widest text-graphite mb-1">PINCODE *</label>
            <input required type="text" id="chk-pincode" data-fmt="pin" value="${esc(state.checkoutForm.pincode)}" placeholder="380015" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{5}" title="6-digit pincode"
              class="w-full px-3.5 py-3 bg-parchment border border-ink font-mono text-sm focus:outline-none focus:bg-linen" />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between font-mono text-xs tracking-widest text-graphite mb-2">
            <span>PREPAID PAYMENT METHOD</span>
            <span class="text-olive">100% SECURE</span>
          </div>
          <div class="grid grid-cols-1 gap-2 font-mono text-xs">
            ${[
              { id: 'UPI', label: 'UPI (GPay / PhonePe / Paytm)', tag: 'INSTANT' },
              { id: 'CARD', label: 'CREDIT / DEBIT CARD', tag: 'VISA / MC / RUPAY' },
              { id: 'NETBANKING', label: 'NETBANKING', tag: 'ALL BANKS' }
            ].map(pm => `
              <label class="flex items-center justify-between p-3 border border-ink cursor-pointer ${state.checkoutForm.payment === pm.id ? 'bg-ink text-parchment' : 'bg-parchment hover:bg-linen'}">
                <span class="flex items-center gap-2.5">
                  <input type="radio" name="payment" value="${pm.id}" ${state.checkoutForm.payment === pm.id ? 'checked' : ''} onchange="selectPayment('${pm.id}')" class="accent-ink" />
                  <span>${pm.label}</span>
                </span>
                <span class="text-xs ${state.checkoutForm.payment === pm.id ? 'text-uv font-semibold' : 'text-graphite'}">${pm.tag}</span>
              </label>
            `).join('')}
          </div>
        </div>
      </form>
    `;

    footerEl.innerHTML = `
      ${state.busy.checkout ? '<div class="sync-bar" aria-hidden="true"></div>' : ''}
      <div class="flex justify-between font-mono text-xs text-olive mb-1.5">
        <span>REFILL CREDIT EARNED ON ORDER</span>
        <span>+₹${totals.creditToEarn}</span>
      </div>
      <div class="flex justify-between font-mono text-sm font-semibold mb-3">
        <span>PAYABLE (${totals.itemCount} ITEMS)</span>
        <span>₹${totals.grandTotal.toLocaleString('en-IN')}</span>
      </div>
      <button type="submit" form="checkout-form" ${state.busy.checkout ? 'disabled' : ''} class="w-full btn-checkout py-3.5 text-xs font-semibold">
        ${state.busy.checkout ? `AUTHORIZING ${state.checkoutForm.payment}...` : `PAY &amp; PLACE ORDER — ₹${totals.grandTotal.toLocaleString('en-IN')}`}
      </button>
      <p class="mt-2.5 text-xs text-graphite text-center">Free launch shipping · Dispatched in 24 hrs · 14-day returns</p>
    `;
  } else if (state.drawerMode === 'payment_failed') {
    /* Invisible on Happy Path · Triggered Only by Gateway Timeout / Decline Callback */
    titleEl.textContent = 'PAYMENT RECOVERY';
    badgeEl.textContent = 'BAG SAVED';

    contentEl.innerHTML = `
      <div class="p-6 space-y-5">
        <div class="border border-ink bg-linen p-5" style="border-left: 3px solid #8C5327;">
          <div class="font-mono text-xs tracking-widest text-amberpharma font-semibold mb-1.5">PAYMENT NOT COMPLETED · BAG SAVED</div>
          <p class="font-serif text-2xl text-ink mb-2">No amount was charged.</p>
          <p class="text-sm text-graphite leading-relaxed">
            ${esc(state.paymentError || 'Your UPI app or bank timed out before confirming payment. Your bag and savings are intact.')}
          </p>
        </div>

        <div class="border border-hairline bg-parchment p-4 font-mono text-xs space-y-2">
          <div class="text-graphite">SAVED ITEMS (${totals.itemCount})</div>
          ${state.cart.map(i => `
            <div class="flex justify-between text-ink">
              <span>${i.qty} × ${PRODUCTS[i.id].shortName}</span>
              <span>₹${(PRODUCTS[i.id].price * i.qty).toLocaleString('en-IN')}</span>
            </div>
          `).join('')}
          <div class="flex justify-between font-semibold text-sm pt-2 border-t border-hairline">
            <span>PAYABLE TOTAL</span>
            <span>₹${totals.grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <p class="text-xs text-graphite leading-relaxed">
          If money was debited by your bank, it is reversed automatically within 5–7 business days.
        </p>
      </div>
    `;

    footerEl.innerHTML = `
      <div class="space-y-2.5">
        <button onclick="retryPaymentWith('${esc(state.checkoutForm.payment)}')" class="w-full btn-primary py-3.5 text-xs font-semibold">
          RETRY ${esc(state.checkoutForm.payment)} PAYMENT — ₹${totals.grandTotal.toLocaleString('en-IN')}
        </button>
        <button onclick="retryPaymentWith('${state.checkoutForm.payment === 'UPI' ? 'CARD' : 'UPI'}')" class="w-full btn-secondary py-3 text-xs font-semibold">
          SWITCH TO ${state.checkoutForm.payment === 'UPI' ? 'CARD / NETBANKING' : 'UPI'} →
        </button>
      </div>
    `;
  } else if (state.drawerMode === 'receipt' && state.lastOrder) {
    const ord = state.lastOrder;
    titleEl.textContent = 'ORDER CONFIRMED';
    badgeEl.textContent = 'CONFIRMED';

    contentEl.innerHTML = `
      ${renderConfirmationHero(ord)}
      <div class="p-6 font-mono text-xs">
        <div class="border border-ink bg-parchment p-5">
          <div class="flex justify-between items-center border-b border-ink pb-3 mb-4">
            <span class="font-semibold tracking-[0.22em]">MEDIQUS</span>
            <span class="px-2 py-0.5 border border-olive text-olive text-xs">[CONFIRMED]</span>
          </div>

          ${ord.creditEarned > 0 ? `
            <!-- Post-Purchase Refill Credit Issued Block (Zero Pre-Purchase Clutter · High Day-45 Recall) -->
            <div class="mb-5 p-3.5 bg-linen border border-ink" style="border-left: 3px solid #F0C419;">
              <div class="flex items-center justify-between text-xs tracking-wider text-graphite mb-1">
                <span class="font-semibold text-ink">REFILL CREDIT ISSUED</span>
                <span>VALID 180 DAYS</span>
              </div>
              <div class="font-sans text-base font-semibold text-olive">
                ₹${ord.creditEarned.toLocaleString('en-IN')} added to +91 ${esc(fmtPhone(ord.contact))}
              </div>
              <div class="font-sans text-xs text-graphite mt-0.5">
                Applied automatically in your bag on your next refill.
              </div>
            </div>
          ` : ''}

          <div class="space-y-1.5 text-xs mb-5">
            <div class="flex justify-between"><span class="text-graphite">ORDER ID:</span><span class="font-semibold">${esc(ord.id)}</span></div>
            <div class="flex justify-between"><span class="text-graphite">DATE:</span><span>${esc(ord.date)}</span></div>
            <div class="flex justify-between"><span class="text-graphite">RECIPIENT:</span><span>${esc(ord.name)}</span></div>
            <div class="flex justify-between"><span class="text-graphite">PINCODE:</span><span>${esc(ord.pincode)}</span></div>
            <div class="flex justify-between"><span class="text-graphite">PAYMENT:</span><span>${esc(ord.payment)}</span></div>
          </div>

          <div class="border-t border-b border-hairline py-3 mb-4 space-y-2">
            ${ord.items.map(i => `
              <div class="flex justify-between">
                <span>${i.qty} × ${PRODUCTS[i.id].shortName}</span>
                <span>₹${(PRODUCTS[i.id].price * i.qty).toLocaleString('en-IN')}</span>
              </div>
            `).join('')}
          </div>

          <div class="space-y-1.5 mb-3">
            ${(() => {
              const sub = ord.items.reduce((s, i) => s + PRODUCTS[i.id].price * i.qty, 0);
              const row = (label, val, cls = 'text-graphite') => `<div class="flex justify-between ${cls}"><span>${label}</span><span>${val}</span></div>`;
              return row('ITEMS SUBTOTAL', '₹' + sub.toLocaleString('en-IN'))
                + (ord.duoDiscount ? row('THE DAILY DUO SAVINGS', '−₹' + ord.duoDiscount.toLocaleString('en-IN'), 'text-olive') : '')
                + (ord.twinDiscount ? row('TWIN PACK SAVINGS', '−₹' + ord.twinDiscount.toLocaleString('en-IN'), 'text-olive') : '')
                + (ord.creditUsed ? row('REFILL CREDIT USED', '−₹' + ord.creditUsed.toLocaleString('en-IN'), 'text-olive') : '')
                + row('LAUNCH EXPRESS SHIPPING', 'FREE', 'text-olive');
            })()}
          </div>
          <div class="flex justify-between text-sm font-semibold pt-3 border-t border-ink">
            <span>TOTAL PAID</span>
            <span>₹${ord.total.toLocaleString('en-IN')}</span>
          </div>
          <div class="text-xs text-olive mt-1">TOTAL SAVINGS: ₹${ord.savings.toLocaleString('en-IN')}</div>
        </div>

        <p class="text-xs text-graphite mt-5 leading-relaxed">
          Order confirmation dispatched to +91 ${esc(fmtPhone(ord.contact))}. Track anytime using Order ID <strong class="text-ink">${esc(ord.id)}</strong>.
        </p>
      </div>
    `;

    footerEl.innerHTML = `
      <button onclick="trackLastOrder()" class="w-full btn-checkout py-3.5 text-xs font-semibold">
        TRACK THIS ORDER →
      </button>
      <button onclick="closeCart()" class="w-full btn-secondary py-3.5 text-xs mt-2">CONTINUE SHOPPING</button>
    `;
  }
}


function renderConfirmationHero(ord) {
  const fmt = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const pin = String(ord.pincode || '').replace(/\D/g, '');
  const eta = /^[1-9][0-9]{5}$/.test(pin) ? estimateDelivery(pin) : null;
  const first = esc((ord.name || '').trim().split(' ')[0] || 'there');
  const has = id => ord.items.some(i => i.id === id);
  const step = (n, t, d) => `<li class="flex gap-3"><span class="shrink-0 w-7 h-7 border border-ink flex items-center justify-center font-mono text-xs font-semibold">${n}</span><div><div class="text-sm font-semibold text-ink">${t}</div><div class="text-sm text-graphite leading-relaxed">${d}</div></div></li>`;
  return `
    <div class="px-6 pt-8 pb-2">
      <div class="font-mono text-xs tracking-[0.18em] text-olive font-semibold mb-2">[✓] ORDER CONFIRMED</div>
      <h3 class="font-serif text-4xl leading-[1.05] mb-3">Thank you, ${first}.</h3>
      <p class="text-base text-ink/90 leading-relaxed mb-6">Your order goes to packing now. We will send tracking to +91 ${esc(fmtPhone(ord.contact))} as soon as it ships.</p>
      <ol class="space-y-4 border border-ink bg-linen p-5 mb-5">
        ${step(1, 'Packed and dispatched', 'Within 24 business hours. Orders confirmed before 2 PM IST usually ship the same working day.')}
        ${step(2, 'On its way', 'A tracking link arrives on your mobile.')}
        ${step(3, 'At your door', eta ? `Estimated ${fmt(eta.a)} to ${fmt(eta.b)}.` : 'Usually 2 to 5 working days.')}
      </ol>
      <div class="border border-hairline p-5 mb-2">
        <div class="font-mono text-xs tracking-widest text-graphite mb-2">YOUR FIRST WEEK</div>
        <ul class="space-y-2 text-sm text-ink/90 leading-relaxed list-disc pl-5">
          <li>Patch-test first: dab a little on your inner forearm and wait 24 hours before using it on your face.</li>
          ${has('sunscreen') ? '<li>Daily Shield: apply generously every morning and reapply every 2 to 3 hours outdoors.</li>' : ''}
          ${has('cleanser') ? '<li>Balancing Cleanser: massage onto damp skin and rinse. Full directions are on the pack.</li>' : ''}
        </ul>
      </div>
    </div>`;
}

/* Gateway Failure Recovery Hook (Call from Razorpay / Shopify Payments onerror or timeout) */
function syncCheckoutInputs() {
  const contactEl = document.getElementById('chk-contact');
  const nameEl = document.getElementById('chk-name');
  const addressEl = document.getElementById('chk-address');
  const pincodeEl = document.getElementById('chk-pincode');
  if (contactEl) state.checkoutForm.contact = contactEl.value.trim();
  if (nameEl) state.checkoutForm.name = nameEl.value.trim();
  if (addressEl) state.checkoutForm.address = addressEl.value.trim();
  if (pincodeEl) state.checkoutForm.pincode = pincodeEl.value.trim();
}

function selectPayment(method) {
  syncCheckoutInputs();
  state.checkoutForm.payment = method;
  renderDrawer();
}

function trackLastOrder() {
  if (!state.lastOrder) return;
  state.trackQuery = state.lastOrder.id;
  state.trackPhone = state.lastOrder.contact;
  lookupOrder();
  closeCart();
  navigate('account');
}

function handlePaymentFailure(reason = '') {
  state.busy.checkout = false;
  state.paymentError = reason;
  state.drawerMode = 'payment_failed';
  renderDrawer();
}

function retryPaymentWith(method) {
  state.checkoutForm.payment = method;
  state.paymentError = '';
  state.drawerMode = 'checkout';
  renderDrawer();
}

function submitOrder(e) {
  e.preventDefault();
  if (state.busy.checkout) return;
  const _n = reconcileCart();
  if (_n.length) { state.drawerMode = 'cart'; renderDrawer(); return; }
  const _phone = normalizePhone(document.getElementById('chk-contact').value);
  if (!_phone) { showToast('ENTER A VALID 10-DIGIT MOBILE NUMBER'); document.getElementById('chk-contact').focus(); return; }
  if (!/^[1-9][0-9]{5}$/.test(document.getElementById('chk-pincode').value.replace(/\D/g, ''))) { showToast('ENTER A VALID 6-DIGIT PINCODE'); document.getElementById('chk-pincode').focus(); return; }
  syncCheckoutInputs();
  const rawContact = document.getElementById('chk-contact').value.trim();
  const recipientName = document.getElementById('chk-name').value.trim();
  const deliveryAddr = document.getElementById('chk-address').value.trim();
  const deliveryPin = document.getElementById('chk-pincode').value.trim();

  state.busy.checkout = true;
  renderDrawer();

  // On Shopify: replace timeout with Razorpay / Shopify Checkout payment authorization promise
  setTimeout(() => {
    const totals = getCartTotals();
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `MDQ-2026-${randNum}`;
    const dateStr = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
    const ownerPhone = state.user.loggedIn ? state.user.phone : cleanPhone(rawContact);

    const newOrder = {
      id: orderId,
      date: dateStr,
      status: 'CONFIRMED',
      stage: 1,
      courier: 'Assigning Courier Partner · Dispatching in 24 hrs',
      contact: ownerPhone,
      name: recipientName,
      address: deliveryAddr,
      pincode: deliveryPin,
      payment: state.checkoutForm.payment,
      items: JSON.parse(JSON.stringify(state.cart)),
      total: totals.grandTotal,
      savings: totals.totalSavings,
      creditEarned: totals.creditToEarn,
      creditUsed: totals.creditApplied,
      duoDiscount: totals.duoDiscount,
    twinDiscount: totals.twinDiscount || 0,
      shipping: 0
    };

    state.lastOrder = newOrder;
    commitInventory(newOrder.items);
    state.orders.unshift(newOrder);
    if (state.user.loggedIn && totals.creditApplied) {
      state.credits[state.user.phone] = Math.max(0, userCredit() - totals.creditApplied);
    }
    state.credits[ownerPhone] = (state.credits[ownerPhone] || 0) + totals.creditToEarn;
    if (state.user.loggedIn && !state.addresses[state.user.phone]?.address) {
      state.addresses[state.user.phone] = { name: newOrder.name, address: newOrder.address, pincode: newOrder.pincode };
    }

    state.trackQuery = orderId;
    state.trackPhone = ownerPhone;
    state.cart = [];
    state.busy.checkout = false;
    persistBag();
    updateBagBadge();
    updateActiveNav();
    state.drawerMode = 'receipt';
    renderDrawer();
    applyInventoryUI();
    renderApp();
    handleScroll();
  }, SYNC_DELAY_MS * 2);
}

