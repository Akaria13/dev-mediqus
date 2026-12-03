/* ---------------- VIEW 4: OUR PHILOSOPHY (OPEN 3-COLUMN CLINICAL MONOGRAPH) ---------------- */
function renderPhilosophyView() {
  const quickJumpLabels = {
    '01': 'SILICONES',
    '02': 'PEGS',
    '03': 'PARABENS',
    '04': 'SULFATES',
    '05': 'FRAGRANCE',
    '06': 'ESSENTIAL OILS',
    '07': 'ALCOHOLS'
  };

  return `
    <section class="border-b-2 border-ink bg-ink text-parchment">
      <div class="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div class="font-mono text-xs tracking-[0.16em] text-uv font-semibold mb-4">OUR PHILOSOPHY · THE CLEAN SEVEN™</div>
        <h1 class="font-serif text-4xl sm:text-6xl leading-[1.05] max-w-4xl mb-6">
          Clean does not mean natural.<br/>Clinical does not mean harsh.
        </h1>
        <p class="font-serif text-xl sm:text-2xl text-ink mb-6">
          Clean by intention. Clinical by science.
        </p>
        <p class="text-parchment/75 text-base sm:text-lg max-w-2xl leading-relaxed">
          What we leave out is just as intentional as what we put in. We never reject an ingredient simply because it is synthetic or unfamiliar—and we never include one simply because it is natural. Every molecule must earn its place through safety, skin compatibility, sensory elegance, and real-world performance in Indian climates.
        </p>
      </div>
    </section>

    <nav id="monograph-index-bar" class="sticky top-14 z-30 bg-parchment border-b border-ink" aria-label="Clean Seven Quick Jump">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-2.5 overflow-x-auto">
        <div class="flex items-center justify-start lg:justify-between gap-2 sm:gap-3 min-w-max font-mono text-xs tracking-[0.12em]">
          ${CLEAN_SEVEN_ITEMS.map((item, idx) => `
            <button
              onclick="jumpToMonographRow('${item.num}')"
              class="px-2.5 py-1.5 text-graphite hover:text-ink hover:bg-linen transition-colors inline-flex items-center gap-1.5 focus:outline-none"
            >
              <span class="text-amberpharma font-semibold">${item.num}</span>
              <span>${quickJumpLabels[item.num]}</span>
            </button>
            ${idx < CLEAN_SEVEN_ITEMS.length - 1 ? '<span class="text-hairline select-none" aria-hidden="true">·</span>' : ''}
          `).join('')}
        </div>
      </div>
    </nav>

    <section id="clean-seven-monograph" class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8">
          <div>
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-2">THE SEVEN EXCLUSIONS</div>
            <h2 class="font-serif text-4xl sm:text-5xl leading-[1.06] text-ink">
              Formulated by the Clean Seven™ standard.
            </h2>
          </div>
          <span class="font-mono text-xs tracking-[0.12em] text-graphite shrink-0">
            OPEN CLINICAL MONOGRAPH · 07 EXCLUSIONS
          </span>
        </div>

        <div class="hidden lg:grid lg:grid-cols-[24%_38%_38%] bg-linen border border-ink font-mono text-xs tracking-[0.14em] text-graphite uppercase">
          <div class="px-8 py-3.5 border-r border-ink">EXCLUSION</div>
          <div class="px-8 py-3.5 border-r border-ink">WHY WE LEAVE IT OUT</div>
          <div class="px-8 py-3.5">HOW WE FORMULATE INSTEAD</div>
        </div>

        <div class="border-l border-r border-b border-t lg:border-t-0 border-ink divide-y divide-ink">
          ${CLEAN_SEVEN_ITEMS.map(item => `
            <article
              id="clean-seven-row-${item.num}"
              class="grid grid-cols-1 lg:grid-cols-[24%_38%_38%] transition-colors"
            >
              <div class="bg-parchment p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
                <div>
                  <div class="font-mono text-xs tracking-[0.14em] text-amberpharma font-semibold mb-2.5">
                    ${item.num} / 07
                  </div>
                  <h3 class="font-serif text-2xl sm:text-3xl text-ink mb-2">
                    No ${item.name}
                  </h3>
                  <p class="text-xs sm:text-sm text-graphite leading-snug">
                    ${item.tagline}
                  </p>
                </div>
              </div>

              <div class="bg-parchment p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-ink">
                <div class="lg:hidden font-mono text-xs tracking-[0.14em] text-graphite font-semibold mb-2">
                  WHY WE LEAVE IT OUT
                </div>
                <p class="text-sm sm:text-[15px] text-graphite leading-relaxed">
                  ${item.whyOut}
                </p>
              </div>

              <div class="bg-linen/70 p-6 lg:p-8">
                <div class="lg:hidden font-mono text-xs tracking-[0.14em] text-ink font-semibold mb-2">
                  HOW WE FORMULATE INSTEAD
                </div>
                <div class="font-mono text-xs tracking-[0.14em] text-olive font-semibold mb-2">
                  [MEDIQUS ALTERNATIVE]
                </div>
                <p class="text-sm sm:text-[15px] text-ink leading-relaxed">
                  ${item.instead}
                </p>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="bg-ink text-parchment border-b border-ink">
      <div class="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div class="max-w-2xl">
          <div class="font-mono text-xs tracking-[0.16em] text-uv mb-3">PERFORMANCE FIRST · NEVER FEAR-BASED</div>
          <h2 class="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.06] text-parchment mb-3">
            Experience Clean Seven™ in two daily essentials.
          </h2>
          <p class="text-sm sm:text-base text-hairline/90 leading-relaxed">
            Every batch of Daily Shield SPF 50+ PA++++ and Balancing Cleanser is dermatologist patch-tested and adheres to all seven exclusions—delivering calm, breathable skin without routine fatigue.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 shrink-0">
          ${duoBtn('btn-primary px-6 py-4 text-xs font-semibold text-center', `SHOP THE DAILY DUO — ${fmtINR(duoPrice())}`)}
          <button onclick="navigate('sunscreen')" class="border border-hairline/60 text-parchment hover:bg-parchment hover:text-ink font-mono text-xs tracking-[0.08em] px-6 py-4 transition-colors text-center">
            EXPLORE DAILY SHIELD
          </button>
        </div>
      </div>
    </section>

    <section class="border-b border-ink bg-parchment">
      <div class="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div class="border border-ink grid grid-cols-1 lg:grid-cols-2 bg-parchment">
          <div class="p-6 sm:p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-ink flex flex-col justify-between">
            <div>
              <div class="font-mono text-xs tracking-[0.16em] text-olive font-semibold mb-3">ENVIRONMENTAL &amp; SKIN RESPONSIBILITY</div>
              <h2 class="font-serif text-3xl sm:text-4xl text-ink mb-5">Our Polymer Commitment</h2>
              <p class="text-sm sm:text-base text-graphite leading-relaxed mb-5">
                Many lightweight gels and sunscreens rely on synthetic acrylic polymers (like carbomers and acrylate crosspolymers) or persistent insoluble microplastic particles to create smooth texture.
              </p>
              <p class="text-sm sm:text-base text-ink leading-relaxed mb-8">
                MEDIQUS builds texture using <strong>naturally derived, biodegradable-origin polymers</strong>—such as plant-derived gums, starches, and appropriately refined cellulose systems—with zero synthetic acrylics and zero microplastics.
              </p>
            </div>

            <div class="grid grid-cols-2 border-t border-l border-ink font-mono text-xs">
              <div class="p-4 border-r border-b border-ink bg-linen/70">
                <div class="text-olive font-semibold mb-1">✓ USED BY MEDIQUS</div>
                <div class="text-graphite">Plant-derived gums &amp; refined cellulose networks</div>
              </div>
              <div class="p-4 border-r border-b border-ink bg-parchment">
                <div class="text-amberpharma font-semibold mb-1">✕ LEFT OUT</div>
                <div class="text-graphite">Synthetic acrylics &amp; persistent microplastics</div>
              </div>
            </div>
          </div>

          <div class="p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <div class="font-mono text-xs tracking-[0.16em] text-amberpharma font-semibold mb-3">RADICAL CLARITY</div>
              <h2 class="font-serif text-3xl sm:text-4xl text-ink mb-5">What We Never Claim</h2>
              <p class="text-sm sm:text-base text-graphite leading-relaxed mb-6">
                We believe modern consumers deserve honesty, not fear-based greenwashing. MEDIQUS intentionally does <strong class="text-ink">not</strong> claim to be:
              </p>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono text-xs mb-6">
                <div class="border border-ink bg-linen/70 px-3 py-3 text-ink">✕ 100% NATURAL</div>
                <div class="border border-ink bg-linen/70 px-3 py-3 text-ink">✕ ORGANIC</div>
                <div class="border border-ink bg-linen/70 px-3 py-3 text-ink">✕ HERBAL</div>
                <div class="border border-ink bg-linen/70 px-3 py-3 text-ink">✕ CHEMICAL-FREE</div>
                <div class="border border-ink bg-linen/70 px-3 py-3 text-ink sm:col-span-2">✕ SYNTHETIC-FREE</div>
              </div>
            </div>
            <p class="text-sm text-graphite leading-relaxed pt-4 border-t border-hairline">
              A modern synthetic UV filter is entirely right for MEDIQUS when it delivers proven, photostable protection. A natural extract is rejected the moment it brings unnecessary irritation or instability.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function jumpToMonographRow(num) {
  const el = document.getElementById(`clean-seven-row-${num}`);
  if (!el) return;
  const indexBar = document.getElementById('monograph-index-bar');
  const offset = 56 + (indexBar ? indexBar.offsetHeight : 44) + 16;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: y, behavior: 'smooth' });

  el.classList.remove('row-pulse');
  void el.offsetWidth;
  el.classList.add('row-pulse');
}

