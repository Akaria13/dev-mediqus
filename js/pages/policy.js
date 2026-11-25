function slugify(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' });
}

function renderPolicyView(slug) {
  const P = POLICIES[slug];
  const idx = POLICY_ORDER.findIndex(x => x[0] === slug);
  const prev = POLICY_ORDER[idx - 1];
  const next = POLICY_ORDER[idx + 1];
  const navBtn = ([s, t]) => `
    <button onclick="navigate('${s}')" ${s === slug ? 'aria-current="page"' : ''} class="block w-full text-left px-3 py-2 text-sm border-l-2 ${s === slug ? 'border-ink bg-linen font-semibold text-ink' : 'border-transparent text-graphite hover:text-ink hover:bg-linen/60'}">
      ${t}
    </button>`;
  const group = (name, items) => `
    <div class="mb-6">
      <div class="font-mono text-xs tracking-widest text-graphite mb-2 px-3">${name}</div>
      ${items.map(navBtn).join('')}
    </div>`;
  const toc = P.sections.map((s, i) => `
    <button onclick="scrollToSection('${slugify(s.h)}')" class="block w-full text-left px-3 py-1.5 text-sm text-graphite hover:text-ink">
      ${i + 1}. ${s.h}
    </button>`).join('');

  return `
    <div class="border-b border-hairline bg-parchment">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 font-mono text-xs tracking-widest text-graphite">
        <button onclick="navigate('home')" class="hover:text-ink hover:underline underline-offset-4">HOME</button>
        <span>/</span>
        <span>${P.group.toUpperCase()}</span>
        <span>/</span>
        <span class="text-ink font-medium">${P.title.toUpperCase()}</span>
      </div>
    </div>
    <section class="bg-parchment">
      <div class="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <!-- Scrollable Sticky Sidebar on Desktop + Clean Bottom Border on Mobile -->
        <aside class="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-ink p-4 sm:p-6 lg:p-8">
          <div class="lg:sticky lg:top-20 lg:max-h-[calc(100vh-88px)] lg:overflow-y-auto pr-1">
            <label for="policy-select" class="lg:hidden block font-mono text-xs tracking-widest text-graphite mb-2">POLICIES</label>
            <select id="policy-select" onchange="navigate(this.value)" class="lg:hidden w-full px-3.5 py-3 bg-parchment border border-ink font-sans text-base mb-4">
              ${POLICY_ORDER.map(([s, t]) => `<option value="${s}" ${s === slug ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
            <nav aria-label="Policies" class="hidden lg:block">${group('LEGAL', POLICY_ORDER.slice(0, 4))}${group('ORDERS & DELIVERY', POLICY_ORDER.slice(4))}</nav>

            <div class="hidden lg:block pt-4 border-t border-hairline">
              <div class="px-3 py-1.5 font-mono text-xs tracking-widest text-graphite">ON THIS PAGE</div>
              <div class="mt-1">${toc}</div>
            </div>

            <details class="lg:hidden border border-hairline">
              <summary class="cursor-pointer px-3 py-2 font-mono text-xs tracking-widest text-graphite">ON THIS PAGE</summary>
              <div class="pb-2">${toc}</div>
            </details>
          </div>
        </aside>
        <article class="lg:col-span-9 px-4 sm:px-8 lg:px-16 py-10 lg:py-16">
          <div class="max-w-[68ch]">
            <div class="font-mono text-xs tracking-[0.16em] text-amberpharma mb-3">${P.group.toUpperCase()}</div>
            <h1 class="font-serif text-4xl sm:text-5xl leading-[1.05] mb-3">${P.title}</h1>
            <p class="text-sm text-graphite mb-8">Last updated: ${C.updated}</p>
            ${SHOW_PLACEHOLDER_FLAGS ? `<div class="mb-8 p-3 border border-amberpharma text-amberpharma text-sm bg-parchment"><strong>Draft.</strong> Fill every [bracketed] value in the <code>C</code> config, then have a lawyer review before publishing (set SHOW_PLACEHOLDER_FLAGS = false).</div>` : ''}
            <div class="border border-ink bg-linen p-5 mb-10">
              <div class="font-mono text-xs tracking-widest text-graphite mb-2">IN SHORT</div>
              <p class="text-base leading-relaxed">${P.tldr}</p>
              ${P.cta ? `<button onclick="${P.cta.fn}" class="btn-secondary mt-4 px-5 py-3 text-xs">${P.cta.label}</button>` : ''}
            </div>
            ${P.sections.map((s, i) => `
              <section id="${slugify(s.h)}" class="mb-10 scroll-mt-24">
                <h2 class="font-serif text-2xl sm:text-3xl mb-3">${i + 1}. ${s.h}</h2>
                ${(s.p || []).map(t => `<p class="text-base leading-[1.75] text-ink/90 mb-3">${t}</p>`).join('')}
                ${s.ul ? `<ul class="list-disc pl-5 space-y-2 text-base leading-[1.7] text-ink/90">${s.ul.map(li => `<li>${li}</li>`).join('')}</ul>` : ''}
              </section>`).join('')}
            <div class="border border-ink p-5 mt-12">
              <div class="font-semibold mb-1">Questions about this page?</div>
              <p class="text-sm text-graphite">Write to ${C.email} or call ${C.phone} (${C.hours}).</p>
            </div>
            <div class="grid grid-cols-2 gap-3 mt-8">
              ${prev ? `<button onclick="navigate('${prev[0]}')" class="btn-secondary px-4 py-3 text-xs text-left">← ${prev[1].toUpperCase()}</button>` : '<span></span>'}
              ${next ? `<button onclick="navigate('${next[0]}')" class="btn-secondary px-4 py-3 text-xs text-right">${next[1].toUpperCase()} →</button>` : '<span></span>'}
            </div>
          </div>
        </article>
      </div>
    </section>`;
}

