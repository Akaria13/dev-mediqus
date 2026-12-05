/* ---------------- VIEW 1: HOMEPAGE (v3.0 IA & COPY RESET · ONE JOB PER SECTION) ---------------- */
function renderHomeView() {
  const s = PRODUCTS.sunscreen;
  const c = PRODUCTS.cleanser;

  const cardBenefit = {
    sunscreen: 'Invisible SPF 50+ PA++++ that sets matte in 45 seconds.',
    cleanser: 'Lifts SPF 50+ and humid-climate sebum in one pH 5.5 wash.'
  };

  return `
    <!-- SECTION 1: HERO (Job: Desire & Positioning — Zero Repetition) -->
    <section class="border-b-2 border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">

        <!-- Left / Primary Column: Promise -> (Compact Mobile/Tablet Bottles) -> Single Primary CTA -->
        <div class="p-4 xs:p-5 sm:p-8 lg:p-16 xl:p-20 flex flex-col justify-between lg:border-r lg:border-ink">
          <div class="max-w-xl">
            <div class="font-mono text-[11px] xs:text-xs tracking-[0.14em] text-amberpharma font-semibold mb-2.5 sm:mb-4">
              CLEAN SEVEN™ CLINICAL SKINCARE
            </div>
            <h1 class="font-serif mq-h1 text-ink mb-3 sm:mb-5">
              Clinical rigor.<br/>Weightless <span class="hero-em">sensory</span> pleasure.
            </h1>
            <p class="text-graphite text-sm sm:text-base lg:text-lg leading-relaxed mb-5 sm:mb-7">
              In-vivo SPF 50+ and a pH 5.5 cleanser—built for Indian heat.
            </p>

            <!-- Compact Mobile & Tablet Inline Visual Strip -->
            <div class="grid grid-cols-2 gap-2.5 sm:gap-4 mb-5 sm:mb-7 lg:hidden">
              <div onmouseenter="prefetchProductMedia('sunscreen')" ontouchstart="prefetchProductMedia('sunscreen')" onclick="navigate('sunscreen')" class="cursor-pointer bg-linen border border-ink p-2.5 sm:p-3.5 text-left">
                <div class="${MEDIA.sunscreenHeroThumb ? 'aspect-square' : ''} bg-parchment border border-hairline overflow-hidden mb-2 ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                  ${renderHomeHeroCardMedia('sunscreen', 'h-32 xs:h-36 sm:h-48')}
                </div>
                <div class="font-mono text-[10px] xs:text-[11px] text-amberpharma font-semibold tracking-wider">01 · AM SHIELD</div>
                <div class="font-mono text-xs font-semibold uppercase truncate">DAILY SHIELD</div>
                <div class="font-mono text-[11px] text-graphite">50 ML · ₹1,299</div>
              </div>
              <div onmouseenter="prefetchProductMedia('cleanser')" ontouchstart="prefetchProductMedia('cleanser')" onclick="navigate('cleanser')" class="cursor-pointer bg-linen border border-ink p-2.5 sm:p-3.5 text-left">
                <div class="${MEDIA.cleanserHeroThumb ? 'aspect-square' : ''} bg-parchment border border-hairline overflow-hidden mb-2 ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                  ${renderHomeHeroCardMedia('cleanser', 'h-32 xs:h-36 sm:h-48')}
                </div>
                <div class="font-mono text-[10px] xs:text-[11px] text-amberpharma font-semibold tracking-wider">02 · PM RESET</div>
                <div class="font-mono text-xs font-semibold uppercase truncate">CLEANSER pH 5.5</div>
                <div class="font-mono text-[11px] text-graphite">150 ML · ₹999</div>
              </div>
            </div>
          </div>

          <div>
            ${duoBtn('btn-primary w-full sm:w-auto px-7 min-h-[52px] text-xs font-semibold text-center inline-flex items-center justify-center', `SHOP THE DAILY DUO — ${fmtINR(duoPrice())}`)}
            <div class="mt-3.5 flex items-center gap-4 font-mono text-xs text-graphite">
              <button onclick="navigate('sunscreen')" class="text-ink underline underline-offset-4 hover:text-amberpharma transition-colors">
                Explore Daily Shield →
              </button>
              <span class="text-hairline">|</span>
              <span>${(() => {
                const d = duoOffer();
                if (d.available) return `Save ₹199 on the pair`;
                if (d.inStock.length === 1) {
                  const p = PRODUCTS[d.inStock[0]];
                  return `${p.shortName} ₹${p.price.toLocaleString('en-IN')}`;
                }
                return 'Waitlist open';
              })()}</span>
            </div>
          </div>
        </div>

        <!-- Desktop Full Studio Bottle Stage (lg+) -->
        <div class="hidden lg:flex bg-linen lg:p-12 xl:p-16 flex-col justify-between">
          <div class="flex items-center justify-between font-mono text-xs tracking-[0.12em] text-graphite border-b border-hairline pb-3 mb-6">
            <span>THE DAILY SYSTEM</span>
            <span>02 FORMULATIONS</span>
          </div>

          ${MEDIA.homeHeroDuo ? `
            <div class="my-auto">
              <div class="aspect-[16/9] bg-parchment border border-ink overflow-hidden">
                ${renderHomeHeroDuoMedia()}
              </div>
              <div class="grid grid-cols-2 border-x border-b border-ink bg-parchment divide-x divide-ink">
                <div onmouseenter="prefetchProductMedia('sunscreen')" onclick="navigate('sunscreen')" class="cursor-pointer p-4 hover:bg-linen transition-colors text-left ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                  <div class="font-mono text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>01 · AM SHIELD</span>${stockTag('sunscreen')}</div>
                  <div class="font-mono text-xs font-semibold mt-0.5 uppercase">DAILY SHIELD SPF 50+</div>
                  <div class="font-mono text-xs text-graphite">50 ML · ₹1,299</div>
                </div>
                <div onmouseenter="prefetchProductMedia('cleanser')" onclick="navigate('cleanser')" class="cursor-pointer p-4 hover:bg-linen transition-colors text-left ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                  <div class="font-mono text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>02 · PM RESET</span>${stockTag('cleanser')}</div>
                  <div class="font-mono text-xs font-semibold mt-0.5 uppercase">BALANCING CLEANSER</div>
                  <div class="font-mono text-xs text-graphite">150 ML · ₹999</div>
                </div>
              </div>
            </div>
          ` : `
            <div class="grid grid-cols-2 gap-5 items-end my-auto py-2">
              <div onclick="navigate('sunscreen')" class="cursor-pointer group text-center">
                <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('sunscreen') === 'out' ? 'opacity-60' : ''}">
                  ${renderSunscreenSVG('h-72', true)}
                </div>
                <div class="mt-3.5 pt-3 border-t border-ink/15 text-left">
                  <div class="font-mono text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>01 · AM SHIELD</span>${stockTag('sunscreen')}</div>
                  <div class="font-mono text-xs font-semibold mt-0.5 uppercase">DAILY SHIELD SPF 50+</div>
                  <div class="font-mono text-xs text-graphite">50 ML · ₹1,299</div>
                </div>
              </div>

              <div onclick="navigate('cleanser')" class="cursor-pointer group text-center">
                <div class="bg-parchment border border-ink overflow-hidden transition-transform duration-200 group-hover:-translate-y-1 ${stockStatus('cleanser') === 'out' ? 'opacity-60' : ''}">
                  ${renderCleanserSVG('h-72', true)}
                </div>
                <div class="mt-3.5 pt-3 border-t border-ink/15 text-left">
                  <div class="font-mono text-xs text-amberpharma font-semibold tracking-widest flex flex-wrap items-center gap-y-1"><span>02 · PM RESET</span>${stockTag('cleanser')}</div>
                  <div class="font-mono text-xs font-semibold mt-0.5 uppercase">BALANCING CLEANSER</div>
                  <div class="font-mono text-xs text-graphite">150 ML · ₹999</div>
                </div>
              </div>
            </div>
          `}

          <div class="mt-6 pt-3 border-t border-hairline flex items-center justify-between font-mono text-xs text-graphite">
            <span>CALIBRATED FOR 38°C+ HUMIDITY</span>
            <span class="text-olive font-semibold">0% CAST · UNSCENTED</span>
          </div>
        </div>

      </div>
    </section>

    <!-- SECTION 2: OBSIDIAN AUTHORITY BAND (Job: Instant Value Anchor — Numbers Only, No Over-Explaining) -->
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-parchment/15">
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">ISO 24444 IN-VIVO</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight">SPF 50+</div>
        </div>
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">FITZPATRICK III–V</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight">0% CAST</div>
        </div>
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">HUMIDITY-PROOF</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight">38°C+</div>
        </div>
        <div class="p-4 xs:p-5 sm:p-7 lg:p-8 mq-reveal">
          <div class="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] text-uv font-semibold mb-1.5">60-DAY SUPPLY</div>
          <div class="font-serif text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-parchment tracking-tight">~₹22/DAY</div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: THE ESSENTIAL TWO (Job: Product Selection — 1 Sharp Benefit Line Per SKU) -->
    <section id="daily-system-showcase" class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto">
        <div class="px-4 xs:px-5 sm:px-8 py-4 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-linen/70">
          <div class="flex items-center gap-2.5 font-mono text-xs tracking-[0.12em]">
            <span class="font-semibold text-ink">STEP 01 AM</span>
            <span class="text-amberpharma font-bold">→</span>
            <span class="font-semibold text-ink">STEP 02 PM</span>
          </div>
          <span class="font-mono text-xs text-olive font-semibold">${duoOffer().available ? 'PAIR BOTH · SAVE ₹199' : 'DUO SAVINGS RETURN ON RESTOCK'}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 mq-fold-split">
          ${[s, c].map((p, idx) => `
            <article class="p-4 xs:p-5 sm:p-8 lg:p-14 flex flex-col justify-between ${idx === 0 ? 'border-b md:border-b-0 md:border-r border-ink' : ''}">
              <div>
                <div class="flex items-center justify-between font-mono text-xs tracking-widest mb-4">
                  <span class="text-amberpharma font-semibold">${p.stepTag}</span>
                  <span class="text-graphite uppercase">${p.format.split(' · ')[0]}</span>
                </div>

                <div onmouseenter="prefetchProductMedia('${p.id}')" ontouchstart="prefetchProductMedia('${p.id}')" onclick="navigate('${p.id}')" class="cursor-pointer bg-linen/50 border border-hairline hover:border-ink overflow-hidden hard-hover ${(p.id === 'sunscreen' ? MEDIA.sunscreenShowcase : MEDIA.cleanserShowcase) ? 'aspect-[4/3]' : 'py-7 sm:py-8'} mb-5 sm:mb-6 flex items-center justify-center">
                  ${renderShowcaseMedia(p.id)}
                </div>

                <div class="flex items-center gap-2 mb-1">
                  <h2 onclick="navigate('${p.id}')" class="cursor-pointer font-serif text-3xl sm:text-4xl leading-[1.08] text-ink hover:opacity-75 transition-opacity">${p.shortName}</h2>
                  ${stockTag(p.id)}
                </div>
                <p class="text-sm sm:text-base text-graphite leading-relaxed mb-6">${cardBenefit[p.id]}</p>
              </div>

              <div class="pt-4 border-t border-hairline">
                <div class="flex items-baseline justify-between mb-4 font-mono">
                  <div class="flex items-baseline gap-2.5">
                    <span class="text-2xl font-semibold text-ink">₹${p.price.toLocaleString('en-IN')}</span>
                    <span class="text-sm text-graphite line-through">₹${p.mrp.toLocaleString('en-IN')}</span>
                  </div>
                  <span class="text-[11px] px-2 py-0.5 bg-ink text-parchment font-semibold">SAVE ₹${p.saveAmt}</span>
                </div>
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

    <!-- SECTION 4: THE PARADOX (Job: Differentiation — Heading + 3-Row Proof + CTA) -->
    <section class="border-b border-ink bg-linen">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-5 p-4 xs:p-5 sm:p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-3">THE MEDIQUS DIFFERENCE</div>
            <h2 class="font-serif mq-h2 text-ink">
              Why most clinical skincare fails the daily test.
            </h2>
          </div>
          <div class="hidden lg:block pt-6 border-t border-hairline mt-8">
            ${duoBtn('btn-primary px-6 min-h-[52px] text-xs', `START WITH THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          </div>
        </div>

        <div class="lg:col-span-7 p-4 xs:p-5 sm:p-8 lg:p-16 flex flex-col justify-center">
          <div class="grid grid-cols-2 pb-3 border-b-2 border-ink font-mono text-[11px] tracking-[0.12em] uppercase">
            <span class="text-graphite">TYPICAL FORMULAS</span>
            <span class="text-olive font-semibold pl-3 sm:pl-4">MEDIQUS</span>
          </div>
          <div class="divide-y divide-hairline">
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-3 sm:gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Heavy silicone slip that traps sweat &amp; pills.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-3 sm:pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">45-sec breathable matte</span> — built for 38°C+ heat.</div>
            </div>
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-3 sm:gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Chalky grey-violet cast on Indian skin tones.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-3 sm:pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">0% white cast</span> — invisible on Fitzpatrick III–V.</div>
            </div>
            <div class="grid grid-cols-2 py-4 sm:py-5 gap-3 sm:gap-4">
              <div class="text-xs sm:text-sm text-graphite leading-snug">Stripping sulfates that trigger oil rebound.</div>
              <div class="text-xs sm:text-sm text-ink font-medium pl-3 sm:pl-4 border-l border-hairline leading-snug"><span class="text-olive font-mono font-semibold">pH 5.5 barrier reset</span> — lifts SPF in one wash.</div>
            </div>
          </div>

          <div class="lg:hidden mt-6 pt-5 border-t border-hairline">
            ${duoBtn('btn-primary w-full sm:w-auto px-6 min-h-[52px] text-xs text-center', `START WITH THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: CLEAN SEVEN™ EXCLUSION LEDGER (Job: Formulation Standard — No Redundant Marquee Below) -->
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
        <div class="lg:col-span-5 p-4 xs:p-5 sm:p-8 lg:p-14 xl:p-16 border-b lg:border-b-0 lg:border-r border-parchment/15 flex flex-col justify-between">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-uv font-semibold mb-3">THE CLEAN SEVEN™ STANDARD</div>
            <h2 class="font-serif mq-h2 text-parchment mb-4">
              What we leave out is just as intentional.
            </h2>
            <p class="text-sm sm:text-base text-parchment/75 leading-relaxed mb-7 max-w-md">
              Seven shortcut categories crossed off every formula—so your skin gets clinical performance without compromise.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="navigate('philosophy')" class="btn-dark-primary px-5 min-h-[46px] text-xs font-semibold">
              READ OUR PHILOSOPHY →
            </button>
          </div>
        </div>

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
  `;
}

function openPhilosophyItem(num) {
  navigate('philosophy');
  setTimeout(() => {
    jumpToMonographRow(num);
  }, 80);
}
