/* ---------------- VIEW 1: HOMEPAGE ---------------- */
function renderHomeView() {
  const s = PRODUCTS.sunscreen;
  const c = PRODUCTS.cleanser;

  const tickerStrip = `
    <span class="px-5">NO SILICONES</span><span aria-hidden="true">■</span>
    <span class="px-5">NO PEGS</span><span aria-hidden="true">■</span>
    <span class="px-5">NO PARABENS</span><span aria-hidden="true">■</span>
    <span class="px-5">NO HARSH SULFATES</span><span aria-hidden="true">■</span>
    <span class="px-5">NO FRAGRANCE OR DYES</span><span aria-hidden="true">■</span>
    <span class="px-5">NO ESSENTIAL OILS</span><span aria-hidden="true">■</span>
    <span class="px-5">NO DRYING ALCOHOLS</span><span aria-hidden="true">■</span>
  `;

  return `
    <!-- SECTION: Split Hero (Locked to 50/50 Header Grid Axis) -->
    <section class="border-b-2 border-ink">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        <!-- Copy & Thumb-Zone CTA (order-2 on mobile below bottles; left column on lg: desktop) -->
        <div class="order-2 lg:order-1 p-4 xs:p-5 sm:p-8 lg:p-16 xl:p-20 flex flex-col justify-between lg:border-r lg:border-ink">
          <div>
            <div class="inline-block font-mono text-xs tracking-[0.16em] text-graphite border border-hairline px-2.5 py-1 mb-8">
              IN-VIVO TESTED · DERMATOLOGIST-TESTED · CLEAN SEVEN™
            </div>
            <h1 class="font-serif mq-h1 text-ink mb-6">
              Clinical rigor.<br/>Weightless <span class="hero-em">sensory</span> pleasure.
            </h1>
            <p class="text-graphite text-base sm:text-lg leading-relaxed max-w-xl mb-10">
              Formulated for Indian heat, humidity, and real skin—never heavy, never greasy, never fear-based. Led by our hero in-vivo tested Daily Shield SPF 50+ PA++++ sunscreen for your mirror, paired with dermatologist-tested Balancing Cleanser for your sink.
            </p>
          </div>

          <div>
            <div class="grid grid-cols-1 duo:grid-cols-2 gap-2.5 sm:gap-3 mb-4 sm:mb-6">
              ${duoBtn('btn-primary px-5 min-h-[52px] text-xs font-semibold text-center flex items-center justify-center', `SHOP THE DAILY DUO — ${fmtINR(duoPrice())}`)}
              <button onclick="navigate('sunscreen')" class="btn-secondary px-5 min-h-[48px] text-xs font-medium text-center flex items-center justify-center">
                EXPLORE DAILY SHIELD
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-graphite pt-4 border-t border-hairline">
              <span>${(() => {
                const d = duoOffer();
                if (d.available) return `${fmtINR(duoPrice())} instead of ${fmtINR(duoMrp())}`;
                if (d.inStock.length === 1) {
                  const p = PRODUCTS[d.inStock[0]];
                  return `${p.shortName} ₹${p.price.toLocaleString('en-IN')} (MRP ₹${p.mrp.toLocaleString('en-IN')})`;
                }
                return 'Temporarily sold out · Join waitlist';
              })()}</span>
              <span>Free launch shipping</span>
              <span>UPI &amp; Cards</span>
              <span>Dispatches in 24 hrs</span>
            </div>
          </div>
        </div>

        <!-- Mobile-First Visual Stage (order-1 above-the-fold on phones; right column on lg: desktop) -->
        <div class="order-1 lg:order-2 bg-linen p-4 xs:p-5 sm:p-8 lg:p-16 xl:p-20 border-b lg:border-b-0 border-ink flex flex-col justify-between">
          <div class="flex items-center justify-between font-mono text-xs tracking-[0.14em] text-graphite border-b border-hairline pb-3 mb-8">
            <span>THE DAILY SYSTEM</span>
            <span>02 FORMULATIONS · ZERO CLUTTER</span>
          </div>

          <div class="grid grid-cols-2 gap-4 items-end my-auto py-4">
            <!-- HERO 01: DAILY SHIELD SUNSCREEN -->
            <div onclick="navigate('sunscreen')" class="cursor-pointer group text-center">
              <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                ${renderSunscreenSVG('h-56 sm:h-72', true)}
              </div>
              <div class="mt-4 pt-3 border-t border-ink/20 text-left">
                <div class="font-mono text-xs text-amberpharma tracking-widest flex flex-wrap items-center gap-y-1"><span>HERO 01 · SHIELD</span>${stockTag('sunscreen')}</div>
                <div class="font-mono text-xs font-semibold mt-0.5 uppercase">DAILY SHIELD SPF 50+</div>
                <div class="font-mono text-xs text-graphite">50 ML · ₹1,299</div>
              </div>
            </div>

            <!-- 02: BALANCING CLEANSER -->
            <div onclick="navigate('cleanser')" class="cursor-pointer group text-center">
              <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                ${renderCleanserSVG('h-56 sm:h-72', true)}
              </div>
              <div class="mt-4 pt-3 border-t border-ink/20 text-left">
                <div class="font-mono text-xs text-amberpharma tracking-widest flex flex-wrap items-center gap-y-1"><span>02 · WASH</span>${stockTag('cleanser')}</div>
                <div class="font-mono text-xs font-semibold mt-0.5 uppercase">BALANCING CLEANSER</div>
                <div class="font-mono text-xs text-graphite">150 ML · ₹999</div>
              </div>
            </div>
          </div>

          <div class="mt-8 pt-3 border-t border-hairline flex items-center justify-between font-mono text-xs text-graphite">
            <span>DESIGNED FOR REAL SKIN IN REAL CLIMATES</span>
            <span>UNSCENTED</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: Clean Seven™ Ticker (Architectural Divider Below Hero) -->
    <div class="marquee overflow-hidden bg-parchment text-graphite border-b border-ink py-2 font-mono text-xs tracking-[0.18em]" aria-label="Clean Seven exclusions">
      <div class="marquee-track">
        <div class="flex shrink-0 items-center">${tickerStrip}${tickerStrip}</div>
        <div class="flex shrink-0 items-center" aria-hidden="true">${tickerStrip}${tickerStrip}</div>
      </div>
    </div>

    <!-- SECTION: 4-Column Clinical Authority & Climate Strip -->
    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div class="p-6 sm:p-7 border-b sm:border-r lg:border-b-0 border-hairline">
          <div class="font-mono text-xs tracking-widest text-olive font-semibold mb-1.5">CLINICAL PROOF</div>
          <div class="font-mono text-xs font-semibold mb-1">IN-VIVO SPF 50+ PA++++</div>
          <p class="text-xs text-graphite leading-relaxed">Independently in-vivo tested and passed for broad-spectrum UVA &amp; UVB defense.</p>
        </div>
        <div class="p-6 sm:p-7 border-b lg:border-r lg:border-b-0 border-hairline">
          <div class="font-mono text-xs tracking-widest text-olive font-semibold mb-1.5">SAFETY VERIFIED</div>
          <div class="font-mono text-xs font-semibold mb-1">DERMATOLOGIST-TESTED</div>
          <p class="text-xs text-graphite leading-relaxed">Clinically patch-tested for daily tolerance on sensitive, oily &amp; combination skin.</p>
        </div>
        <div class="p-6 sm:p-7 border-b sm:border-b-0 sm:border-r border-hairline">
          <div class="font-mono text-xs tracking-widest text-amberpharma mb-1.5">FORMULATION</div>
          <div class="font-mono text-xs font-semibold mb-1">CLEAN SEVEN™ STANDARD</div>
          <p class="text-xs text-graphite leading-relaxed">Seven deliberate exclusions—never fear-based, always evidence-led.</p>
        </div>
        <div class="p-6 sm:p-7">
          <div class="font-mono text-xs tracking-widest text-amberpharma mb-1.5">CLIMATE</div>
          <div class="font-mono text-xs font-semibold mb-1">BUILT FOR INDIAN HUMIDITY</div>
          <p class="text-xs text-graphite leading-relaxed">Sweat-resilient, breathable dry-down engineered for 38°C+ heat.</p>
        </div>
      </div>
    </section>

    <!-- SECTION: Two-Product Showcase (The Essential Two) -->
    <section id="daily-system-showcase" class="border-b border-ink">
      <div class="max-w-[1440px] mx-auto">
        <div class="px-6 sm:px-8 py-5 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-linen/60">
          <div>
            <span class="font-mono text-xs tracking-[0.14em] font-semibold">THE ESSENTIAL TWO</span>
            <span class="hidden sm:inline-block font-mono text-xs text-graphite ml-3">— BUILT TO WORK IN HARMONY WITHOUT ROUTINE CLUTTER</span>
          </div>
          <span class="font-mono text-xs text-olive font-medium">${duoOffer().available ? 'PAIR BOTH · AUTOMATIC ₹199 DUO SAVINGS' : 'DUO SAVINGS RETURN WHEN BOTH ARE IN STOCK'}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 mq-fold-split">
          ${[s, c].map((p, idx) => `
            <article class="p-6 sm:p-10 lg:p-16 flex flex-col justify-between ${idx === 0 ? 'border-b md:border-b-0 md:border-r border-ink' : ''}">
              <div>
                <div class="flex items-center justify-between font-mono text-xs tracking-widest mb-5">
                  <span class="px-2.5 py-1 border border-ink bg-linen font-semibold">${p.stepTag}</span>
                  <span class="text-graphite uppercase">${p.placementNote} · ${p.format.split(' · ')[0]}</span>
                </div>

                <div onclick="navigate('${p.id}')" class="cursor-pointer bg-parchment border border-ink overflow-hidden hard-hover py-8 mb-6 flex items-center justify-center">
                  ${p.id === 'sunscreen' ? renderSunscreenSVG('h-64') : renderCleanserSVG('h-64')}
                </div>

                <div class="font-mono text-xs tracking-[0.12em] text-graphite mb-1">${p.code}${stockTag(p.id)}</div>
                <h2 onclick="navigate('${p.id}')" class="cursor-pointer font-serif text-4xl sm:text-[42px] leading-[1.08] text-ink hover:opacity-75 transition-opacity">${p.shortName}</h2>
                <p class="text-sm text-graphite mt-1.5 mb-3">${p.subtitle} — ${p.format.toLowerCase()}</p>
                <p class="text-sm text-ink/90 leading-relaxed mb-5">${p.shortPitch}</p>

                <div class="text-xs font-medium text-olive py-2.5 border-t border-hairline mb-6">
                  ${p.sensorySpecLine}
                </div>
              </div>

              <div class="pt-5 border-t border-hairline">
                <div class="flex items-baseline justify-between mb-4 font-mono">
                  <div class="flex items-baseline gap-2.5">
                    <span class="text-2xl font-semibold">₹${p.price.toLocaleString('en-IN')}</span>
                    <span class="text-sm text-graphite line-through">MRP ₹${p.mrp.toLocaleString('en-IN')}</span>
                  </div>
                  <span class="text-xs px-2 py-0.5 border border-olive text-olive font-semibold">SAVE ₹${p.saveAmt} · ${p.savePct}</span>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <button onclick="navigate('${p.id}')" class="btn-secondary py-3.5 text-xs text-center">VIEW DETAILS</button>
                  ${stockStatus(p.id) === 'out' ? `<button onclick="openWaitlist('${p.id}')" class="btn-secondary py-3.5 text-xs text-center">SOLD OUT · NOTIFY ME</button>` : `<button onclick="addToCart('${p.id}', true, 'cart')" class="btn-primary py-3.5 text-xs text-center">QUICK ADD</button>`}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SECTION: Editorial Paradox Split -->
    <section class="border-b border-ink bg-linen">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-5 p-6 sm:p-10 lg:p-20 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-4">THE MEDIQUS PARADOX</div>
            <h2 class="font-serif text-4xl sm:text-5xl leading-[1.06] mb-6">
              Why most clinical skincare fails the daily test.
            </h2>
          </div>
          <div class="font-mono text-xs text-graphite pt-6 border-t border-hairline">
            BETTER INGREDIENTS + BETTER ARCHITECTURE = BETTER SKIN.
          </div>
        </div>

        <div class="lg:col-span-7 p-6 sm:p-10 lg:p-20 flex flex-col justify-center space-y-6 text-sm sm:text-base text-graphite leading-relaxed">
          <p>
            Walk into any pharmacy and you will find effective formulas that feel chalky, thick, or unpleasant on humid Indian skin—so they sit unused in a drawer. Look to decorative beauty and you will find elegant textures weighed down by fragrance, essential oils, and occlusive silicones.
          </p>
          <p class="text-ink font-medium">
            The best sunscreen is the one you apply generously every single morning. The best cleanser is the one that removes it completely every evening without leaving your face tight.
          </p>
          <p>
            We spent a year perfecting just two essentials—independently in-vivo and dermatologist patch-tested—so your routine requires no guesswork: one airless pump at your mirror to shield your skin, and one bottle by your sink to reset it.
          </p>
          <div class="pt-2">
            ${duoBtn('btn-primary px-6 py-3.5 text-xs', `START WITH THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: Clean Seven™ Split Apothecary Ledger (Zero Dead Space) -->
    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[40%_60%] items-stretch">
        <div class="p-6 sm:p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
          <div class="lg:sticky lg:top-24">
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-4">THE CLEAN SEVEN™ STANDARD</div>
            <h2 class="font-serif text-4xl sm:text-5xl leading-[1.06] text-ink mb-5">
              What we leave out is just as intentional as what we put in.
            </h2>
            <p class="text-sm sm:text-base text-graphite leading-relaxed mb-8 max-w-md">
              Clean does not mean natural, and clinical does not mean harsh. Every MEDIQUS formula excludes seven specific categories—so your skin gets performance without compromise.
            </p>
            <button onclick="navigate('philosophy')" class="btn-secondary px-6 py-3.5 text-xs font-medium leading-none inline-flex items-center gap-2">
              READ OUR PHILOSOPHY
            </button>
          </div>
        </div>

        <div class="flex flex-col divide-y divide-hairline bg-parchment h-full">
          ${CLEAN_SEVEN_ITEMS.map(item => `
            <button
              onclick="openPhilosophyItem('${item.num}')"
              class="w-full flex-1 px-6 sm:px-8 xl:px-10 py-5 text-left ledger-row group grid grid-cols-[2.25rem_1fr_1.25rem] sm:grid-cols-[2.5rem_245px_1fr_1.5rem] xl:grid-cols-[3rem_260px_1fr_1.5rem] items-center gap-x-4 gap-y-1 focus:outline-none"
            >
              <span class="font-mono text-xs tracking-widest text-graphite group-hover:text-amberpharma transition-colors">
                ${item.num}
              </span>
              <span class="font-mono text-xs font-medium tracking-[0.04em] text-ink sm:whitespace-nowrap">
                NO <span class="strike">${item.name.toUpperCase()}</span>
              </span>
              <span class="col-start-2 sm:col-start-auto text-xs sm:text-sm text-graphite leading-snug">
                ${item.tagline}
              </span>
              <span class="row-start-1 col-start-3 sm:row-start-auto sm:col-start-auto text-right font-mono text-xs text-graphite group-hover:text-ink transition-transform duration-150 group-hover:translate-x-1">
                →
              </span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function openPhilosophyItem(num) {
  navigate('philosophy');
  setTimeout(() => {
    jumpToMonographRow(num);
  }, 80);
}

