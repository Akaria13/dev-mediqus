/* -----------------------------------------------------------------------
 * 0. LAUNCH, MEDIA & LEGAL CONFIG (EDIT BEFORE PUBLISHING)
 * --------------------------------------------------------------------- */
const SHOW_PLACEHOLDER_FLAGS = true;

/* Preview-only sample data (demo OTP, sample order, sample credit). Set to false before launch. */
const DEMO_MODE = true;

/* Operational Guardrails: Max units per SKU & simulated sync latency (replace with Shopify fetch promises) */
const MAX_QTY_PER_SKU = 5;
const SYNC_DELAY_MS = 240;
const DUO_DISCOUNT = 199;
const TWIN_SAVE = 150;

/* Photo-Ready Media Config: Responsive WebP assets + 200x200 / 800x800 square WebP thumbnails.
   Leave empty ('') to automatically render the refined apothecary SVG vessels & texture proofs. */
const MEDIA = {
  homeHeroDuo: 'images/web/daily-duo-hero.webp',
  sunscreenHeroThumb: 'images/mediqus-square-thumbnails/01-daily-shield-fig01-800x800.webp',
  cleanserHeroThumb: 'images/mediqus-square-thumbnails/02-balancing-cleanser-fig01-800x800.webp',
  sunscreenShowcase: 'images/web/showcase-daily-shield.webp',
  cleanserShowcase: 'images/web/showcase-balancing-cleanser.webp',
  sunscreenBag: 'images/mediqus-square-thumbnails/01-daily-shield-bag-200x200.webp',
  cleanserBag: 'images/mediqus-square-thumbnails/02-balancing-cleanser-bag-200x200.webp',
  sunscreenVessel: 'images/web/daily-shield-vessel.webp',
  sunscreenTexture: 'images/web/daily-shield-texture.webp',
  sunscreenSkin: 'images/web/daily-shield-skin.webp',
  cleanserVessel: 'images/web/balancing-cleanser-vessel.webp',
  cleanserTexture: 'images/web/balancing-cleanser-texture.webp',
  cleanserSkin: 'images/web/balancing-cleanser-skin.webp'
};

const C = {
  entity: '[Registered company name]',
  address: '[Registered office address]',
  manufacturer: '[Licensed manufacturer name & address]',
  mfgLicNo: '[State FDA Mfg. Lic. No.]',
  email: '[support@yourdomain.com]',
  phone: '[Support phone]',
  hours: '[Mon–Sat, 10 AM–6 PM IST]',
  site: '[yourdomain.com]',
  city: '[City]',
  updated: 'Draft · November 2026',
  gName: '[Grievance Officer name]',
  gEmail: '[grievance@yourdomain.com]',
  returnDays: 14,
  reportHrs: 48,
  dispatchHrs: 24,
  refundDays: '5–7 business days'
};

