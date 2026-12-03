/* ---------------- VIEW 2 & 3: CONVERSION-ENGINEERED PDP + MEDIK8-STYLE KEY ACTIVES ---------------- */
function renderPDPView(product) {
  const other = product.id === 'sunscreen' ? PRODUCTS.cleanser : PRODUCTS.sunscreen;
  const frames = getPDPFrames(product);
  const activeFrame = frames[state.mobileSlide] || frames[0];
  const pinValue = state.pinDraft || state.pincode || '';

  return `
    <!-- SECTION: PDP Breadcrumb -->
    <div class="border-b border-hairline bg-parchment">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between font-mono text-xs tracking-widest text-graphite">
        <div>
          <button onclick="navigate('home')" class="hover:text-ink underline-offset-4 hover:underline">HOME</button>
          <span class="mx-2">/</span>
          <span class="text-ink font-medium uppercase">${product.shortName}</span>
        </div>
        <span>${product.stepTag}</span>
      </div>
    </div>

    <!-- SECTION: 50/50 Photo-Ready 1+2+1 Editorial Grid (Left) + Natural Sticky Buy Box (Right) -->
    <section class="border-b border-ink">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 mq-fold-split items-start">

        <!-- LEFT COLUMN (50%): Mobile Compact Viewer (< lg) + Desktop 1+2+1 Editorial Grid (lg+) -->
        <div class="border-b md:border-b-0 md:border-r border-ink md:sticky md:top-14 md:self-start lg:static">

          <!-- MOBILE COMPACT GALLERY VIEWER (< lg) -->
          <div class="lg:hidden">
            <div class="${activeFrame.bgClass} border-b border-ink" data-shopify-media-slot="${activeFrame.slot}">
              <div class="px-4 py-2 border-b border-hairline flex items-center justify-between font-mono text-[11px] tracking-[0.12em] text-graphite">
                <span class="text-ink font-semibold truncate pr-2">${activeFrame.tag}</span>
                <span class="shrink-0">0${state.mobileSlide + 1} / 0${frames.length}</span>
              </div>

              <div ontouchstart="onGalleryTouchStart(event)" ontouchend="onGalleryTouchEnd(event)" class="pdp-mobile-stage relative px-4 py-2.5 flex items-center justify-center overflow-hidden touch-pan-y">
                <button onclick="setMobileSlide(${state.mobileSlide - 1})" aria-label="Previous Figure" class="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-parchment/95 border border-ink font-mono text-xs flex items-center justify-center hover:bg-ink hover:text-parchment transition-colors">
                  ←
                </button>
                <div class="w-full h-full px-10 flex items-center justify-center overflow-hidden">
                  ${activeFrame.content}
                </div>
                <button onclick="setMobileSlide(${state.mobileSlide + 1})" aria-label="Next Figure" class="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-parchment/95 border border-ink font-mono text-xs flex items-center justify-center hover:bg-ink hover:text-parchment transition-colors">
                  →
                </button>
              </div>

              <div class="h-[46px] px-4 border-t border-hairline bg-parchment font-mono text-[11px] leading-snug tracking-wider text-graphite flex items-center overflow-hidden">
                <span class="line-clamp-2">${activeFrame.caption}</span>
              </div>
            </div>

            <!-- 4-Column 0px Thumbnail Strip -->
            <div class="grid grid-cols-4 divide-x divide-ink bg-parchment font-mono text-[11px] tracking-wider">
              ${frames.map((f, i) => `
                <button onclick="setMobileSlide(${i})" class="py-2.5 px-1 text-center transition-colors ${state.mobileSlide === i ? 'bg-ink text-parchment font-semibold' : 'bg-parchment text-graphite hover:bg-linen'}">
                  ${f.thumbLabel}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- DESKTOP 1 + 2 + 1 EDITORIAL GALLERY GRID (lg+) -->
          <div class="hidden lg:flex lg:flex-col divide-y divide-ink">
            <figure class="${frames[0].bgClass} min-h-[480px] max-h-[580px] flex flex-col justify-between" data-shopify-media-slot="fig-01">
              <div class="px-6 py-3 border-b border-hairline flex items-center justify-between font-mono text-xs tracking-[0.14em]">
                <span class="text-ink font-semibold">${frames[0].tag}</span>
                <span class="text-graphite">01 / 04</span>
              </div>
              <div class="flex-1 flex items-center justify-center p-8 overflow-hidden">
                ${frames[0].content}
              </div>
              <figcaption class="px-6 py-3 border-t border-hairline bg-parchment font-mono text-xs tracking-[0.1em] text-graphite">
                ${frames[0].caption}
              </figcaption>
            </figure>

            <div class="grid grid-cols-2 divide-x divide-ink">
              ${[frames[1], frames[2]].map((f, idx) => `
                <figure class="${f.bgClass} flex flex-col justify-between" data-shopify-media-slot="${f.slot}">
                  <div class="px-4 py-3 border-b border-hairline flex items-center justify-between font-mono text-xs tracking-[0.1em]">
                    <span class="text-ink font-semibold truncate">${f.tag.replace(' / ', ' · ')}</span>
                    <span class="text-graphite shrink-0">0${idx + 2}</span>
                  </div>
                  <div class="flex-1 flex items-center justify-center p-5">
                    ${f.content}
                  </div>
                  <figcaption class="px-4 py-2.5 border-t border-hairline bg-parchment font-mono text-xs text-graphite leading-snug">
                    ${f.caption}
                  </figcaption>
                </figure>
              `).join('')}
            </div>

            <figure class="${frames[3].bgClass} flex flex-col justify-between" data-shopify-media-slot="fig-04">
              <div class="px-6 py-3 border-b border-hairline flex items-center justify-between font-mono text-xs tracking-[0.14em]">
                <span class="text-ink font-semibold">${frames[3].tag}</span>
                <span class="text-graphite">04 / 04</span>
              </div>
              <div class="flex-1 flex items-center justify-center p-8">
                ${frames[3].content}
              </div>
              <figcaption class="px-6 py-3 border-t border-hairline bg-parchment font-mono text-xs tracking-[0.1em] text-graphite">
                ${frames[3].caption}
              </figcaption>
            </figure>
          </div>
        </div>

        <!-- RIGHT COLUMN (50%): NATURAL STICKY BUY BOX -->
        <div class="p-4 xs:p-5 sm:p-8 lg:p-12 xl:p-14 bg-parchment lg:sticky lg:top-14 lg:self-start pdp-buybox">
          <div class="flex items-center justify-between font-mono text-xs tracking-[0.12em] mb-2.5">
            <span class="text-amberpharma font-semibold">${product.code}</span>
            <span class="px-2 py-0.5 border border-ink bg-linen">${product.format}</span>
          </div>

          <h1 class="font-serif text-3xl xs:text-4xl sm:text-5xl leading-[1.05] text-ink mb-1">${product.name}</h1>
          <p class="text-sm text-graphite mb-4">${product.subtitle}</p>

          <!-- De-Boxed Clinical Verification Line (Zero Box-on-Box Monotony) -->
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs mb-4">
            <span class="text-olive font-semibold">${product.authorityBadges.join(' · ').replace(/\[✓\]\s*/g, '✓ ')}</span>
            <button type="button" onclick="openLabModal()" class="text-ink underline underline-offset-4 hover:text-amberpharma transition-colors">
              Lab Dossier →
            </button>
          </div>

          <!-- CRO Strikethrough Price + Unit Price -->
          <div class="flex flex-wrap items-baseline gap-3 pb-4 mb-4 border-b border-hairline font-mono">
            <span class="text-3xl font-semibold text-ink">₹${product.price.toLocaleString('en-IN')}</span>
            <span class="text-base text-graphite line-through">MRP ₹${product.mrp.toLocaleString('en-IN')}</span>
            <span class="text-[11px] px-2.5 py-1 bg-ink text-parchment font-semibold tracking-wider">SAVE ₹${product.saveAmt} · ${product.savePct}</span>
            <span class="text-xs text-graphite w-full sm:w-auto sm:ml-auto">INCL. TAXES · ${product.id === 'sunscreen' ? '~45–60 DAYS (~₹22/DAY)' : '~60–75 DAYS (~₹15/DAY)'}</span>
          </div>

          <p class="text-sm text-graphite leading-relaxed mb-5">${product.shortPitch}</p>

          <!-- Primary & Express CTAs -->
          ${pdpCTAs(product)}

          <!-- Quiet Logistical Reassurance Bar (Free Launch Shipping · Prepaid Only) -->
          <div class="grid grid-cols-3 border-y border-hairline py-2.5 divide-x divide-hairline font-mono text-[11px] xs:text-xs text-graphite text-center mb-5">
            <div class="py-2 px-1.5">Free launch shipping</div>
            <div class="py-2 px-1.5">Dispatches in 24 hrs</div>
            <div class="py-2 px-1.5">Patch-tested</div>
          </div>

          <!-- Compact Pincode Delivery Estimator (IST 2 PM Cutoff) -->
          <form onsubmit="checkPincode(event)" class="border border-hairline bg-linen/40 p-3.5 mb-5">
            <div class="flex items-center gap-2">
              <label for="pdp-pin" class="font-mono text-xs tracking-wider text-graphite shrink-0">DELIVERY:</label>
              <input id="pdp-pin" data-fmt="pin" inputmode="numeric" pattern="[1-9][0-9]{5}" autocomplete="postal-code" placeholder="Enter 6-digit pincode" value="${esc(pinValue)}" class="flex-1 min-w-0 px-3 py-2 bg-parchment border border-ink font-sans text-sm focus:bg-linen" />
              <button type="submit" class="btn-secondary px-4 py-2 text-xs shrink-0">CHECK</button>
            </div>
            <p id="pin-result" aria-live="polite" class="mt-2.5 min-h-[2.75rem] flex items-center text-xs text-graphite leading-relaxed"><span>${state.pincode ? pinResultHTML(state.pincode) : 'Enter your 6-digit pincode for dispatch &amp; delivery dates.'}</span></p>
          </form>

          ${product.id === 'sunscreen' ? `
          <!-- Interactive Self-Reference Proof: Fitzpatrick III–V Indian Skin-Tone Zero-Cast Toggle -->
          <div class="mb-5 pt-4 border-t border-hairline">
            <div class="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] mb-2.5">
              <span class="text-graphite">TESTED ON INDIAN SKIN TONES</span>
              <span class="text-olive font-semibold">0% WHITE CAST</span>
            </div>
            <div class="grid grid-cols-3 gap-2 mb-2.5">
              ${[
                { id: 'III', label: 'TYPE III', tone: 'Light–Medium', swatch: '#D9A782', note: 'Invisible satin-matte in 40 sec. Zero chalkiness around beard or eyebrows.' },
                { id: 'IV', label: 'TYPE IV', tone: 'Olive–Wheat', swatch: '#B37A52', note: 'True 0% grey cast in direct sunlight & 38°C humidity. No pilling on reapplication.' },
                { id: 'V', label: 'TYPE V', tone: 'Deep–Rich', swatch: '#7D4E32', note: 'Zero purple/ashy undertone under flash or daylight. Breathable natural finish.' }
              ].map(t => `
                <button type="button" onclick="setSkinTone('${t.id}')" class="p-2 text-left border transition-colors ${(state.skinTone || 'IV') === t.id ? 'border-ink bg-linen' : 'border-hairline bg-parchment hover:border-ink/50'}">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="w-3.5 h-3.5 inline-block border border-ink/40 shrink-0" style="background:${t.swatch}"></span>
                    <span class="font-mono text-[11px] font-semibold text-ink">${t.label}</span>
                  </div>
                  <div class="font-mono text-[10px] text-graphite truncate">${t.tone}</div>
                </button>
              `).join('')}
            </div>
            <p class="text-xs text-ink/85 bg-linen/70 px-3 py-2 border-l-2 border-olive leading-relaxed">
              ${({
                III: 'Fitzpatrick III (Light–Medium): Invisible satin-matte in 40 sec. Zero chalkiness around eyebrows or facial hair.',
                IV: 'Fitzpatrick IV (Olive–Wheat): True 0% grey cast in direct Indian sunlight & 38°C+ humidity. Zero pilling on reapplication.',
                V: 'Fitzpatrick V (Deep–Rich): Zero purple or ashy undertone in daylight or flash. Breathable, non-greasy finish.'
              })[state.skinTone || 'IV']}
            </p>
          </div>` : ''}

          <div class="pt-4 border-t border-hairline">
          ${duoOffer().available ? `<!-- Smart 1-Click Complete Your Routine Daily Duo Cross-Sell -->
          <div class="border border-ink bg-linen p-4">
            <div class="flex items-center justify-between font-mono text-xs tracking-[0.12em] mb-1">
              <span class="text-amberpharma font-semibold">COMPLETE YOUR ROUTINE · SAVE ₹199 EXTRA</span>
              <span class="text-olive font-semibold">${fmtINR(duoPrice())}</span>
            </div>
            <div class="flex items-center gap-3.5 my-2.5">
              <div class="w-12 h-14 bg-parchment border border-hairline shrink-0 flex items-center justify-center overflow-hidden">${other.id === "sunscreen" ? renderSunscreenSVG("h-12") : renderCleanserSVG("h-12")}</div>
              <div>
              <div class="text-sm font-semibold text-ink">
              Pair with ${other.shortName} (${other.format.split(' · ')[0].toLowerCase()})
            </div>
            <p class="text-xs text-graphite mt-1 mb-3.5 leading-relaxed">
              Add ${other.shortName} for <strong class="text-ink">₹${other.duoAddonPrice.toLocaleString('en-IN')}</strong> (instead of ₹${other.price.toLocaleString('en-IN')}). Unlocks The Daily Duo + 5% Refill Credit.
            </p>
              </div>
            </div>
            ${duoBtn('w-full btn-checkout py-3 text-xs font-semibold', `+ COMPLETE THE DAILY DUO — ${fmtINR(duoPrice())} TOTAL`)}
          </div>` : pdpDuoFallback(product, other)}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION A (PDP): MEDIK8-INSPIRED KEY ACTIVES ARCHITECTURE -->
    <section class="border-b border-ink bg-linen/60">
      <div class="max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div class="max-w-2xl">
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-2">KEY ACTIVES ARCHITECTURE</div>
            <h2 class="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.06] text-ink mb-3">
              ${product.id === 'sunscreen' ? 'How SPF 50+ dries matte in 45 seconds—without silicones or drying alcohol.' : 'How pH 5.5 lifts photostable SPF in one wash—without stripping your barrier.'}
            </h2>
            <p class="text-sm sm:text-base text-graphite leading-relaxed">
              ${product.keyActivesIntro}
            </p>
          </div>
          <div class="font-mono text-xs text-olive border border-ink bg-parchment px-3.5 py-2 shrink-0">
            04 KEY ACTIVES · 07 CLEAN SEVEN™ EXCLUSIONS
          </div>
        </div>

        ${SHOW_PLACEHOLDER_FLAGS ? '<div class="mb-4 p-3 border border-amberpharma text-amberpharma font-mono text-xs tracking-wider bg-parchment">ACTIVES PLACEHOLDER — UPDATE WITH FINAL HERO ACTIVES &amp; CONCENTRATIONS BEFORE LAUNCH</div>' : ''}

        <!-- 4-Column Clinical Active Cards (Medik8 Hierarchy in Swiss 0px Grid) -->
        <div class="border-t border-l border-ink grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-parchment">
          ${product.keyActives.map(act => `
            <article class="border-r border-b border-ink p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 font-mono text-xs pb-3 mb-4 border-b border-hairline">
                  <span class="text-amberpharma font-semibold">${act.code}</span>
                  <span class="text-olive font-semibold text-right">${act.grade}</span>
                </div>
                <div class="font-mono text-xs tracking-wider text-graphite mb-1.5">${act.role}</div>
                <h3 class="font-serif text-xl sm:text-2xl leading-snug text-ink mb-3">${act.name}</h3>
                <p class="text-sm text-graphite leading-relaxed">${act.benefit}</p>
              </div>
            </article>
          `).join('')}
        </div>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-graphite">
          <span>ZERO SILICONES · ZERO PEGS · ZERO FRAGRANCE · ZERO ESSENTIAL OILS</span>
          <button onclick="navigate('philosophy')" class="text-ink underline underline-offset-4 hover:text-amberpharma">
            SEE ALL 07 CLEAN SEVEN™ EXCLUSIONS →
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION B (PDP): Full-Width Sensory & Climate Specification Matrix + Technical Accordions -->
    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        <!-- Left: Sensory & Climate Spec Matrix -->
        <div class="p-4 xs:p-5 sm:p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink">
          <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-2">FORMULATION TELEMETRY</div>
          <h2 class="font-serif text-3xl sm:text-4xl mb-6">Sensory &amp; Climate Profile</h2>
          <p class="text-sm text-graphite leading-relaxed mb-6">${product.description}</p>

          <div class="border-t border-l border-ink grid grid-cols-1 sm:grid-cols-2">
            ${product.sensoryGrid.map((row, idx) => `
              <div class="p-4 border-r border-b border-ink ${idx === product.sensoryGrid.length - 1 ? 'sm:col-span-2 bg-linen/60' : 'bg-parchment'}">
                <div class="font-mono text-xs tracking-widest text-graphite">${sc(row.label)}</div>
                <div class="font-mono text-xs font-semibold text-ink mt-1">${sc(row.value)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Right: Technical Accordions -->
        <div class="p-4 xs:p-5 sm:p-8 lg:p-16 bg-linen/40">
          <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-2">TECHNICAL SPECIFICATION</div>
          <h2 class="font-serif text-3xl sm:text-4xl mb-6">Architecture, Testing &amp; Dosage</h2>

          <div id="pdp-accordions" class="border-t border-ink">
            ${renderAccordionsHTML(product)}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION C (PDP): Clinical & Skin-Profile Verification Ledger -->
    <section class="border-b border-ink bg-linen">
      <div class="max-w-[1440px] mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-olive font-semibold mb-2">CLINICAL &amp; WEAR-TEST LOGS</div>
            <h2 class="font-serif text-3xl sm:text-4xl">Real-climate skin-profile verification</h2>
          </div>
          <div class="font-mono text-xs text-graphite border border-ink bg-parchment px-3 py-1.5">
            ${product.id === 'sunscreen' ? 'IN-VIVO SPF 50+ PA++++ · DERMATOLOGIST PATCH-TESTED' : 'pH 5.5 VERIFIED · DERMATOLOGIST PATCH-TESTED'}
          </div>
        </div>

        ${SHOW_PLACEHOLDER_FLAGS ? '<div class="mb-4 p-3 border border-amberpharma text-amberpharma font-mono text-xs tracking-wider bg-parchment">PLACEHOLDER CONTENT — REPLACE WITH REAL PANEL / LAB DATA BEFORE LAUNCH (SET SHOW_PLACEHOLDER_FLAGS = false)</div>' : ''}
        <div class="border-t border-l border-ink grid grid-cols-1 lg:grid-cols-3 bg-parchment">
          ${product.wearLogs.map(log => `
            <article class="border-r border-b border-ink p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between font-mono text-xs tracking-widest pb-3 mb-4 border-b border-hairline">
                  <span class="text-amberpharma font-semibold">${log.id}</span>
                  <span class="${SHOW_PLACEHOLDER_FLAGS ? 'text-amberpharma' : 'text-olive'}">${SHOW_PLACEHOLDER_FLAGS ? '[SAMPLE DATA]' : '[VERIFIED]'}</span>
                </div>

                <div class="grid grid-cols-2 gap-3 font-mono text-xs mb-5 pb-4 border-b border-hairline">
                  <div>
                    <div class="text-graphite">SKIN TYPE</div>
                    <div class="text-ink font-semibold mt-0.5">${log.skinType}</div>
                  </div>
                  <div>
                    <div class="text-graphite">CLIMATE / CITY</div>
                    <div class="text-ink font-semibold mt-0.5">${log.climate}</div>
                  </div>
                  <div>
                    <div class="text-graphite">${sc(log.metricALabel)}</div>
                    <div class="text-olive font-semibold mt-0.5">${sc(log.metricAVal)}</div>
                  </div>
                  <div>
                    <div class="text-graphite">${sc(log.metricBLabel)}</div>
                    <div class="text-ink font-semibold mt-0.5">${sc(log.metricBVal)}</div>
                  </div>
                </div>

                <p class="text-sm text-ink leading-relaxed">“${log.verdict}”</p>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- SECTION D (PDP): Product FAQs Accordion -->
    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div class="lg:col-span-4 p-4 xs:p-5 sm:p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-ink">
          <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-2">FREQUENTLY ASKED</div>
          <h2 class="font-serif text-3xl sm:text-4xl mb-4">Questions about ${product.shortName}</h2>
          <p class="text-sm text-graphite leading-relaxed">
            Straightforward clinical answers on testing, Indian climate wear, and daily pairing.
          </p>
        </div>

        <div class="lg:col-span-8 p-4 xs:p-5 sm:p-8 lg:p-16">
          <div id="pdp-faqs" class="border-t border-hairline">
            ${renderFaqsHTML(product)}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAccordionsHTML(product) {
  return product.accordions.map((acc, idx) => `
    <div class="border-b border-ink">
      <button onclick="toggleAccordion(${idx})" aria-expanded="${state.openAccordion === idx}" class="w-full py-4 flex items-center justify-between text-left font-mono text-xs font-semibold tracking-wider hover:bg-linen px-2 transition-colors">
        <span>${acc.title}</span>
        <span>${state.openAccordion === idx ? '[−]' : '[+]'}</span>
      </button>
      ${state.openAccordion === idx ? `
        <div class="px-2 pb-5 text-sm text-graphite leading-relaxed">
          ${acc.body}
        </div>
      ` : ''}
    </div>
  `).join('');
}

function renderFaqsHTML(product) {
  return product.faqs.map((faq, idx) => `
    <div class="border-b border-hairline">
      <button onclick="toggleFaq(${idx})" aria-expanded="${state.openFaq === idx}" class="w-full py-5 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-ink hover:bg-linen/60 px-2 transition-colors">
        <span>${faq.q}</span>
        <span class="font-mono text-xs text-graphite shrink-0">${state.openFaq === idx ? '[−]' : '[+]'}</span>
      </button>
      ${state.openFaq === idx ? `
        <div class="px-2 pb-5 text-sm text-graphite leading-relaxed">
          ${faq.a}
        </div>
      ` : ''}
    </div>
  `).join('');
}

/* Targeted DOM Updates for Accordions & FAQs (Preserves Pincode Draft & Focus) */
function toggleAccordion(idx) {
  state.openAccordion = state.openAccordion === idx ? -1 : idx;
  const el = document.getElementById('pdp-accordions');
  const p = PRODUCTS[state.view];
  if (el && p) el.innerHTML = renderAccordionsHTML(p);
}

function toggleFaq(idx) {
  state.openFaq = state.openFaq === idx ? -1 : idx;
  const el = document.getElementById('pdp-faqs');
  const p = PRODUCTS[state.view];
  if (el && p) el.innerHTML = renderFaqsHTML(p);
}


function setSkinTone(tone) {
  state.skinTone = tone;
  renderApp();
}
