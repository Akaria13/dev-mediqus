/* ---------------- VIEW 1: HOMEPAGE (BELIEF-CHAIN & UNIFIED CROSS-VIEWPORT ARCHITECTURE v2.3) ---------------- */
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
    <!-- SECTION 1: UNIFIED HERO (Promise -> Bottles -> Action identically on Mobile, Tablet & Desktop) -->
    <section class="border-b-2 border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">

        <!-- Left / Primary Column: Always opens with Promise -> (Compact Mobile/Tablet Bottles) -> CTA -->
        <div class="p-4 xs:p-5 sm:p-8 lg:p-16 xl:p-20 flex flex-col justify-between lg:border-r lg:border-ink">
          <div class="max-w-xl">
            <div class="font-mono text-[11px] xs:text-xs tracking-[0.14em] text-amberpharma font-semibold mb-2.5 sm:mb-4">
              IN-VIVO ISO 24444 · DERMATOLOGIST-TESTED · CLEAN SEVEN™
            </div>
            <h1 class="font-serif mq-h1 text-ink mb-3 sm:mb-5">
              Clinical rigor.<br/>Weightless <span class="hero-em">sensory</span> pleasure.
            </h1>
            <p class="text-graphite text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6">
              Two daily essentials engineered for Indian heat and humidity—in-vivo SPF 50+ PA++++ protection with zero white cast, paired with a pH 5.5 barrier-safe cleanser.
            </p>

            <!-- Compact Mobile & Tablet Inline Visual Strip (keeps Promise -> Visual -> CTA inside first viewport) -->
            <div class="grid grid-cols-2 gap-2.5 sm:gap-4 mb-4 sm:mb-6 lg:hidden">
              <div onclick="navigate('sunscreen')" class="cursor-pointer bg-linen border border-ink p-2.5 sm:p-3.5 text-left">
                <div class="bg-parchment border border-hairline overflow-hidden mb-2 ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                  ${renderSunscreenSVG('h-32 xs:h-36 sm:h-48', true)}
                </div>
                <div class="font-mono text-[10px] xs:text-[11px] text-amberpharma font-semibold tracking-wider">01 · AM SHIELD</div>
                <div class="font-mono text-xs font-semibold uppercase truncate">DAILY SHIELD</div>
                <div class="font-mono text-[11px] text-graphite">50 ML · ₹1,299</div>
              </div>
              <div onclick="navigate('cleanser')" class="cursor-pointer bg-linen border border-ink p-2.5 sm:p-3.5 text-left">
                <div class="bg-parchment border border-hairline overflow-hidden mb-2 ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                  ${renderCleanserSVG('h-32 xs:h-36 sm:h-48', true)}
                </div>
                <div class="font-mono text-[10px] xs:text-[11px] text-amberpharma font-semibold tracking-wider">02 · PM RESET</div>
                <div class="font-mono text-xs font-semibold uppercase truncate">CLEANSER pH 5.5</div>
                <div class="font-mono text-[11px] text-graphite">150 ML · ₹999</div>
              </div>
            </div>

            <!-- Borderless Clinical Scannable Signals -->
            <div class="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 font-mono text-xs text-olive font-semibold mb-5 sm:mb-7">
              <span>✓ 0% White Cast (III–V)</span>
              <span>✓ 45s Satin-Matte</span>
              <span>✓ Zero Fragrance</span>
            </div>
          </div>

          <div>
            <div class="grid grid-cols-1 duo:grid-cols-2 gap-3 mb-4 sm:mb-5">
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

        <!-- Desktop Full Studio Bottle Stage (lg+) -->
        <div class="hidden lg:flex bg-linen lg:p-16 xl:p-20 flex-col justify-between">
          <div class="flex items-center justify-between font-mono text-xs tracking-[0.12em] text-graphite border-b border-hairline pb-3 mb-6">
            <span>THE DAILY SYSTEM</span>
            <span>02 FORMULATIONS · ZERO CLUTTER</span>
          </div>

          <div class="grid grid-cols-2 gap-5 items-end my-auto py-2">
            <div onclick="navigate('sunscreen')" class="cursor-pointer group text-center">
              <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                ${renderSunscreenSVG('h-72', true)}
              </div>
              <div class="mt-3.5 pt-3 border-t border-ink/15 text-left">
                <div class="font-mono text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>01 · AM SHIELD</span>${stockTag('sunscreen')}</div>
                <div class="font-mono text-xs font-semibold mt-0.5 uppercase">DAILY SHIELD SPF 50+</div>
                <div class="font-mono text-xs text-graphite">50 ML · ₹1,299 · ~₹22/DAY</div>
              </div>
            </div>

            <div onclick="navigate('cleanser')" class="cursor-pointer group text-center">
              <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                ${renderCleanserSVG('h-72', true)}
              </div>
              <div class="mt-3.5 pt-3 border-t border-ink/15 text-left">
                <div class="font-mono text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>02 · PM RESET</span>${stockTag('cleanser')}</div>
                <div class="font-mono text-xs font-semibold mt-0.5 uppercase">BALANCING CLEANSER</div>
                <div class="font-mono text-xs text-graphite">150 ML · ₹999 · ~₹15/DAY</div>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-3 border-t border-hairline flex items-center justify-between font-mono text-xs text-graphite">
            <span>ENGINEERED FOR 38°C+ INDIAN HUMIDITY</span>
            <span class="text-olive font-semibold">0% WHITE CAST · UNSCENTED</span>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 2: OBSIDIAN AUTHORITY BAND — Directly Answers the Hero's "Why ₹1,299?" Doubt -->
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-parchment/15">
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">ISO 24444 IN-VIVO</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">SPF 50+</div>
          <p class="text-xs text-parchment/75 leading-relaxed">Lab-tested on real human skin—not just theoretically calculated on paper.</p>
        </div>
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">INDIAN SKIN TONES</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">0% CAST</div>
          <p class="text-xs text-parchment/75 leading-relaxed">Invisible finish calibrated for Fitzpatrick III–V undertones in daylight.</p>
        </div>
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">HUMIDITY-PROOF</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">38°C+</div>
          <p class="text-xs text-parchment/75 leading-relaxed">45-second breathable satin-matte—zero silicone heaviness or sweat-trapping.</p>
        </div>
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">60-DAY SUPPLY</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight mb-1.5">~₹22/DAY</div>
          <p class="text-xs text-parchment/75 leading-relaxed">50 ml airless pump delivers ~45–60 days of daily 2-finger protection.</p>
        </div>
      </div>
    </section>

    <!-- SECTION 3: THE ESSENTIAL TWO — Answers "Why Do I Need the Cleanser Too?" Before Asking for the Duo -->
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
            <article class="p-4 xs:p-5 sm:p-8 lg:p-14 flex flex-col justify-between ${idx === 0 ? 'border-b md:border-b-0 md:border-r border-ink' : ''}">
              <div>
                <div class="flex items-center justify-between font-mono text-xs tracking-widest mb-4">
                  <span class="text-amberpharma font-semibold">${p.stepTag}</span>
                  <span class="text-graphite uppercase">${p.format.split(' · ')[0]} · ${p.id === 'sunscreen' ? '~₹22/DAY' : '~₹15/DAY'}</span>
                </div>

                <div onclick="navigate('${p.id}')" class="cursor-pointer bg-linen/50 border border-hairline hover:border-ink overflow-hidden hard-hover py-7 sm:py-8 mb-5 sm:mb-6 flex items-center justify-center">
                  ${p.id === 'sunscreen' ? renderSunscreenSVG('h-52 sm:h-64') : renderCleanserSVG('h-52 sm:h-64')}
                </div>

                <div class="flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-graphite mb-1">${p.code}${stockTag(p.id)}</div>
                <h2 onclick="navigate('${p.id}')" class="cursor-pointer font-serif text-3xl sm:text-4xl leading-[1.08] text-ink hover:opacity-75 transition-opacity">${p.shortName}</h2>
                <p class="text-sm text-graphite mt-1.5 mb-3">${p.subtitle} — ${p.format.toLowerCase()}</p>

                ${p.id === 'cleanser' ? `
                  <div class="text-xs text-ink bg-linen px-3 py-2.5 border-l-2 border-amberpharma mb-3.5 leading-relaxed">
                    <strong class="font-mono text-[11px] text-amberpharma uppercase tracking-wider">WHY STEP 02 MATTERS:</strong> Photostable UV filters cling—mild washes leave residue, harsh sulfates strip your barrier. Calibrated to lift Daily Shield in one pH 5.5 wash.
                  </div>
                ` : ''}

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
                <!-- Fitts's Law: Stacked 52px full-width CTA on all phones (<540px); side-by-side at duo (540px)+ -->
                <div class="grid grid-cols-1 duo:grid-cols-2 gap-2.5 sm:gap-3">
                  ${stockStatus(p.id) === 'out' ? `<button onclick="openWaitlist('${p.id}')" class="btn-secondary min-h-[50px] text-xs text-center">SOLD OUT · NOTIFY ME</button>` : `<button onclick="addToCart('${p.id}', true, 'cart')" class="btn-primary min-h-[52px] text-xs text-center">QUICK ADD</button>`}
                  <button onclick="navigate('${p.id}')" class="btn-secondary min-h-[48px] text-xs text-center">VIEW DETAILS</button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SECTION 4: THE PARADOX — Strict Doubt -> 3-Row Proof -> CTA Sequence Across ALL Viewports -->
    <section class="border-b border-ink bg-linen">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-5 p-4 xs:p-5 sm:p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-3">THE MEDIQUS PARADOX</div>
            <h2 class="font-serif mq-h2 text-ink mb-4">
              Why most clinical skincare fails the daily test.
            </h2>
            <p class="text-sm sm:text-base text-graphite leading-relaxed mb-2 lg:mb-6">
              Pharmacy formulas protect well but feel heavy in humid Indian heat. Cosmetic formulas feel silky using silicones and perfume. We engineered both out.
            </p>
          </div>
          <!-- Desktop CTA sits cleanly aligned with the proof table beside it -->
          <div class="hidden lg:block pt-4 border-t border-hairline">
            ${duoBtn('btn-primary px-6 min-h-[52px] text-xs', `START WITH THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          </div>
        </div>

        <div class="lg:col-span-7 p-4 xs:p-5 sm:p-8 lg:p-16 flex flex-col justify-center">
          <div class="grid grid-cols-2 pb-3 border-b-2 border-ink font-mono text-[11px] tracking-[0.12em] uppercase">
            <span class="text-graphite">TYPICAL SUNSCREEN &amp; WASH</span>
            <span class="text-olive font-semibold pl-3 sm:pl-4">MEDIQUS DAILY SYSTEM</span>
          </div>
          <div class="divide-y divide-hairline">
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-3 sm:gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Heavy silicone slip that traps sweat &amp; pills under reapplication.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-3 sm:pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">45-sec breathable matte</span> — bio-derived emollients built for 38°C+ heat.</div>
            </div>
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-3 sm:gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Chalky grey-violet cast on medium to deep Indian skin tones.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-3 sm:pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">0% white cast</span> — invisible dry-down across Fitzpatrick III–V.</div>
            </div>
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-3 sm:gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Stripping SLS cleansers that leave skin tight and trigger oil rebound.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-3 sm:pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">pH 5.5 barrier reset</span> — removes SPF completely in one gentle wash.</div>
            </div>
          </div>

          <!-- Mobile & Tablet CTA sits strictly AFTER the 3-Row Proof Table -->
          <div class="lg:hidden mt-6 pt-5 border-t border-hairline">
            ${duoBtn('btn-primary w-full sm:w-auto px-6 min-h-[52px] text-xs text-center', `START WITH THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: CLEAN SEVEN™ EXCLUSION LEDGER (Dark Obsidian #141413 + Alabaster Card with Iconic Yellow Scratch-Out) -->
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
        <div class="lg:col-span-5 p-4 xs:p-5 sm:p-8 lg:p-14 xl:p-16 border-b lg:border-b-0 lg:border-r border-parchment/15 flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-uv font-semibold mb-3">THE CLEAN SEVEN™ STANDARD</div>
            <h2 class="font-serif mq-h2 text-parchment mb-4">
              What we leave out is just as intentional as what we put in.
            </h2>
            <p class="text-sm sm:text-base text-parchment/75 leading-relaxed mb-7 max-w-md">
              Clean does not mean natural, and clinical does not mean harsh. Every MEDIQUS formula crosses out seven shortcut categories—so your skin gets performance without compromise.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="navigate('philosophy')" class="btn-dark-primary px-5 min-h-[46px] text-xs font-semibold">
              READ OUR PHILOSOPHY →
            </button>
          </div>
        </div>

        <!-- Floating Alabaster Ledger Card (All 7 visible at once; iconic UV-Yellow scratch-out on hover & scroll cue) -->
        <div class="lg:col-span-7 p-4 xs:p-5 sm:p-8 lg:p-12 xl:p-14">
          <div class="lab-scan-sheet bg-parchment text-ink border-2 border-parchment">
            <div class="divide-y divide-hairline">
              ${CLEAN_SEVEN_ITEMS.map((item, idx) => `
                <button
                  type="button"
                  onclick="openPhilosophyItem('${item.num}')"
                  data-strike-row="${idx}"
                  class="w-full px-4 sm:px-6 xl:px-7 py-4 sm:py-4.5 text-left ledger-row group grid grid-cols-[2rem_1fr_1.25rem] sm:grid-cols-[2.25rem_230px_1fr_1.25rem] items-center gap-x-3 sm:gap-x-4 gap-y-1 focus:outline-none"
                >
                  <span class="font-mono text-xs tracking-widest text-graphite group-hover:text-amberpharma transition-colors font-semibold">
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
