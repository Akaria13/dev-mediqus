/* ---------------- SECTION: Apothecary Footer ---------------- */
function renderFooter() {
  return `
    <footer class="bg-parchment border-t border-ink">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12">
        <div class="md:col-span-6 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-ink">
          <div class="font-mono text-lg font-semibold tracking-[0.26em] mb-4">MEDIQUS</div>
          <p class="font-serif text-2xl sm:text-3xl max-w-md mb-4">
            Better ingredients + better architecture = better product.
          </p>
          <p class="text-sm text-graphite">Clean by intention. Clinical by science. Designed for real skin in real climates.</p>
        </div>
        <div class="md:col-span-3 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-hairline font-mono text-xs space-y-3">
          <div class="text-xs text-graphite tracking-widest mb-2">THE DAILY SYSTEM</div>
          <button onclick="navigate('sunscreen')" class="block hover:text-amberpharma">01 · DAILY SHIELD SPF 50+ (50 ML)</button>
          <button onclick="navigate('cleanser')" class="block hover:text-amberpharma">02 · BALANCING CLEANSER (150 ML)</button>
          ${duoBtn('block hover:text-amberpharma', `THE DAILY DUO — ${fmtINR(duoPrice())}`)}
        </div>
        <div class="md:col-span-3 p-6 sm:p-10 font-mono text-xs space-y-3">
          <div class="text-xs text-graphite tracking-widest mb-2">APOTHECARY</div>
          <button onclick="navigate('philosophy')" class="block hover:text-amberpharma">OUR PHILOSOPHY (CLEAN SEVEN™)</button>
          <button onclick="navigate('account')" class="block hover:text-amberpharma">ACCOUNT &amp; REFILL CREDIT</button>
          <button onclick="navigate('account')" class="block hover:text-amberpharma">TRACK YOUR ORDER</button>
          <button onclick="openCart('cart')" class="block hover:text-amberpharma">VIEW APOTHECARY BAG</button>
        </div>
      </div>
      <nav aria-label="Policies" class="border-t border-hairline px-6 sm:px-10 py-5 max-w-[1440px] mx-auto flex flex-wrap gap-x-6 gap-y-2 text-sm">
        ${POLICY_ORDER.map(([s, t]) => `<button onclick="navigate('${s}')" class="text-graphite hover:text-ink underline-offset-4 hover:underline min-h-[44px] inline-flex items-center">${t}</button>`).join('')}
        <button onclick="showCookieBanner()" class="text-graphite hover:text-ink underline-offset-4 hover:underline min-h-[44px] inline-flex items-center">Cookie settings</button>
      </nav>
      <div class="border-t border-hairline px-6 sm:px-10 py-4 max-w-[1440px] mx-auto flex flex-wrap justify-between gap-2 text-sm text-graphite">
        <span>© 2026 MEDIQUS Clinical Skincare. All rights reserved.</span>
        <span>Free launch express shipping across India · UPI &amp; Cards</span>
      </div>
    </footer>
  `;
}

