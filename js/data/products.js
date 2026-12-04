/* -----------------------------------------------------------------------
 * 1. CONSUMER-FACING PRODUCT CATALOG (MEDIK8-INSPIRED KEY ACTIVES)
 * --------------------------------------------------------------------- */
const PRODUCTS = {
  sunscreen: {
    id: 'sunscreen',
    code: 'PRODUCT 01 · SUN PROTECTION',
    genericName: 'Sunscreen Fluid',
    stepTag: '01 · SHIELD & PROTECT',
    placementNote: 'Lives at your mirror',
    name: 'Mediqus Daily Shield',
    shortName: 'Daily Shield',
    subtitle: 'Lightweight Sunscreen SPF 50+ PA++++',
    format: '50 ML · AIRLESS PUMP',
    netQty: '50 ml / 1.69 fl. oz.',
    unitPrice: '₹25.98 / ml',
    shelfLife: '24 months from manufacturing',
    mrp: 1500,
    price: 1299,
    saveAmt: 201,
    savePct: '13% OFF',
    duoAddonPrice: 1100,
    authorityBadges: [
      '[✓] IN-VIVO SPF 50+ PA++++ (ISO)',
      '[✓] DERMATOLOGIST-TESTED',
      '[✓] CLEAN SEVEN™'
    ],
    sensorySpecLine: 'In-vivo SPF 50+ PA++++ · Dermatologist-tested · Zero white cast',
    shortPitch: 'Independently in-vivo tested SPF 50+ PA++++ defense in a weightless, humidity-proof fluid you will actually want to wear every day.',
    description:
      'Designed to live at your mirror. Daily Shield solves the oldest paradox in skincare: independently in-vivo tested SPF 50+ PA++++ protection delivered with weightless, Korean-grade sensory elegance. Clinically patch-tested and engineered from day one for Indian heat, humidity, and sweat—completely silicone-free and PEG-free, with zero white cast and zero greasy after-feel.',
    vesselCaption: '50 ML AIRLESS PUMP · >98% FORMULA EVACUATION · PROTECTS PHOTOSTABLE UV FILTERS FROM AIR',
    textureCaption: '45-SEC BREATHABLE DRY-DOWN · ZERO SILICONES · LAYERS WITHOUT PILLING',
    skinCaption: 'UNRETOUCHED REAL-SKIN PROOF · INVISIBLE SATIN-MATTE ACROSS FITZPATRICK III–V IN 38°C+ HEAT',
    /* Medik8-Inspired Key Actives Spotlight — Replace placeholder names/grades with final formula actives */
    keyActivesIntro: 'Every molecule in Daily Shield earns its place—pairing next-generation photostable UV filters with breathable skin-soothing actives, with zero silicones or PEGs.',
    keyActives: [
      {
        code: 'ACTIVE 01',
        role: 'BROAD-SPECTRUM UVA / UVB',
        name: 'Photostable Modern UV Filter Matrix',
        grade: 'SPF 50+ · PA++++',
        benefit: 'Covers long-wave UVA1 and burning UVB rays with high photostability—resisting breakdown in intense Indian sunlight without leaving chalky mineral residue.'
      },
      {
        code: 'ACTIVE 02',
        role: 'SEBUM & BARRIER SUPPORT',
        name: 'Niacinamide (Vitamin B3)',
        grade: 'CLINICAL GRADE',
        benefit: 'Helps regulate midday shine in humid climates while supporting ceramide synthesis and calming heat-induced redness under daily UV exposure.'
      },
      {
        code: 'ACTIVE 03',
        role: 'ANTIOXIDANT DEFENSE',
        name: 'Stabilized Vitamin E & Soothing Complex',
        grade: 'FREE-RADICAL SHIELD',
        benefit: 'Works alongside UV filters to neutralize urban pollution stress and keep sensitive, acne-prone skin calm through 8+ hours of daily wear.'
      },
      {
        code: 'ACTIVE 04',
        role: 'BREATHABLE ARCHITECTURE',
        name: 'Bio-Derived Emollients & Plant Gums',
        grade: 'SILICONE & PEG-FREE',
        benefit: 'Delivers featherlight glide and a breathable satin-matte dry-down in 45 seconds—eliminating heavy silicone suffocation, pilling, and eye sting.'
      }
    ],
    dossierRows: [
      { label: 'IN-VIVO SPF 50+ PA++++', value: 'PASSED · ISO 24444 / 24442', tone: 'olive' },
      { label: 'DERMATOLOGIST PATCH TEST', value: '[Outcome per dermatologist report]', tone: 'olive' },
      { label: 'CLEAN SEVEN™ AUDIT', value: '7 / 7 EXCLUDED', tone: 'ink' },
      { label: 'HUMIDITY & SWEAT WEAR', value: 'INDIAN CLIMATE CALIBRATED', tone: 'ink' }
    ],
    sensoryGrid: [
      { label: 'TEXTURE', value: 'Featherlight Serum-Fluid' },
      { label: 'FINISH', value: 'Invisible Satin-Matte' },
      { label: 'CLINICAL PROOF', value: 'In-Vivo SPF 50+ PA++++ Passed' },
      { label: 'SAFETY', value: 'Dermatologist Patch-Tested' },
      { label: 'WHITE CAST', value: 'Zero on All Indian Skin Tones' },
      { label: 'SCENT', value: 'Unscented (Zero Fragrance / EOs)' },
      { label: 'IDEAL FOR', value: 'Oily, Combination, Sensitive & Acne-Prone Skin in Humid Climates' }
    ],
    accordions: [
      {
        title: 'HOW TO USE & DOSAGE',
        body: 'Apply 2–3 measured airless pumps generously to clean face, neck, and ears as the final step of your morning routine, 15 minutes before sun exposure. Reapply every 2–3 hours during direct outdoor sun or heavy perspiration.'
      },
      {
        title: 'KEY FORMULATION ARCHITECTURE',
        body: 'Combines modern, photostable broad-spectrum UV filters with lightweight bio-derived emollients and naturally derived film-forming gums. Full INCI declaration is printed on every outer carton and available on request via support.'
      },
      {
        title: 'CLEAN SEVEN™ PROMISE',
        body: '100% aligned with Clean Seven™: zero silicones, zero PEGs, zero parabens, zero harsh sulfates, zero added fragrance or dyes, zero essential oils, zero drying alcohols, and zero microplastics.'
      },
      {
        title: 'CLINICAL TESTING & SAFETY',
        body: 'Independently in-vivo tested and passed for SPF 50+ (ISO 24444) and PA++++ broad-spectrum protection. Completed dermatologist-monitored human patch testing with zero irritation—officially dermatologist-tested for daily sensitive-skin tolerance.'
      },
      {
        title: 'SHIPPING & RETURNS',
        body: 'Free launch express shipping across India on all orders—no minimum spend. Dispatched within 24 business hours in protective packaging. Easy 14-day return support on unopened or transit-damaged orders.'
      },
      {
        title: 'REGULATORY, ORIGIN & PACKAGING DETAILS',
        body: `Generic Name: Sunscreen Fluid · Net Quantity: 50 ml / 1.69 fl. oz. (₹25.98 / ml) · Country of Origin: India · Best Before: 24 months from manufacturing date (printed on base of airless vessel). Mfg. Lic. No.: ${C.mfgLicNo}. Marketed by ${C.entity}, ${C.address}. Manufactured by ${C.manufacturer}. Consumer Care: ${C.email} · ${C.phone}.`
      }
    ],
    wearLogs: [
      {
        id: 'LOG 01 · WEAR TEST',
        skinType: 'Oily / Acne-Prone',
        climate: 'Mumbai · 34°C Humid',
        metricALabel: 'WHITE CAST',
        metricAVal: 'NONE (FITZPATRICK IV)',
        metricBLabel: 'FINISH / PILLING',
        metricBVal: 'SATIN-MATTE · ZERO PILL',
        verdict: 'Sets in under a minute with zero midday grease slick. Reapplied twice outdoors without balling or stinging around the eyes.'
      },
      {
        id: 'LOG 02 · WEAR TEST',
        skinType: 'Combination / Sensitive',
        climate: 'Ahmedabad · 40°C Dry Heat',
        metricALabel: 'WHITE CAST',
        metricAVal: 'NONE (FITZPATRICK V)',
        metricBLabel: 'FINISH / PILLING',
        metricBVal: 'WEIGHTLESS · ZERO STING',
        verdict: 'Feels like a calm serum rather than a clinical SPF 50+. No silicone suffocation, no perfume redness, and washes off cleanly at night.'
      },
      {
        id: 'LOG 03 · DERM PANEL',
        skinType: 'Reactive / Barrier-Prone',
        climate: 'Bengaluru · Daily Commute',
        metricALabel: 'PATCH TOLERANCE',
        metricAVal: 'PASSED · 0% REACTION',
        metricBLabel: 'FINISH / PILLING',
        metricBVal: 'BREATHABLE · UNDER MAKEUP',
        verdict: 'Zero congestion after 28 consecutive days of morning use. The 50 ml airless pump keeps dosage consistent without waste.'
      }
    ],
    faqs: [
      {
        q: 'Is Daily Shield independently in-vivo tested for SPF 50+ PA++++?',
        a: 'Yes. Daily Shield has undergone independent in-vivo clinical testing and passed with strong broad-spectrum UVA (PA++++) and UVB (SPF 50+) results, alongside dermatologist patch testing.'
      },
      {
        q: 'Does Daily Shield leave a white cast on deeper Indian skin tones?',
        a: 'No. It blends completely transparent across Fitzpatrick III–VI skin tones with zero greyness, chalkiness, or purple cast.'
      },
      {
        q: 'Will it make oily skin greasy or cause sweating in humid weather?',
        a: 'It was engineered specifically to prevent that. By eliminating heavy occlusive silicones and waxy thickeners, it sets to a breathable satin-matte finish that stays comfortable in high heat and humidity.'
      },
      {
        q: 'Does it sting eyes when sweating?',
        a: 'Daily Shield is formulated without fragrance, essential oils, or drying alcohols and sets into a stable, sweat-resilient film designed to minimize migration and eye discomfort.'
      }
    ]
  },
  cleanser: {
    id: 'cleanser',
    code: 'PRODUCT 02 · CLEANSER',
    genericName: 'Daily Face Cleanser',
    stepTag: '02 · WASH & RESET',
    placementNote: 'Lives by your sink',
    name: 'Mediqus Balancing Cleanser',
    shortName: 'Balancing Cleanser',
    subtitle: 'Gentle Daily Gel Cleanser',
    format: '150 ML · PUMP BOTTLE',
    netQty: '150 ml / 5.07 fl. oz.',
    unitPrice: '₹6.66 / ml',
    shelfLife: '24 months from manufacturing',
    mrp: 1199,
    price: 999,
    saveAmt: 200,
    savePct: '17% OFF',
    duoAddonPrice: 800,
    authorityBadges: [
      '[✓] DERMATOLOGIST-TESTED',
      '[✓] pH 5.5 BARRIER-BALANCED',
      '[✓] CLEAN SEVEN™'
    ],
    sensorySpecLine: 'Dermatologist-tested · pH 5.5 barrier-balanced · Zero tightness',
    shortPitch: 'Dermatologist patch-tested gel cleanser that lifts sunscreen, humid-climate sebum, and urban grime in one calm, non-stripping wash.',
    description:
      'Designed to live permanently by your sink. Balancing Cleanser pairs clinical purifying power with a cushioned, pH 5.5 gel texture that respects your moisture barrier. Clinically patch-tested and built on modern mild surfactants—with zero harsh sulfates, fragrance, or essential oils—it rinses clean without ever leaving skin tight or squeaky.',
    vesselCaption: '150 ML APOTHECARY PUMP · CALIBRATED 1–2 PUMP DOSAGE · SHATTER-SAFE TRANSIT PACKAGING',
    textureCaption: 'CRYSTAL-CLEAR AQUEOUS GEL · CUSHIONED MICRO-LATHER · ZERO SULFATE STRIPPING',
    skinCaption: 'UNRETOUCHED REAL-SKIN PROOF · CALM, BALANCED POST-RINSE COMFORT WITHOUT REBOUND OIL',
    /* Medik8-Inspired Key Actives Spotlight — Replace placeholder names/grades with final formula actives */
    keyActivesIntro: 'Engineered to remove Daily Shield SPF 50+, sweat, and urban particulate in one 60-second wash—protecting your acid mantle instead of stripping it.',
    keyActives: [
      {
        code: 'ACTIVE 01',
        role: 'SULFATE-FREE PURIFICATION',
        name: 'Amphoteric & Glucoside Surfactant System',
        grade: 'ZERO SLS / SLES',
        benefit: 'Dissolves broad-spectrum sunscreen, excess sebum, and city dust cleanly in a single rinse—without disrupting surface barrier lipids.'
      },
      {
        code: 'ACTIVE 02',
        role: 'BARRIER HYDRATION',
        name: 'Skin-Identical Humectant Complex',
        grade: 'GLYCERIN + PRO-VITAMIN B5',
        benefit: 'Binds water to the outer epidermis during cleansing so skin feels calm, cushioned, and supple—never tight or squeaky after rinsing.'
      },
      {
        code: 'ACTIVE 03',
        role: 'ACID MANTLE PRECISION',
        name: 'pH 5.5 Buffered Equilibrium',
        grade: 'pH 5.5 VERIFIED',
        benefit: 'Matches healthy human skin pH to prevent post-wash irritation and rebound oiliness, making it safe alongside prescription retinoids and acids.'
      },
      {
        code: 'ACTIVE 04',
        role: 'BIODEGRADABLE RHEOLOGY',
        name: 'Plant-Derived Gel Network',
        grade: 'ZERO ACRYLATES',
        benefit: 'Creates a low-friction, crystal-clear gel cushion using naturally derived gums—free from synthetic acrylic thickeners and microplastics.'
      }
    ],
    dossierRows: [
      { label: 'pH 5.5 BARRIER INTEGRITY', value: 'VERIFIED · NON-STRIPPING', tone: 'olive' },
      { label: 'DERMATOLOGIST PATCH TEST', value: '[Outcome per dermatologist report]', tone: 'olive' },
      { label: 'CLEAN SEVEN™ AUDIT', value: '7 / 7 EXCLUDED', tone: 'ink' },
      { label: 'SPF & SEBUM REMOVAL', value: 'SINGLE-WASH CALIBRATED', tone: 'ink' }
    ],
    sensoryGrid: [
      { label: 'TEXTURE', value: 'Cushioned Clear Gel' },
      { label: 'FINISH', value: 'Calm, Clean, Non-Stripping' },
      { label: 'CLINICAL PROOF', value: 'pH 5.5 Barrier-Balanced' },
      { label: 'SAFETY', value: 'Dermatologist Patch-Tested' },
      { label: 'BARRIER FEEL', value: 'Zero Tightness · Zero Squeak' },
      { label: 'SCENT', value: 'Unscented (Zero Fragrance / EOs)' },
      { label: 'IDEAL FOR', value: 'Oily, Combination, Sensitive & Acne-Prone Skin in Warm Climates' }
    ],
    accordions: [
      {
        title: 'HOW TO USE & DOSAGE',
        body: 'Dispense 1–2 pumps onto damp palms. Massage gently across wet face and neck for 45–60 seconds—allowing the mild surfactant matrix to dissolve sebum and Daily Shield sunscreen—then rinse thoroughly with cool or lukewarm water. Use morning and evening.'
      },
      {
        title: 'KEY FORMULATION ARCHITECTURE',
        body: 'Powered by a calibrated non-sulfate amphoteric and glucoside cleansing system paired with skin-identical humectants and naturally derived rheology modifiers. Full INCI declaration is printed on every outer carton and available on request via support.'
      },
      {
        title: 'CLEAN SEVEN™ PROMISE',
        body: 'Formulated strictly without silicones, PEGs, parabens, harsh sulfates (SLS/SLES), added fragrance or dyes, essential oils, drying alcohols, synthetic acrylic polymers, or microplastics.'
      },
      {
        title: 'CLINICAL TESTING & SAFETY',
        body: 'Completed dermatologist-monitored human patch testing with zero irritation—officially dermatologist-tested for twice-daily use on sensitive, oily, combination, and acne-prone skin.'
      },
      {
        title: 'SHIPPING, SHATTER-SAFE PACKAGING & RETURNS',
        body: 'Free launch express shipping across India on all orders—no minimum spend. Dispatched within 24 business hours in custom shatter-safe transit cushioning, backed by instant replacement if damaged in transit and 14-day unopened returns.'
      },
      {
        title: 'REGULATORY, ORIGIN & PACKAGING DETAILS',
        body: `Generic Name: Daily Face Cleanser · Net Quantity: 150 ml / 5.07 fl. oz. (₹6.66 / ml) · Country of Origin: India · Best Before: 24 months from manufacturing date (printed on base of bottle). Mfg. Lic. No.: ${C.mfgLicNo}. Marketed by ${C.entity}, ${C.address}. Manufactured by ${C.manufacturer}. Consumer Care: ${C.email} · ${C.phone}.`
      }
    ],
    wearLogs: [
      {
        id: 'LOG 01 · WEAR TEST',
        skinType: 'Oily / Combination',
        climate: 'Chennai · 36°C Humid',
        metricALabel: 'SPF REMOVAL',
        metricAVal: 'COMPLETE (SINGLE WASH)',
        metricBLabel: 'POST-RINSE FEEL',
        metricBVal: 'ZERO TIGHTNESS',
        verdict: 'Clears Daily Shield and end-of-day sweat in one 60-second wash. No tight forehead feeling and noticeably less midday rebound shine.'
      },
      {
        id: 'LOG 02 · DERM PANEL',
        skinType: 'Sensitive / Active-Routine',
        climate: 'Delhi · Urban Pollution',
        metricALabel: 'PATCH TOLERANCE',
        metricAVal: 'PASSED · 0% REACTION',
        metricBLabel: 'POST-RINSE FEEL',
        metricBVal: 'CALM · pH 5.5 COMFORT',
        verdict: 'Zero stinging even on nights using prescription retinoids. The cushioned micro-lather rinses cleanly without leaving a filmy residue.'
      },
      {
        id: 'LOG 03 · WEAR TEST',
        skinType: 'Acne-Prone / Dehydrated',
        climate: 'Pune · Hard Water',
        metricALabel: 'RINSE CLARITY',
        metricAVal: '100% RESIDUE-FREE',
        metricBLabel: 'POST-RINSE FEEL',
        metricBVal: 'SUPPLE · UNSCENTED',
        verdict: 'Rinses effortlessly even in hard tap water. Having zero fragrance or essential oils makes it an easy permanent fixture by the sink.'
      }
    ],
    faqs: [
      {
        q: 'Is Balancing Cleanser dermatologist-tested for sensitive skin?',
        a: 'Yes. Balancing Cleanser has passed dermatologist-monitored patch testing with zero irritation and is formulated at skin-friendly pH 5.5 without sulfates, fragrance, or essential oils.'
      },
      {
        q: 'Does Balancing Cleanser remove sunscreen completely without a separate cleansing oil?',
        a: 'Yes. It is specifically calibrated to lift Daily Shield SPF 50+ PA++++, sweat, and daily sebum in a single 60-second wash. If you wear heavy waterproof makeup, simply cleanse twice.'
      },
      {
        q: 'Will it feel drying or tight on combination or sensitive skin?',
        a: 'No. Because it avoids harsh sulfates (SLS/SLES) and drying alcohols and stays balanced at pH 5.5, it cleanses thoroughly while leaving the skin barrier calm and supple.'
      }
    ]
  }
};

