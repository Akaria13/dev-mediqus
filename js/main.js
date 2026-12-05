/* -----------------------------------------------------------------------
 * 7. ROUTING & UI CONTROLS (PREVIEW-SAFE DIRECT RENDER + HASH/POPSTATE SYNC)
 * --------------------------------------------------------------------- */
const ROUTE_TITLES = {
  home: 'MEDIQUS — Clean by Intention. Clinical by Science.',
  sunscreen: 'Daily Shield SPF 50+ PA++++ Sunscreen — MEDIQUS',
  cleanser: 'Balancing Cleanser pH 5.5 — MEDIQUS',
  philosophy: 'Clean Seven™ Philosophy — MEDIQUS',
  account: 'Account & Order Tracking — MEDIQUS',
  privacy: 'Privacy Policy — MEDIQUS',
  terms: 'Terms & Conditions — MEDIQUS',
  cookies: 'Cookie Policy — MEDIQUS',
  disclaimer: 'Disclaimer — MEDIQUS',
  shipping: 'Shipping & Delivery — MEDIQUS',
  returns: 'Returns — MEDIQUS',
  refunds: 'Refunds — MEDIQUS',
  cancellations: 'Cancellations — MEDIQUS',
  notfound: '404 · Page Not Found — MEDIQUS'
};

function renderRoute(view, rawPath = '') {
  const isKnown = Boolean(ROUTE_TITLES[view]);
  state.view = isKnown ? view : 'notfound';
  state.missingPath = isKnown && view !== 'notfound' ? '' : (rawPath || '/' + (view || '404'));
  state.mobileSlide = 0;
  state.openAccordion = 0;
  state.openFaq = -1;
  document.title = ROUTE_TITLES[state.view];
  let _robots = document.querySelector('meta[name="robots"]');
  if (state.view === 'notfound') {
    if (!_robots) { _robots = document.createElement('meta'); _robots.name = 'robots'; document.head.appendChild(_robots); }
    _robots.content = 'noindex, follow';
    track404(state.missingPath);
  } else if (_robots) _robots.remove();
  const commitRoute = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    updateActiveNav();
    renderApp();
    handleScroll();
    initRevealObserver();
  };
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduceMotion && state._booted) {
    document.startViewTransition(commitRoute);
  } else {
    commitRoute();
  }
  state._booted = true;
}

/* Old and Shopify-style slugs resolve to the right page instead of a 404 */
const ROUTE_ALIASES = {
  'privacy-policy': 'privacy', 'terms-and-conditions': 'terms', 'terms-conditions': 'terms',
  'cookie-policy': 'cookies', 'shipping-policy': 'shipping', 'return-policy': 'returns',
  'refund-policy': 'refunds', 'cancellation-policy': 'cancellations',
  'daily-shield': 'sunscreen', 'balancing-cleanser': 'cleanser',
  'track': 'account', 'track-order': 'account', 'login': 'account'
};
function track404(path) {
  // On Shopify: send to GA4 / Meta, then add a URL redirect (Online Store > Navigation > URL Redirects)
  if (window.gtag) window.gtag('event', 'page_not_found', { page_path: path });
}
function applyRouteFromHash() {
  const rawFull = (location.hash || '').replace(/^#\/?/, '').trim();
  // A plain in-page anchor (for example the skip link) is not a route
  if (location.hash && !location.hash.startsWith('#/') && document.getElementById(location.hash.slice(1))) return;
  let key = rawFull.split('?')[0].replace(/\/+$/, '').toLowerCase();
  try { key = decodeURIComponent(key); } catch (e) {}
  key = ROUTE_ALIASES[key] || key;
  if (!key || key === 'home') { renderRoute('home'); return; }
  if (key === 'cart') { renderRoute('home'); openCart('cart'); return; }
  if (key === '404') { renderRoute('notfound', '/404'); return; }
  if (ROUTE_TITLES[key]) {
    renderRoute(key);
    try { if (location.hash !== '#/' + key) history.replaceState(null, '', '#/' + key); } catch (e) {}
    return;
  }
  renderRoute('notfound', '/' + rawFull);
}

function navigate(view) {
  const resolved = ROUTE_ALIASES[String(view || '').toLowerCase()] || view;
  const isKnown = Boolean(ROUTE_TITLES[resolved]);
  const targetView = isKnown ? resolved : 'notfound';
  const targetHash = targetView === 'notfound' ? '#/' + (view || '404') : '#/' + targetView;
  renderRoute(targetView, '/' + (view || '404'));
  try {
    if (location.hash !== targetHash) history.pushState(null, '', targetHash);
  } catch (e) {}
}

window.addEventListener('hashchange', applyRouteFromHash);
window.addEventListener('popstate', applyRouteFromHash);
document.addEventListener('keydown', e => {
  const lab = document.getElementById('lab-report-modal');
  const wl = document.getElementById('waitlist-modal');
  const drawer = document.getElementById('cart-drawer');
  if (e.key === 'Escape') {
    if (lab && !lab.classList.contains('hidden')) closeLabModal();
    else if (state.drawerOpen) closeCart();
    return;
  }
  if (lab && !lab.classList.contains('hidden')) trapFocus(lab, e);
  else if (wl && !wl.classList.contains('hidden')) trapFocus(wl, e);
  else if (state.drawerOpen && drawer) trapFocus(drawer, e);
});

/* Re-render without losing scroll position or keyboard focus */
function renderAppInPlace() {
  const y = window.scrollY;
  const fid = document.activeElement && document.activeElement.id;
  renderApp();
  window.scrollTo({ top: y, behavior: 'instant' });
  if (fid) { const el = document.getElementById(fid); if (el) el.focus({ preventScroll: true }); }
}

function setMobileSlide(idx) {
  const total = 4;
  state.mobileSlide = (idx + total) % total;
  renderAppInPlace();
}

let _swipeStartX = 0;
let _swipeStartY = 0;
function onGalleryTouchStart(e) {
  if (!e.touches || e.touches.length !== 1) return;
  _swipeStartX = e.touches[0].clientX;
  _swipeStartY = e.touches[0].clientY;
}
function onGalleryTouchEnd(e) {
  if (!e.changedTouches || !e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - _swipeStartX;
  const dy = e.changedTouches[0].clientY - _swipeStartY;
  if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
    setMobileSlide(state.mobileSlide + (dx < 0 ? 1 : -1));
  }
}

function updateActiveNav() {
  ['sunscreen', 'cleanser', 'philosophy', 'account'].forEach(v => {
    const el = document.getElementById(`nav-${v}`);
    if (!el) return;
    if (state.view === v) {
      el.classList.add('bg-linen', 'text-ink', 'font-semibold', 'shadow-[inset_0_-3px_0_0_#1B1A17]');
      el.classList.remove('hover:bg-linen');
    } else {
      el.classList.remove('bg-linen', 'text-ink', 'font-semibold', 'shadow-[inset_0_-3px_0_0_#1B1A17]');
      el.classList.add('hover:bg-linen');
    }
  });
  const accLabel = document.getElementById('nav-account-label');
  if (accLabel) {
    accLabel.textContent = state.user.loggedIn ? `ACCOUNT · ₹${userCredit()}` : 'ACCOUNT · TRACK';
  }
}

function toggleMobileMenu(force) {
  const menu = document.getElementById('mobile-menu');
  if (!menu) return;
  if (typeof force === 'boolean') {
    menu.classList.toggle('hidden', !force);
  } else {
    menu.classList.toggle('hidden');
  }
}

function showToast(msg, opts = null) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-msg');
  const actionEl = document.getElementById('toast-action');
  if (!toast || !msgEl || !actionEl) return;

  msgEl.textContent = msg;
  if (opts && opts.actionLabel && typeof opts.onAction === 'function') {
    actionEl.textContent = opts.actionLabel;
    actionEl.classList.remove('hidden');
    actionEl.onclick = () => {
      hideToast();
      opts.onAction();
    };
  } else {
    actionEl.classList.add('hidden');
    actionEl.onclick = null;
  }

  toast.classList.remove('opacity-0', 'pointer-events-none');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(hideToast, (opts && opts.duration) || 2200);
}

function hideToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.add('opacity-0', 'pointer-events-none');
}

/* -----------------------------------------------------------------------
 * 8. PAGE VIEW RENDERERS
 * --------------------------------------------------------------------- */
function revealLoadedImages() {
  document.querySelectorAll('img.img-reveal').forEach(img => {
    if (img.complete) img.classList.add('is-loaded');
  });
}

function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;
  if (state.view === 'home') {
    root.innerHTML = renderHomeView() + renderFooter();
  } else if (state.view === 'sunscreen') {
    root.innerHTML = renderPDPView(PRODUCTS.sunscreen) + renderFooter();
  } else if (state.view === 'cleanser') {
    root.innerHTML = renderPDPView(PRODUCTS.cleanser) + renderFooter();
  } else if (state.view === 'philosophy') {
    root.innerHTML = renderPhilosophyView() + renderFooter();
  } else if (state.view === 'account') {
    root.innerHTML = renderAccountView() + renderFooter();
  } else if (POLICIES[state.view]) {
    root.innerHTML = renderPolicyView(state.view) + renderFooter();
  } else if (state.view === 'notfound') {
    root.innerHTML = renderNotFoundView() + renderFooter();
  }
  root.style.paddingBottom = (state.view === 'sunscreen' || state.view === 'cleanser') ? '72px' : '';
  applyInventoryUI();
  updateStructuredData();
  enhanceA11y();
  revealLoadedImages();
}

function enhanceA11y() {
  document.querySelectorAll('[onclick]').forEach(el => {
    if (el.tagName !== 'BUTTON' && el.tagName !== 'A') {
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
    }
  });
}

document.addEventListener('keydown', e => {
  const t = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && t.getAttribute && t.getAttribute('role') === 'button' && t.tagName !== 'BUTTON') {
    e.preventDefault();
    t.click();
  }
});


/* -----------------------------------------------------------------------
 * 10. SMOOTH TOP CHROME GLIDE & STICKY BOTTOM CRO BAR ON PDPs
 * --------------------------------------------------------------------- */
function handleScroll() {
  const chrome = document.getElementById('site-top-chrome');
  if (chrome) {
    if (window.scrollY > 48) {
      chrome.classList.add('is-compact');
    } else if (window.scrollY <= 12) {
      chrome.classList.remove('is-compact');
    }
  }

  const bar = document.getElementById('sticky-cro-bar');
  if (!bar) return;
  const isPDP = state.view === 'sunscreen' || state.view === 'cleanser';
  const stickyAt = window.innerWidth < 1024 ? 160 : 480;
  if (!isPDP || window.scrollY < stickyAt) {
    bar.classList.add('translate-y-full', 'opacity-0', 'pointer-events-none');
    return;
  }

  const p = PRODUCTS[state.view];
  document.getElementById('sticky-pdp-step').textContent = p.stepTag;
  document.getElementById('sticky-pdp-name').textContent = p.shortName;
  document.getElementById('sticky-pdp-format').textContent = p.format;
  document.getElementById('sticky-pdp-mrp').textContent = `₹${p.mrp.toLocaleString('en-IN')}`;
  document.getElementById('sticky-pdp-price').textContent = `₹${p.price.toLocaleString('en-IN')}`;
  const _cta = document.getElementById('sticky-pdp-cta');
  if (stockStatus(p.id) === 'out') { _cta.textContent = 'NOTIFY ME'; _cta.onclick = () => openWaitlist(p.id); }
  else { _cta.textContent = 'ADD TO BAG'; _cta.onclick = () => addToCart(p.id, true, 'cart'); }

  bar.classList.remove('translate-y-full', 'opacity-0', 'pointer-events-none');
}

window.addEventListener('scroll', handleScroll, { passive: true });

/* -----------------------------------------------------------------------
 * 11. INITIALIZE STOREFRONT
 * --------------------------------------------------------------------- */
function initStorefront() {
  try {
    localStorage.removeItem('mdq_font_theme');
  } catch (e) {}
  hydratePersistedState();
  applyRouteFromHash();
  updateBagBadge();
  if (!getConsent()) showCookieBanner();
  if (typeof prefetchIdleMedia === 'function') {
    if ('requestIdleCallback' in window) requestIdleCallback(prefetchIdleMedia, { timeout: 1500 });
    else setTimeout(prefetchIdleMedia, 600);
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initStorefront);
} else {
  initStorefront();
}


function initRevealObserver() {
  const els = document.querySelectorAll('.mq-reveal, .lab-scan-sheet');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    els.forEach(el => { el.classList.add('is-visible'); if (el.classList.contains('lab-scan-sheet')) el.classList.add('is-scanned'); });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible'); if (e.target.classList.contains('lab-scan-sheet')) {
          const rows = e.target.querySelectorAll('[data-strike-row]');
          rows.forEach((row, i) => {
            setTimeout(() => row.classList.add('is-struck'), i * 140);
            setTimeout(() => row.classList.remove('is-struck'), i * 140 + 520);
          });
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}
