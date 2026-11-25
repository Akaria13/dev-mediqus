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

/* Photo-Ready Media Config: Paste real Shopify/CDN image URLs once your shoot is ready.
   Leave empty ('') to automatically render the refined apothecary SVG vessels & texture proofs. */
const MEDIA = {
  sunscreenVessel: '',   // 50 ml matte airless pump on warm stone/linen
  sunscreenTexture: '',  // Macro breathable serum-fluid swatch
  sunscreenSkin: '',     // Unretouched Fitzpatrick III–V dry-down shot
  cleanserVessel: '',    // 150 ml amber glass pump bottle on stone/linen
  cleanserTexture: '',   // Clear aqueous gel lather swatch
  cleanserSkin: ''       // Post-rinse calm skin shot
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

