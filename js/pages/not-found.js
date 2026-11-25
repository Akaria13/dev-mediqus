/* ---------------- VIEW 6: BRUTALIST 404 RECOVERY PAGE ---------------- */
function renderNotFoundView() {
  const s = PRODUCTS.sunscreen;
  const c = PRODUCTS.cleanser;
  const requested = state.missingPath || '/404';

  const directory = [
    { num: '01', title: s.shortName.toUpperCase(), meta: `${s.format.split(' · ')[0]} · ₹${s.price.toLocaleString('en-IN')}`, view: 'sunscreen' },
    { num: '02', title: c.shortName.toUpperCase(), meta: `${c.format.split(' · ')[0]} · ₹${c.price.toLocaleString('en-IN')}`, view: 'cleanser' },
    { num: '03', title: 'CLEAN SEVEN™ PHILOSOPHY', meta: 'Our formulation standard', view: 'philosophy' },
    { num: '04', title: 'TRACK YOUR ORDER', meta: 'Order ID + mobile lookup', view: 'account' }
  ];

  return `
    <div class="border-b border-hairline bg-parchment">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between font-mono text-xs tracking-widest text-graphite">
        <div>
          <button onclick="navigate('home')" class="hover:text-ink underline-offset-4 hover:underline">HOME</button>
          <span class="mx-2">/</span>
          <span class="text-ink font-medium">ERROR 404</span>
        </div>
        <span class="hidden sm:inline">THE LINK MAY HAVE MOVED</span>
      </div>
    </div>

    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 lg:min-h-[540px]">
        <div class="p-6 sm:p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-4">
              ERROR 404 · PAGE NOT FOUND
            </div>
            <h1 class="font-serif text-5xl sm:text-6xl leading-[1.02] text-ink mb-5">
              We can’t find that page.
            </h1>
            <p class="text-sm sm:text-base text-graphite leading-relaxed max-w-md mb-6">
              The link you followed may have been moved, expired, or mistyped. Your bag and any saved Refill Credit remain intact.
            </p>
            <div class="inline-block border border-hairline bg-linen/60 px-3 py-2 font-mono text-xs text-graphite mb-8 max-w-full truncate">
              REQUESTED PATH: <span class="text-ink font-semibold">${esc(requested)}</span>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-3 pt-6 border-t border-hairline">
            ${duoBtn('btn-primary px-6 py-4 text-xs font-semibold text-center', `SHOP THE DAILY DUO — ${fmtINR(duoPrice())}`)}
            <button onclick="navigate('home')" class="btn-secondary px-6 py-4 text-xs font-medium text-center">
              RETURN TO HOME
            </button>
          </div>
        </div>

        <div class="bg-linen/50 flex flex-col justify-between">
          <div class="px-6 sm:px-10 lg:px-12 py-4 border-b border-hairline flex items-center justify-between font-mono text-xs tracking-[0.14em] text-graphite">
            <span>DISPENSARY DIRECTORY</span>
            <span>04 DESTINATIONS</span>
          </div>

          <div class="flex-1 flex flex-col divide-y divide-hairline bg-parchment/70">
            ${directory.map(item => `
              <button
                onclick="navigate('${item.view}')"
                class="w-full flex-1 px-6 sm:px-10 lg:px-12 py-5 text-left hover:bg-linen transition-colors group grid grid-cols-[2.5rem_1fr_1.5rem] items-center gap-3 focus:outline-none"
              >
                <span class="font-mono text-xs text-graphite group-hover:text-amberpharma">${item.num}</span>
                <div>
                  <div class="font-mono text-xs font-semibold tracking-[0.06em] text-ink">${item.title}</div>
                  <div class="text-xs text-graphite mt-0.5">${item.meta}</div>
                </div>
                <span class="text-right font-mono text-xs text-graphite group-hover:text-ink transition-transform duration-150 group-hover:translate-x-1">→</span>
              </button>
            `).join('')}
          </div>

          <div class="px-6 sm:px-10 lg:px-12 py-4 border-t border-hairline font-mono text-xs text-graphite">
            NEED HELP? WRITE TO <span class="text-ink">${C.email}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

