/* -----------------------------------------------------------------------
 * 4. REFINED APOTHECARY VISUALS (AUTO-SWAPS TO MEDIA URLS WHEN PROVIDED)
 * --------------------------------------------------------------------- */
const MEDIA_META = {
  'images/web/daily-duo-hero.webp': {
    width: 1440,
    height: 804,
    srcset: 'images/web/daily-duo-hero-720.webp 720w, images/web/daily-duo-hero.webp 1440w',
    sizes: '(min-width: 1024px) 44vw, 100vw',
    mobileSrc: 'images/web/daily-duo-hero-720.webp'
  },
  'images/mediqus-square-thumbnails/01-daily-shield-fig01-800x800.webp': { width: 800, height: 800 },
  'images/mediqus-square-thumbnails/02-balancing-cleanser-fig01-800x800.webp': { width: 800, height: 800 },
  'images/web/showcase-daily-shield.webp': {
    width: 1200,
    height: 896,
    srcset: 'images/web/showcase-daily-shield-720.webp 720w, images/web/showcase-daily-shield.webp 1200w',
    sizes: '(min-width: 768px) 46vw, 94vw',
    mobileSrc: 'images/web/showcase-daily-shield-720.webp'
  },
  'images/web/showcase-balancing-cleanser.webp': {
    width: 1200,
    height: 896,
    srcset: 'images/web/showcase-balancing-cleanser-720.webp 720w, images/web/showcase-balancing-cleanser.webp 1200w',
    sizes: '(min-width: 768px) 46vw, 94vw',
    mobileSrc: 'images/web/showcase-balancing-cleanser-720.webp'
  },
  'images/mediqus-square-thumbnails/01-daily-shield-bag-200x200.webp': { width: 200, height: 200 },
  'images/mediqus-square-thumbnails/02-balancing-cleanser-bag-200x200.webp': { width: 200, height: 200 },
  'images/web/daily-shield-vessel.webp': {
    width: 1000,
    height: 1241,
    srcset: 'images/web/daily-shield-vessel-640.webp 640w, images/web/daily-shield-vessel.webp 1000w',
    sizes: '(min-width: 1024px) 420px, 80vw',
    mobileSrc: 'images/web/daily-shield-vessel-640.webp'
  },
  'images/web/balancing-cleanser-vessel.webp': {
    width: 1000,
    height: 1241,
    srcset: 'images/web/balancing-cleanser-vessel-640.webp 640w, images/web/balancing-cleanser-vessel.webp 1000w',
    sizes: '(min-width: 1024px) 420px, 80vw',
    mobileSrc: 'images/web/balancing-cleanser-vessel-640.webp'
  },
  'images/web/daily-shield-texture.webp': {
    width: 1120,
    height: 836,
    srcset: 'images/web/daily-shield-texture-640.webp 640w, images/web/daily-shield-texture.webp 1120w',
    sizes: '(min-width: 1024px) 25vw, 92vw',
    mobileSrc: 'images/web/daily-shield-texture-640.webp'
  },
  'images/web/daily-shield-skin.webp': {
    width: 1120,
    height: 836,
    srcset: 'images/web/daily-shield-skin-640.webp 640w, images/web/daily-shield-skin.webp 1120w',
    sizes: '(min-width: 1024px) 25vw, 92vw',
    mobileSrc: 'images/web/daily-shield-skin-640.webp'
  },
  'images/web/balancing-cleanser-texture.webp': {
    width: 1120,
    height: 836,
    srcset: 'images/web/balancing-cleanser-texture-640.webp 640w, images/web/balancing-cleanser-texture.webp 1120w',
    sizes: '(min-width: 1024px) 25vw, 92vw',
    mobileSrc: 'images/web/balancing-cleanser-texture-640.webp'
  },
  'images/web/balancing-cleanser-skin.webp': {
    width: 1120,
    height: 836,
    srcset: 'images/web/balancing-cleanser-skin-640.webp 640w, images/web/balancing-cleanser-skin.webp 1120w',
    sizes: '(min-width: 1024px) 25vw, 92vw',
    mobileSrc: 'images/web/balancing-cleanser-skin-640.webp'
  }
};

const _prefetchedMedia = new Set();

function prefetchImageUrl(url) {
  if (!url || typeof document === 'undefined') return;
  const meta = MEDIA_META[url];
  const target = (window.innerWidth < 768 && meta && meta.mobileSrc) ? meta.mobileSrc : url;
  if (_prefetchedMedia.has(target)) return;
  _prefetchedMedia.add(target);
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.as = 'image';
  link.href = target;
  document.head.appendChild(link);
}

function prefetchProductMedia(productId) {
  if (productId === 'sunscreen') {
    [MEDIA.sunscreenVessel, MEDIA.sunscreenTexture, MEDIA.sunscreenSkin, MEDIA.cleanserBag].forEach(prefetchImageUrl);
  } else if (productId === 'cleanser') {
    [MEDIA.cleanserVessel, MEDIA.cleanserTexture, MEDIA.cleanserSkin, MEDIA.sunscreenBag].forEach(prefetchImageUrl);
  }
}

function prefetchIdleMedia() {
  [MEDIA.sunscreenShowcase, MEDIA.cleanserShowcase, MEDIA.sunscreenBag, MEDIA.cleanserBag].forEach(prefetchImageUrl);
}

function renderMediaImage(url, alt, fallbackHTML, isHero = false, eager = false) {
  if (url && url.trim()) {
    const cleanUrl = url.trim();
    const meta = MEDIA_META[cleanUrl] || {};
    const dimAttrs = (meta.width && meta.height) ? `width="${meta.width}" height="${meta.height}"` : '';
    const srcSetAttrs = meta.srcset ? `srcset="${esc(meta.srcset)}" sizes="${esc(meta.sizes || '100vw')}"` : '';
    let loadAttrs = 'loading="lazy" decoding="async"';
    if (isHero) loadAttrs = 'loading="eager" fetchpriority="high" decoding="sync"';
    else if (eager) loadAttrs = 'loading="eager" decoding="async"';
    return `<img src="${esc(cleanUrl)}" ${srcSetAttrs} ${dimAttrs} alt="${esc(alt)}" ${loadAttrs} class="w-full h-full object-cover" />`;
  }
  return fallbackHTML;
}

function renderHomeHeroDuoMedia() {
  return renderMediaImage(
    MEDIA.homeHeroDuo,
    'MEDIQUS The Daily Duo — 02 Balancing Cleanser pH 5.5 (150 ml) and 01 Daily Shield SPF 50+ PA++++ (50 ml)',
    '',
    true
  );
}

function renderHomeHeroCardMedia(productId, heightClass = 'h-32 xs:h-36 sm:h-48') {
  if (productId === 'sunscreen') {
    const fallback = renderSunscreenSVG(heightClass, true);
    return MEDIA.sunscreenHeroThumb
      ? renderMediaImage(MEDIA.sunscreenHeroThumb, 'MEDIQUS Daily Shield SPF 50+ PA++++ 50 ml Airless Pump', fallback, true)
      : fallback;
  }
  const fallback = renderCleanserSVG(heightClass, true);
  return MEDIA.cleanserHeroThumb
    ? renderMediaImage(MEDIA.cleanserHeroThumb, 'MEDIQUS Balancing Cleanser pH 5.5 150 ml Pump Bottle', fallback, true)
    : fallback;
}

function renderShowcaseMedia(productId) {
  if (productId === 'sunscreen') {
    const fallback = renderSunscreenSVG('h-52 sm:h-64');
    return MEDIA.sunscreenShowcase
      ? renderMediaImage(MEDIA.sunscreenShowcase, 'MEDIQUS 01 Daily Shield SPF 50+ PA++++ — Step 01 Shield & Protect', fallback, false)
      : fallback;
  }
  const fallback = renderCleanserSVG('h-52 sm:h-64');
  return MEDIA.cleanserShowcase
    ? renderMediaImage(MEDIA.cleanserShowcase, 'MEDIQUS 02 Balancing Cleanser pH 5.5 — Step 02 Wash & Reset', fallback, false)
    : fallback;
}

function renderBagThumbMedia(productId, heightClass = 'h-14') {
  if (productId === 'sunscreen') {
    const fallback = renderSunscreenSVG(heightClass);
    return MEDIA.sunscreenBag
      ? renderMediaImage(MEDIA.sunscreenBag, 'MEDIQUS Daily Shield SPF 50+ PA++++ 50 ml', fallback, false)
      : fallback;
  }
  const fallback = renderCleanserSVG(heightClass);
  return MEDIA.cleanserBag
    ? renderMediaImage(MEDIA.cleanserBag, 'MEDIQUS Balancing Cleanser 150 ml', fallback, false)
    : fallback;
}

function renderSunscreenSVG(heightClass = 'h-72', isHero = false) {
  const svg = `
    <svg viewBox="0 0 220 340" class="${heightClass} w-auto mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MEDIQUS Daily Shield 50 ml Airless Pump Bottle">
      <line x1="34" y1="126" x2="34" y2="314" stroke="#CFC9BC" stroke-width="1"/>
      <line x1="29" y1="126" x2="39" y2="126" stroke="#CFC9BC" stroke-width="1"/>
      <line x1="29" y1="314" x2="39" y2="314" stroke="#CFC9BC" stroke-width="1"/>
      <text x="25" y="220" fill="#5A574F" font-family="Space Mono, monospace" font-size="7" transform="rotate(-90 25 220)" text-anchor="middle">50 ML · AIRLESS</text>

      <rect x="78" y="88" width="64" height="38" fill="#1B1A17"/>
      <rect x="128" y="98" width="14" height="8" fill="#EAE5D9"/>
      <line x1="78" y1="118" x2="142" y2="118" stroke="#5A574F" stroke-width="0.8"/>

      <rect x="68" y="126" width="84" height="188" fill="#EAE5D9" stroke="#1B1A17" stroke-width="1.2"/>
      <rect x="73" y="131" width="6" height="178" fill="#F5F2EB" opacity="0.85"/>

      <rect x="74" y="146" width="72" height="148" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1"/>
      <line x1="74" y1="164" x2="146" y2="164" stroke="#1B1A17" stroke-width="0.8"/>
      <text x="80" y="158" fill="#1B1A17" font-family="Space Mono, monospace" font-size="6.5" font-weight="700" letter-spacing="1.1">MEDIQUS</text>
      <text x="140" y="158" fill="#8C5327" font-family="Space Mono, monospace" font-size="6.5" font-weight="700" text-anchor="end">01</text>

      <text x="80" y="182" fill="#1B1A17" font-family="Archivo, sans-serif" font-size="11.5" font-weight="600" letter-spacing="-0.3">Daily Shield</text>
      <text x="80" y="195" fill="#1B1A17" font-family="Space Mono, monospace" font-size="6.5" font-weight="700">SPF 50+ PA++++</text>
      <text x="80" y="207" fill="#5A574F" font-family="Archivo, sans-serif" font-size="5.8">Lightweight Sunscreen</text>

      <line x1="80" y1="220" x2="140" y2="220" stroke="#CFC9BC" stroke-width="0.8"/>
      <text x="80" y="232" fill="#5A574F" font-family="Space Mono, monospace" font-size="5.2">IN-VIVO TESTED</text>
      <text x="80" y="242" fill="#5A574F" font-family="Space Mono, monospace" font-size="5.2">DERM-TESTED</text>
      <text x="80" y="252" fill="#5A574F" font-family="Space Mono, monospace" font-size="5.2">ZERO WHITE CAST</text>

      <line x1="74" y1="274" x2="146" y2="274" stroke="#1B1A17" stroke-width="0.8"/>
      <text x="80" y="286" fill="#1B1A17" font-family="Space Mono, monospace" font-size="5.8" font-weight="700">50 ML · AIRLESS</text>
    </svg>
  `;
  return renderMediaImage(MEDIA.sunscreenVessel, 'MEDIQUS Daily Shield SPF 50+ PA++++ 50 ml Airless Pump', svg, isHero);
}

function renderCleanserSVG(heightClass = 'h-72', isHero = false) {
  const svg = `
    <svg viewBox="0 0 220 340" class="${heightClass} w-auto mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="MEDIQUS Balancing Cleanser 150 ml Pump Bottle">
      <line x1="22" y1="88" x2="22" y2="314" stroke="#CFC9BC" stroke-width="1"/>
      <line x1="17" y1="88" x2="27" y2="88" stroke="#CFC9BC" stroke-width="1"/>
      <line x1="17" y1="314" x2="27" y2="314" stroke="#CFC9BC" stroke-width="1"/>
      <text x="14" y="201" fill="#5A574F" font-family="Space Mono, monospace" font-size="7" transform="rotate(-90 14 201)" text-anchor="middle">150 ML · PUMP</text>

      <path d="M98 24 H148 V33 H118 V48 H98 V24 Z" fill="#1B1A17"/>
      <rect x="104" y="48" width="12" height="16" fill="#5A574F"/>
      <rect x="86" y="64" width="48" height="20" fill="#1B1A17"/>
      <line x1="86" y1="71" x2="134" y2="71" stroke="#5A574F" stroke-width="0.8"/>
      <line x1="86" y1="77" x2="134" y2="77" stroke="#5A574F" stroke-width="0.8"/>

      <path d="M52 90 L86 84 H134 L168 90 Z" fill="#6F3F1B" stroke="#1B1A17" stroke-width="1.2"/>
      <rect x="52" y="90" width="116" height="224" fill="#8C5327" stroke="#1B1A17" stroke-width="1.2"/>
      <rect x="58" y="95" width="7" height="214" fill="#A86D3F" opacity="0.45"/>

      <rect x="61" y="126" width="98" height="154" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1"/>
      <line x1="61" y1="146" x2="159" y2="146" stroke="#1B1A17" stroke-width="0.8"/>
      <text x="68" y="139" fill="#1B1A17" font-family="Space Mono, monospace" font-size="6.8" font-weight="700" letter-spacing="1.4">MEDIQUS</text>
      <text x="152" y="139" fill="#5A574F" font-family="Space Mono, monospace" font-size="6.5" text-anchor="end">02</text>

      <text x="68" y="167" fill="#1B1A17" font-family="Archivo, sans-serif" font-size="12" font-weight="600" letter-spacing="-0.3">Balancing</text>
      <text x="68" y="181" fill="#1B1A17" font-family="Archivo, sans-serif" font-size="12" font-weight="600" letter-spacing="-0.3">Cleanser</text>
      <text x="68" y="196" fill="#5A574F" font-family="Archivo, sans-serif" font-size="6.2">Gentle Daily Gel Cleanser</text>

      <line x1="68" y1="212" x2="152" y2="212" stroke="#CFC9BC" stroke-width="0.8"/>
      <text x="68" y="224" fill="#5A574F" font-family="Space Mono, monospace" font-size="5.5">pH 5.5 · SULFATE-FREE</text>
      <text x="68" y="235" fill="#5A574F" font-family="Space Mono, monospace" font-size="5.5">DERM-TESTED</text>
      <text x="68" y="246" fill="#5A574F" font-family="Space Mono, monospace" font-size="5.5">CLEAN SEVEN™ STANDARD</text>

      <line x1="61" y1="262" x2="159" y2="262" stroke="#1B1A17" stroke-width="0.8"/>
      <text x="68" y="274" fill="#1B1A17" font-family="Space Mono, monospace" font-size="5.8" font-weight="700">150 ML e 5.07 FL OZ</text>
    </svg>
  `;
  return renderMediaImage(MEDIA.cleanserVessel, 'MEDIQUS Balancing Cleanser 150 ml Pump Bottle', svg, isHero);
}

function renderTextureSwatchSVG(productId, eager = false) {
  if (productId === 'sunscreen') {
    const svg = `
      <svg viewBox="0 0 360 220" class="w-full max-w-sm mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Daily Shield Fluid Serum-Emulsion Texture Swatch">
        <rect x="1" y="1" width="358" height="218" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1"/>
        <line x1="1" y1="32" x2="359" y2="32" stroke="#CFC9BC" stroke-width="1"/>
        <text x="14" y="20" fill="#5A574F" font-family="Space Mono, monospace" font-size="8.5">MACRO TEXTURE · FLUID SERUM-EMULSION</text>
        <text x="346" y="20" fill="#8C5327" font-family="Space Mono, monospace" font-size="8.5" text-anchor="end">ZERO SILICONES</text>

        <path d="M36 138 C82 72, 168 68, 224 102 C264 126, 298 118, 326 90 L314 140 C272 168, 194 166, 134 148 C88 136, 56 154, 36 138 Z" fill="#EAE5D9" stroke="#1B1A17" stroke-width="1.2"/>
        <path d="M68 124 C122 94, 192 98, 266 120" stroke="#8C5327" stroke-width="1.1"/>
        <circle cx="298" cy="76" r="6" fill="#F0C419" stroke="#1B1A17" stroke-width="1"/>

        <line x1="1" y1="186" x2="359" y2="186" stroke="#CFC9BC" stroke-width="1"/>
        <text x="14" y="206" fill="#1B1A17" font-family="Space Mono, monospace" font-size="8.5" font-weight="500">45-SEC DRY-DOWN · BREATHABLE SATIN-MATTE</text>
      </svg>
    `;
    return renderMediaImage(MEDIA.sunscreenTexture, 'Daily Shield fluid texture swatch', svg, false, eager);
  }
  const svg = `
    <svg viewBox="0 0 360 220" class="w-full max-w-sm mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Balancing Cleanser Clear Aqueous Gel Swatch">
      <rect x="1" y="1" width="358" height="218" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1"/>
      <line x1="1" y1="32" x2="359" y2="32" stroke="#CFC9BC" stroke-width="1"/>
      <text x="14" y="20" fill="#5A574F" font-family="Space Mono, monospace" font-size="8.5">MACRO TEXTURE · CLEAR AQUEOUS GEL</text>
      <text x="346" y="20" fill="#2E4034" font-family="Space Mono, monospace" font-size="8.5" text-anchor="end">pH 5.5</text>

      <path d="M44 142 C82 64, 152 56, 204 108 C244 148, 294 128, 324 82" stroke="#1B1A17" stroke-width="1.2" stroke-dasharray="3 3"/>
      <ellipse cx="128" cy="112" rx="54" ry="32" fill="#EAE5D9" stroke="#1B1A17" stroke-width="1.1"/>
      <ellipse cx="204" cy="108" rx="40" ry="22" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1.1"/>
      <circle cx="268" cy="102" r="13" fill="#EAE5D9" stroke="#1B1A17" stroke-width="1.1"/>
      <circle cx="294" cy="86" r="6" fill="#2E4034" stroke="#1B1A17" stroke-width="1"/>

      <line x1="1" y1="186" x2="359" y2="186" stroke="#CFC9BC" stroke-width="1"/>
      <text x="14" y="206" fill="#1B1A17" font-family="Space Mono, monospace" font-size="8.5" font-weight="500">LOW-FRICTION MICRO-LATHER · ZERO TIGHTNESS</text>
    </svg>
  `;
  return renderMediaImage(MEDIA.cleanserTexture, 'Balancing Cleanser aqueous gel texture swatch', svg, false, eager);
}

function renderSkinProofSVG(productId, eager = false) {
  if (productId === 'sunscreen') {
    const svg = `
      <svg viewBox="0 0 360 220" class="w-full max-w-sm mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Fitzpatrick III to V Zero White Cast Dry-Down Proof">
        <rect x="1" y="1" width="358" height="218" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1"/>
        <line x1="1" y1="32" x2="359" y2="32" stroke="#CFC9BC" stroke-width="1"/>
        <text x="14" y="20" fill="#5A574F" font-family="Space Mono, monospace" font-size="8.5">INDIAN SKIN TONE DRY-DOWN · FITZPATRICK III–V</text>

        <rect x="20" y="48" width="98" height="114" fill="#D9B292" stroke="#1B1A17" stroke-width="1"/>
        <rect x="131" y="48" width="98" height="114" fill="#B5835A" stroke="#1B1A17" stroke-width="1"/>
        <rect x="242" y="48" width="98" height="114" fill="#7D5234" stroke="#1B1A17" stroke-width="1"/>

        <rect x="34" y="64" width="70" height="58" fill="none" stroke="#1B1A17" stroke-width="1" stroke-dasharray="3 2"/>
        <rect x="145" y="64" width="70" height="58" fill="none" stroke="#1B1A17" stroke-width="1" stroke-dasharray="3 2"/>
        <rect x="256" y="64" width="70" height="58" fill="none" stroke="#F5F2EB" stroke-width="1" stroke-dasharray="3 2"/>

        <text x="69" y="96" fill="#1B1A17" font-family="Space Mono, monospace" font-size="7.5" text-anchor="middle">0% CAST</text>
        <text x="180" y="96" fill="#1B1A17" font-family="Space Mono, monospace" font-size="7.5" text-anchor="middle">0% CAST</text>
        <text x="291" y="96" fill="#F5F2EB" font-family="Space Mono, monospace" font-size="7.5" text-anchor="middle">0% CAST</text>

        <text x="69" y="150" fill="#1B1A17" font-family="Space Mono, monospace" font-size="7" text-anchor="middle">TYPE III</text>
        <text x="180" y="150" fill="#1B1A17" font-family="Space Mono, monospace" font-size="7" text-anchor="middle">TYPE IV</text>
        <text x="291" y="150" fill="#F5F2EB" font-family="Space Mono, monospace" font-size="7" text-anchor="middle">TYPE V</text>

        <line x1="1" y1="186" x2="359" y2="186" stroke="#CFC9BC" stroke-width="1"/>
        <text x="14" y="206" fill="#1B1A17" font-family="Space Mono, monospace" font-size="8.5" font-weight="500">SHOPIFY PHOTO SLOT · SWAP WITH UNRETOUCHED SKIN SHOT</text>
      </svg>
    `;
    return renderMediaImage(MEDIA.sunscreenSkin, 'Daily Shield zero white cast on Indian skin', svg, false, eager);
  }
  const svg = `
    <svg viewBox="0 0 360 220" class="w-full max-w-sm mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="pH 5.5 Barrier Equilibrium Diagram">
      <rect x="1" y="1" width="358" height="218" fill="#F5F2EB" stroke="#1B1A17" stroke-width="1"/>
      <line x1="1" y1="32" x2="359" y2="32" stroke="#CFC9BC" stroke-width="1"/>
      <text x="14" y="20" fill="#5A574F" font-family="Space Mono, monospace" font-size="8.5">BARRIER COMFORT · pH 5.5 EQUILIBRIUM</text>

      <rect x="24" y="72" width="312" height="22" fill="#EAE5D9" stroke="#1B1A17" stroke-width="1"/>
      <rect x="128" y="72" width="64" height="22" fill="#2E4034" stroke="#1B1A17" stroke-width="1"/>
      <text x="160" y="86" fill="#F5F2EB" font-family="Space Mono, monospace" font-size="8" font-weight="500" text-anchor="middle">pH 5.5</text>

      <text x="24" y="112" fill="#5A574F" font-family="Space Mono, monospace" font-size="7.5">ACIDIC (3.5)</text>
      <text x="160" y="112" fill="#2E4034" font-family="Space Mono, monospace" font-size="7.5" font-weight="500" text-anchor="middle">SKIN MANTLE ZONE</text>
      <text x="336" y="112" fill="#5A574F" font-family="Space Mono, monospace" font-size="7.5" text-anchor="end">HARSH SOAP (9.5)</text>

      <rect x="24" y="132" width="312" height="34" fill="#F5F2EB" stroke="#CFC9BC" stroke-width="1"/>
      <text x="180" y="153" fill="#1B1A17" font-family="Space Mono, monospace" font-size="8" text-anchor="middle">LIFTS SPF 50+ &amp; SEBUM WITHOUT STRIPPING LIPIDS</text>

      <line x1="1" y1="186" x2="359" y2="186" stroke="#CFC9BC" stroke-width="1"/>
      <text x="14" y="206" fill="#1B1A17" font-family="Space Mono, monospace" font-size="8.5" font-weight="500">SHOPIFY PHOTO SLOT · SWAP WITH LATHER / SKIN SHOT</text>
    </svg>
  `;
  return renderMediaImage(MEDIA.cleanserSkin, 'Balancing Cleanser pH 5.5 barrier comfort', svg, false, eager);
}

function renderDossierFrame(product) {
  return `
    <div class="w-full max-w-md mx-auto border border-ink bg-parchment max-h-full overflow-hidden">
      <div class="px-3 py-2 lg:px-4 lg:py-3 border-b border-ink bg-ink text-parchment flex items-center justify-between font-mono text-[10px] lg:text-xs tracking-[0.1em]">
        <span>CLINICAL VERIFICATION DOSSIER</span>
        <span>${product.id === 'sunscreen' ? 'REF · 01' : 'REF · 02'}</span>
      </div>
      <div class="divide-y divide-hairline font-mono text-[10px] lg:text-xs">
        ${product.dossierRows.map(row => `
          <div class="px-3 py-1.5 lg:px-4 lg:py-3 flex items-center justify-between gap-2">
            <span class="text-graphite truncate">${sc(row.label)}</span>
            <span class="font-semibold text-right shrink-0 ${row.tone === 'olive' ? 'text-olive' : 'text-ink'}">${sc(row.value)}</span>
          </div>
        `).join('')}
      </div>
      <div class="px-3 py-1.5 lg:px-4 lg:py-2.5 border-t border-ink bg-linen font-mono text-[10px] lg:text-xs tracking-wider text-graphite flex justify-between">
        <span>STATUS: ${SHOW_PLACEHOLDER_FLAGS ? 'SAMPLE DATA' : 'VERIFIED'}</span>
        <span>MEDIQUS R&amp;D</span>
      </div>
    </div>
  `;
}

/* -----------------------------------------------------------------------
 * 5. PDP 4-FRAME MEDIA BUILDER (1 + 2 + 1 EDITORIAL GRID ON DESKTOP)
 * --------------------------------------------------------------------- */
function getPDPFrames(product) {
  return [
    {
      slot: 'fig-01',
      tag: 'FIG 01 / THE VESSEL',
      thumbLabel: '01 VESSEL',
      caption: sc(product.vesselCaption),
      bgClass: 'bg-parchment',
      content: product.id === 'sunscreen' ? renderSunscreenSVG('h-72 sm:h-80', true) : renderCleanserSVG('h-72 sm:h-80', true)
    },
    {
      slot: 'fig-02',
      tag: 'FIG 02 / TEXTURE ARCHITECTURE',
      thumbLabel: '02 TEXTURE',
      caption: sc(product.textureCaption),
      bgClass: 'bg-linen',
      content: renderTextureSwatchSVG(product.id, true)
    },
    {
      slot: 'fig-03',
      tag: 'FIG 03 / REAL-SKIN & CLIMATE PROOF',
      thumbLabel: '03 SKIN PROOF',
      caption: sc(product.skinCaption),
      bgClass: 'bg-parchment',
      content: renderSkinProofSVG(product.id, true)
    },
    {
      slot: 'fig-04',
      tag: 'FIG 04 / CLINICAL VERIFICATION DOSSIER',
      thumbLabel: '04 LAB PROOF',
      caption: sc('INDEPENDENTLY TESTED · DERMATOLOGIST PATCH-TESTED · CLEAN SEVEN™ COMPLIANT'),
      bgClass: 'bg-linen',
      content: renderDossierFrame(product)
    }
  ];
}

