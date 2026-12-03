/* ---------------- VIEW 1: HOMEPAGE (NEURO-UX & CRO ARCHITECTURE v2.0) ---------------- */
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
    <!-- SECTION 1: Mobile-First Split Hero (Light Alabaster #F7F5F0) -->
    <section class="border-b-2 border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">

        <!-- Visual Stage (order-1 on mobile so cold IG/Meta traffic sees products immediately) -->
        <div class="order-1 lg:order-2 bg-linen p-4 xs:p-5 sm:p-8 lg:p-16 xl:p-20 border-b lg:border-b-0 border-ink flex flex-col justify-between">
          <div class="flex items-center justify-between font-mono text-[11px] xs:text-xs tracking-[0.12em] text-graphite border-b border-hairline pb-2.5 mb-4 sm:mb-6">
            <span>THE DAILY SYSTEM</span>
            <span>02 FORMULATIONS · ZERO CLUTTER</span>
          </div>

          <div class="grid grid-cols-2 gap-3 sm:gap-5 items-end my-auto py-2">
            <!-- HERO 01: DAILY SHIELD SUNSCREEN -->
            <div onclick="navigate('sunscreen')" class="cursor-pointer group text-center">
              <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                ${renderSunscreenSVG('h-44 xs:h-52 sm:h-72', true)}
              </div>
              <div class="mt-3 pt-2.5 border-t border-ink/15 text-left">
                <div class="font-mono text-[11px] xs:text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>01 · AM SHIELD</span>${stockTag('sunscreen')}</div>
                <div class="font-mono text-xs font-semibold mt-0.5 uppercase truncate">DAILY SHIELD SPF 50+</div>
                <div class="font-mono text-xs text-graphite">50 ML · ₹1,299</div>
              </div>
            </div>

            <!-- 02: BALANCING CLEANSER -->
            <div onclick="navigate('cleanser')" class="cursor-pointer group text-center">
              <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                ${renderCleanserSVG('h-44 xs:h-52 sm:h-72', true)}
              </div>
              <div class="mt-3 pt-2.5 border-t border-ink/15 text-left">
                <div class="font-mono text-[11px] xs:text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>02 · PM RESET</span>${stockTag('cleanser')}</div>
                <div class="font-mono text-xs font-semibold mt-0.5 uppercase truncate">BALANCING CLEANSER</div>
                <div class="font-mono text-xs text-graphite">150 ML · ₹999</div>
              </div>
            </div>
          </div>

          <div class="hidden sm:flex mt-6 pt-3 border-t border-hairline items-center justify-between font-mono text-xs text-graphite">
            <span>ENGINEERED FOR 38°C+ INDIAN HUMIDITY</span>
            <span class="text-olive font-semibold">0% WHITE CAST · UNSCENTED</span>
          </div>
        </div>

        <!-- Copy & Tactile Thumb-Zone CTA -->
        <div class="order-2 lg:order-1 p-4 xs:p-5 sm:p-8 lg:p-16 xl:p-20 flex flex-col justify-between lg:border-r lg:border-ink">
          <div class="max-w-xl">
            <div class="font-mono text-[11px] xs:text-xs tracking-[0.14em] text-amberpharma font-semibold mb-3 sm:mb-5">
              IN-VIVO ISO 24444 · DERMATOLOGIST-TESTED · CLEAN SEVEN™
            </div>
            <h1 class="font-serif mq-h1 text-ink mb-3 sm:mb-5">
              Clinical rigor.<br/>Weightless <span class="hero-em">sensory</span> pleasure.
            </h1>
            <p class="text-graphite text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-7">
              Two daily essentials engineered for Indian heat and humidity—in-vivo SPF 50+ PA++++ protection with zero white cast, paired with a pH 5.5 barrier-safe cleanser.
            </p>

            <!-- Borderless Clinical Scannable Signals -->
            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-olive font-semibold mb-6 sm:mb-8">
              <span>✓ 0% White Cast (III–V)</span>
              <span>✓ 45s Satin-Matte</span>
              <span>✓ Zero Fragrance</span>
            </div>
          </div>

          <div>
            <div class="grid grid-cols-1 duo:grid-cols-2 gap-3 mb-5">
              ${duoBtn('btn-primary px-5 min-h-[52px] text-xs font-semibold text-center flex items-center justify-center', `SHOP THE DAILY DUO — ${fmtINR(duoPrice())}`)}
              <button onclick="navigate('sunscreen')" class="btn-secondary px-5 min-h-[50px] text-xs font-medium text-center flex items-center justify-center">
                EXPLORE DAILY SHIELD
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] xs:text-xs text-graphite pt-3.5 border-t border-hairline">
              <span class="text-ink font-semibold">${(() => {
                const d = duoOffer();
                if (d.available) return `${fmtINR(duoPrice())} (MRP ${fmtINR(duoMrp())})`;
                if (d.inStock.length === 1) {
                  const p = PRODUCTS[d.inStock[0]];
                  return `${p.shortName} ₹${p.price.toLocaleString('en-IN')}`;
                }
                return 'Waitlist open';
              })()}</span>
              <span>Free express shipping</span>
              <span>UPI &amp; Cards</span>
              <span>24 hr dispatch</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 2: HIGH-CONTRAST OBSIDIAN INK AUTHORITY BAND (Light -> Dark Contrast Reset) -->
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-parchment/15">
        <div class="p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[11px] tracking-[0.16em] text-uv font-semibold mb-2">ISO 24444 IN-VIVO</div>
          <div class="font-serif text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">SPF 50+</div>
          <p class="text-xs text-parchment/70 leading-relaxed">PA++++ broad-spectrum UVA &amp; UVB defense verified on real skin.</p>
        </div>
        <div class="p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[11px] tracking-[0.16em] text-uv font-semibold mb-2">BARRIER-SAFE RESET</div>
          <div class="font-serif text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">pH 5.5</div>
          <p class="text-xs text-parchment/70 leading-relaxed">Lifts UV filters &amp; urban grime completely with zero tight dry-down.</p>
        </div>
        <div class="p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[11px] tracking-[0.16em] text-uv font-semibold mb-2">CLEAN SEVEN™</div>
          <div class="font-serif text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">07 BANS</div>
          <p class="text-xs text-parchment/70 leading-relaxed">Zero silicones, PEGs, parabens, sulfates, fragrance, or essential oils.</p>
        </div>
        <div class="p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[11px] tracking-[0.16em] text-uv font-semibold mb-2">INDIAN CLIMATE</div>
          <div class="font-serif text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">38°C+</div>
          <p class="text-xs text-parchment/70 leading-relaxed">Humidity-proof 45-second breathable satin-matte—never greasy.</p>
        </div>
      </div>
    </section>

    <!-- SECTION 3: Two-Product Connected System (The Essential Two — Buying Grid splits at md: 768px+) -->
    <section id="daily-system-showcase" class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto">
        <div class="px-4 xs:px-5 sm:px-8 py-4 sm:py-5 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-linen/70">
          <div class="flex items-center gap-2.5 font-mono text-xs tracking-[0.12em]">
            <span class="font-semibold text-ink">STEP 01 AM SHIELD</span>
            <span class="text-amberpharma font-bold">→</span>
            <span class="font-semibold text-ink">STEP 02 PM RESET</span>
          </div>
          <span class="font-mono text-xs text-olive font-semibold">${duoOffer().available ? 'PAIR BOTH · AUTOMATIC ₹199 DUO SAVINGS' : 'DUO SAVINGS RETURN WHEN BOTH ARE IN STOCK'}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 mq-fold-split">
          ${[s, c].map((p, idx) => `
            <article class="p-5 sm:p-8 lg:p-14 flex flex-col justify-between ${idx === 0 ? 'border-b md:border-b-0 md:border-r border-ink' : ''}">
              <div>
                <div class="flex items-center justify-between font-mono text-xs tracking-widest mb-4">
                  <span class="text-amberpharma font-semibold">${p.stepTag}</span>
                  <span class="text-graphite uppercase">${p.format.split(' · ')[0]}</span>
                </div>

                <div onclick="navigate('${p.id}')" class="cursor-pointer bg-linen/50 border border-hairline hover:border-ink overflow-hidden hard-hover py-8 mb-6 flex items-center justify-center">
                  ${p.id === 'sunscreen' ? renderSunscreenSVG('h-60 sm:h-64') : renderCleanserSVG('h-60 sm:h-64')}
                </div>

                <div class="flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-graphite mb-1">${p.code}${stockTag(p.id)}</div>
                <h2 onclick="navigate('${p.id}')" class="cursor-pointer font-serif text-3xl sm:text-4xl leading-[1.08] text-ink hover:opacity-75 transition-opacity">${p.shortName}</h2>
                <p class="text-sm text-graphite mt-1.5 mb-3">${p.subtitle} — ${p.format.toLowerCase()}</p>
                <p class="text-sm text-ink/90 leading-relaxed mb-4">${p.shortPitch}</p>

                <div class="font-mono text-xs font-semibold text-olive py-2.5 border-t border-hairline mb-5">
                  ${p.sensorySpecLine}
                </div>
              </div>

              <div class="pt-4 border-t border-hairline">
                <div class="flex items-baseline justify-between mb-4 font-mono">
                  <div class="flex items-baseline gap-2.5">
                    <span class="text-2xl font-semibold text-ink">₹${p.price.toLocaleString('en-IN')}</span>
                    <span class="text-sm text-graphite line-through">MRP ₹${p.mrp.toLocaleString('en-IN')}</span>
                  </div>
                  <span class="text-[11px] px-2 py-0.5 bg-ink text-parchment font-semibold">SAVE ₹${p.saveAmt}</span>
                </div>
                <div class="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3">
                  ${stockStatus(p.id) === 'out' ? `<button onclick="openWaitlist('${p.id}')" class="btn-secondary min-h-[48px] text-xs text-center">SOLD OUT · NOTIFY ME</button>` : `<button onclick="addToCart('${p.id}', true, 'cart')" class="btn-primary min-h-[48px] text-xs text-center">QUICK ADD</button>`}
                  <button onclick="navigate('${p.id}')" class="btn-secondary min-h-[48px] text-xs text-center">VIEW DETAILS</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SECTION 4: THE PARADOX — SCANNABLE 3-ROW CONTRAST LEDGER (Stone Linen #EDEAE2) -->
    <section class="border-b border-ink bg-linen">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-5 p-5 sm:p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-3">THE MEDIQUS PARADOX</div>
            <h2 class="font-serif mq-h2 text-ink mb-4">
              Why most clinical skincare fails the daily test.
            </h2>
            <p class="text-sm sm:text-base text-graphite leading-relaxed mb-6">
              Pharmacy formulas protect well but feel heavy in humid Indian heat. Cosmetic formulas feel silky using silicones and perfume. We engineered both out.
            </p>
          </div>
          <div class="pt-4 border-t border-hairline">
            ${duoBtn('btn-primary w-full sm:w-auto px-6 min-h-[50px] text-xs', `START WITH THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          </div>
        </div>

        <div class="lg:col-span-7 p-5 sm:p-8 lg:p-16 flex flex-col justify-center">
          <div class="grid grid-cols-2 pb-3 border-b-2 border-ink font-mono text-[11px] tracking-[0.14em] uppercase">
            <span class="text-graphite">TYPICAL SUNSCREEN &amp; WASH</span>
            <span class="text-olive font-semibold pl-4">MEDIQUS DAILY SYSTEM</span>
          </div>
          <div class="divide-y divide-hairline">
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Heavy silicone slip that traps sweat &amp; pills under reapplication.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">45-sec breathable matte</span> — bio-derived emollients built for 38°C+ heat.</div>
            </div>
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Chalky grey-violet cast on medium to deep Indian skin tones.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">0% white cast</span> — invisible dry-down across Fitzpatrick III–V.</div>
            </div>
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Stripping SLS cleansers that leave skin tight and trigger oil rebound.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">pH 5.5 barrier reset</span> — removes SPF completely in one gentle wash.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: ALL-7-UP-FRONT CLINICAL LAB SCAN LEDGER (Dark Obsidian #141413 + Auto-Scan Dossier Sheet) -->
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
        <div class="lg:col-span-5 p-5 sm:p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-parchment/15 flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-uv font-semibold mb-3">THE CLEAN SEVEN™ STANDARD</div>
            <h2 class="font-serif mq-h2 text-parchment mb-4">
              What we leave out is just as intentional as what we put in.
            </h2>
            <p class="text-sm sm:text-base text-parchment/75 leading-relaxed mb-7 max-w-md">
              Clean does not mean natural, and clinical does not mean harsh. Every MEDIQUS formula excludes these seven shortcut categories—verified up front, zero fine print.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="navigate('philosophy')" class="btn-dark-primary px-5 min-h-[46px] text-xs font-semibold">
              READ FULL PHILOSOPHY →
            </button>
          </div>
        </div>

        <!-- Swiss Clinical Lab Scan Sheet (All 7 visible at once; auto-stamps PASS ✓ on scroll) -->
        <div class="lg:col-span-7 p-4 xs:p-5 sm:p-8 lg:p-14">
          <div class="lab-scan-sheet bg-parchment text-ink border-2 border-parchment">
            <div class="px-4 sm:px-6 py-3.5 border-b-2 border-ink flex items-center justify-between gap-3 bg-linen">
              <div>
                <div class="font-mono text-xs font-semibold tracking-[0.14em] text-ink">CLEAN SEVEN™ LAB SCAN</div>
                <div class="font-mono text-[10px] sm:text-[11px] text-graphite tracking-wider">EVERY MEDIQUS FORMULATION</div>
              </div>
              <span class="lab-scan-status font-mono text-[11px] sm:text-xs font-semibold text-olive tracking-wider shrink-0">
                ALL 7 CLEAR ✓
              </span>
            </div>

            <div class="divide-y divide-hairline">
              ${CLEAN_SEVEN_ITEMS.map(item => `
                <button
                  type="button"
                  onclick="openPhilosophyItem('${item.num}')"
                  class="scan-row w-full px-4 sm:px-6 py-3.5 text-left hover:bg-linen/70 group flex items-center justify-between gap-3 focus:outline-none"
                >
                  <div class="min-w-0 flex items-baseline gap-3">
                    <span class="font-mono text-[11px] text-amberpharma font-semibold shrink-0">${item.num}</span>
                    <div class="min-w-0">
                      <div class="font-mono text-xs font-semibold tracking-[0.04em] text-ink group-hover:text-amberpharma transition-colors">
                        ${item.name}
                      </div>
                      <div class="text-xs text-graphite truncate sm:whitespace-normal leading-snug mt-0.5">
                        ${item.tagline}
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2.5 sm:gap-3 shrink-0 font-mono">
                    <span class="hidden xs:inline text-xs text-graphite">0%</span>
                    <span class="scan-stamp text-[10px] sm:text-[11px] px-2 py-0.5 border border-olive text-olive font-semibold tracking-wider bg-parchment">
                      PASS ✓
                    </span>
                  </div>
                </button>
              `).join('')}
            </div>

            <div class="px-4 sm:px-6 py-2.5 border-t border-hairline bg-linen/50 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-graphite">
              <span>TAP ANY ROW FOR FULL FORMULATION RATIONALE</span>
              <span class="text-ink font-semibold">07 / 07</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quiet Ticker Strip above Footer -->
    <div class="marquee overflow-hidden bg-parchment text-graphite border-b border-ink py-2.5 font-mono text-xs tracking-[0.18em]" aria-label="Clean Seven exclusions">
      <div class="marquee-track">
        <div class="flex shrink-0 items-center">${tickerStrip}${tickerStrip}</div>
        <div class="flex shrink-0 items-center" aria-hidden="true">${tickerStrip}${tickerStrip}</div>
      </div>
    </div>
  `;
}

function openPhilosophyItem(num) {
  navigate('philosophy');
  setTimeout(() => {
    jumpToMonographRow(num);
  }, 80);
}
