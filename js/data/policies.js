/* ---------------- 8 INDIAN COMPLIANCE POLICY PAGES (FREE LAUNCH SHIPPING · PREPAID ONLY) ---------------- */
const POLICY_ORDER = [
  ['privacy', 'Privacy Policy'],
  ['terms', 'Terms & Conditions'],
  ['cookies', 'Cookie Policy'],
  ['disclaimer', 'Disclaimer'],
  ['shipping', 'Shipping & Delivery'],
  ['returns', 'Returns'],
  ['refunds', 'Refunds'],
  ['cancellations', 'Cancellations']
];

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    group: 'Legal',
    tldr: 'We collect only what we need to deliver your order and improve the store. We do not sell your personal data. You can ask us to access, correct or delete it at any time.',
    sections: [
      { h: 'Who we are', p: [`${C.entity} (“MEDIQUS”, “we”, “us”) runs ${C.site}. Under India’s Digital Personal Data Protection Act, 2023 (DPDP Act) we are the Data Fiduciary for personal data collected through this store.`] },
      { h: 'What we collect', ul: ['Contact details: name, mobile number, email.', 'Delivery details: address and pincode.', 'Order details: items, amount, payment method. Card, UPI and NetBanking details go directly to our payment gateway; we never store them.', 'Device and usage data: IP address, browser, pages viewed (see the Cookie Policy).', 'Messages you send us, and reviews you choose to submit.'] },
      { h: 'Why we use it', ul: ['To take, deliver and support your order, including returns and refunds.', 'To process payments and prevent fraud.', 'To meet tax, accounting and other legal duties.', 'With your consent: marketing messages (WhatsApp, SMS, email), analytics and advertising.'] },
      { h: 'Consent and your choices', p: ['Where the law requires consent, we ask for it clearly and separately. You can withdraw consent at any time, as easily as you gave it, by using the unsubscribe link, the cookie settings in the footer, or by writing to us. Withdrawing does not affect processing that already took place lawfully or that the law requires us to continue.'] },
      { h: 'Who we share it with', p: ['We share data only with providers who help us run the store, under contract and on our instructions: our store platform (Shopify), payment gateway, courier and logistics partners, messaging providers, and analytics or advertising providers (the last only with your cookie consent). We may disclose data to authorities when the law requires. We do not sell personal data.'] },
      { h: 'Storage and transfers', p: ['Our providers may store data on servers outside India. We choose providers with appropriate safeguards and comply with any restrictions the Government of India places on transfers to specific countries.'] },
      { h: 'How long we keep it', p: ['Only as long as needed for the purpose it was collected for, and as long as tax and accounting laws require. After that we erase or anonymise it.'] },
      { h: 'Security', p: ['We use reasonable safeguards such as encryption in transit and access controls. No system is perfectly secure. If a breach affects you, we will notify you and the Data Protection Board of India as the law requires.'] },
      { h: 'Your rights', ul: ['Get a summary of the personal data we hold and how we use it.', 'Correct, complete or update it.', 'Ask us to erase it, unless we must keep it by law.', 'Nominate someone to exercise these rights if you die or become incapacitated.', 'Make a complaint to us first, and then to the Data Protection Board of India.'], p: [`To use any of these, email ${C.email}. We aim to reply within 30 days.`] },
      { h: 'Children', p: ['Our store is meant for adults. We do not knowingly collect data from anyone under 18 without verifiable consent from a parent or guardian. If you think a child has given us data, contact us and we will delete it.'] },
      { h: 'Grievance Officer', p: [`${C.gName}, ${C.entity}, ${C.address}. Email: ${C.gEmail}. We acknowledge complaints within 48 hours and aim to resolve them within one month.`] },
      { h: 'Changes to this policy', p: ['We will post updates here and change the date above. For material changes we will also tell you by email or on the site.'] }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    group: 'Legal',
    tldr: 'By using this store you agree to these terms. All orders are prepaid (UPI, cards, NetBanking) with free launch express shipping across India. Your rights under Indian consumer law are never reduced.',
    sections: [
      { h: 'About these terms', p: [`These terms govern your use of ${C.site} (the “Store”), operated by ${C.entity}. Please read them together with our Privacy, Cookie, Shipping, Returns, Refunds and Cancellations policies, which form part of this agreement. If you do not agree, please do not use the Store.`] },
      { h: 'Eligibility and your account', p: ['You must be 18 or older, or use the Store under a parent or guardian’s supervision. Give us accurate details and keep your login private. You are responsible for activity on your account.'] },
      { h: 'Products and information', p: ['MEDIQUS products are cosmetics, not medicines. We take care to describe products accurately, but images, shades and textures are indicative and may differ slightly from the product you receive. If we find an error in a description or price, we may correct it, including after you order (see Pricing).'] },
      { h: 'Orders', p: ['Your order is an offer to buy. We accept it when we confirm dispatch. We may decline or cancel an order for reasons such as stock, a pricing or product error, failed payment verification, an undeliverable address, or suspected resale or fraud. If we cancel after you have paid, we refund you in full.'] },
      { h: 'Pricing and offers', ul: ['Prices are in Indian rupees and include applicable taxes. Launch express shipping is free on all orders across India.', 'The Daily Duo is offered only while both products are in stock. If either is unavailable, the Duo price is not offered and a Duo in your bag is repriced at regular prices.', 'The Daily Duo discount (₹199 off) applies automatically when both products are in your bag. If you return one product, the discount is shared between the two, as explained in the Refunds policy.', 'Offers cannot be combined unless stated.'] },
      { h: 'Refill Credit', ul: ['You earn 5% of the cash amount you pay (after discounts and any credit used), tied to your mobile number.', 'Refill Credit has no cash value, cannot be transferred, expires 180 days after it is earned, and can be applied on a future order when signed in.', 'If an order is cancelled or returned, credit earned on it is reversed and credit used on it is restored to your balance.', 'We may update or end this programme for future orders and may withhold credit if we suspect misuse.'] },
      { h: 'Payment', p: ['We currently accept prepaid orders only via UPI, credit/debit cards, and NetBanking. Cash on delivery is not available at launch. Payments are processed by a PCI-DSS compliant third-party payment gateway; we never see or store your card or UPI credentials.'] },
      { h: 'Shipping, returns, refunds and cancellations', p: ['These are set out in their own policies, linked in the footer of every page.'] },
      { h: 'Using the Store', p: ['Use the Store lawfully and for personal, non-commercial purposes. Do not scrape it, attempt to break its security, disrupt it, or buy to resell without our written permission.'] },
      { h: 'Reviews and content you submit', p: ['You keep ownership of what you submit. You give us a non-exclusive, royalty-free licence to display it on the Store and in our marketing, with your first name only unless you agree otherwise. Do not post anything unlawful, misleading, defamatory or that infringes someone else’s rights. We may remove content that breaks these rules.'] },
      { h: 'Our intellectual property', p: ['The MEDIQUS name, Clean Seven™, logos, text, images and design belong to us or our licensors. You may view them for personal use, but may not copy or reuse them without written permission.'] },
      { h: 'Health and safe use', p: ['Product information is general and is not medical advice. Do a patch test before first use, stop using a product if irritation occurs, and speak to a doctor or dermatologist if you have a skin condition, are pregnant, or are unsure. See the Disclaimer for more.'] },
      { h: 'Our liability', p: ['We are responsible for the products we sell being as described and of satisfactory quality. To the extent the law allows, we are not liable for indirect or consequential loss, and our total liability for any claim relating to an order is limited to the amount you paid for the product concerned. Nothing in these terms limits any right you have under the Consumer Protection Act, 2019 or any liability that cannot lawfully be excluded.'] },
      { h: 'Third-party links', p: ['The Store may link to other sites. We do not control them and are not responsible for their content or practices.'] },
      { h: 'Governing law and disputes', p: [`These terms are governed by the laws of India. Please contact us first so we can try to resolve your concern. Courts at ${C.city} have jurisdiction, without affecting your right to approach a consumer commission that is competent to hear your complaint.`] },
      { h: 'Grievance Officer', p: [`${C.gName}, ${C.entity}, ${C.address}. Email: ${C.gEmail}. We acknowledge complaints within 48 hours and aim to resolve them within one month.`] },
      { h: 'Changes', p: ['We may update these terms. The version on the Store when you place an order applies to that order.'] }
    ]
  },
  cookies: {
    title: 'Cookie Policy',
    group: 'Legal',
    cta: { label: 'COOKIE SETTINGS', fn: 'showCookieBanner()' },
    tldr: 'Essential cookies keep your bag and checkout working and cannot be switched off. Analytics and advertising cookies are used only if you accept them.',
    sections: [
      { h: 'What cookies are', p: ['Cookies are small files stored on your device. We also use similar technologies such as pixels and local storage, and refer to all of them as cookies.'] },
      { h: 'Essential cookies', p: ['These keep the Store working: your bag, checkout, security and fraud prevention, and remembering your cookie choice. They are always on.'] },
      { h: 'Preference cookies', p: ['These remember choices such as your delivery pincode, so you do not have to re-enter them.'] },
      { h: 'Analytics cookies', p: ['With your consent, these tell us in aggregate which pages are visited and where visitors drop off, so we can improve the Store.'] },
      { h: 'Advertising cookies', p: ['With your consent, advertising partners (for example Meta and Google) use pixels to measure our ads and show you relevant ones on other sites.'] },
      { h: 'Managing your choices', ul: ['Use “Cookie settings” here or in the footer to change your choice at any time.', 'Your browser lets you block or delete cookies. Blocking essential cookies may stop your bag or checkout from working.', 'You can opt out of personalised ads through your Google and Meta ad settings.'] },
      { h: 'Questions', p: [`Email ${C.email}. We will update this page if the cookies we use change.`] }
    ]
  },
  disclaimer: {
    title: 'Disclaimer',
    group: 'Legal',
    tldr: 'Our products are cosmetics, not medicines. Do a patch test first, results vary between people, and nothing on this site replaces a doctor’s advice.',
    sections: [
      { h: 'General information only', p: ['Content on this site is for general information. It is not medical advice, diagnosis or treatment, and does not replace advice from a doctor or dermatologist.'] },
      { h: 'Patch test before use', p: ['Skin reacts differently from person to person. Apply a small amount on your inner forearm and wait 24 hours before using a product on your face. Stop using it and consult a doctor if you notice irritation. If you have a skin condition, are pregnant or breastfeeding, or use prescription treatments, ask your doctor first.'] },
      { h: 'Results vary', p: ['Texture, finish and comfort depend on skin type, climate, application amount and routine. Experiences described on the site are individual and not a guarantee for everyone.'] },
      { h: 'Sun protection', p: ['No sunscreen blocks all UV. Apply generously, reapply every 2–3 hours outdoors and after swimming or heavy sweating, and combine with shade and clothing. SPF and PA ratings apply to the tested formula used as directed.'] },
      { h: 'Test claims', p: [`Claims such as SPF, PA, dermatologist-tested and pH are based on tests of the specific formulation. Ask ${C.email} for supporting information.`] },
      { h: 'Images and colours', p: ['Photos and illustrations are indicative. Packaging and colours may vary slightly by batch and screen.'] },
      { h: 'Third-party content', p: ['We are not responsible for the content or accuracy of external sites we link to or for views expressed in user reviews.'] },
      { h: 'Your legal rights', p: ['Nothing here limits your rights under Indian consumer law.'] }
    ]
  },
  shipping: {
    title: 'Shipping & Delivery',
    group: 'Orders & delivery',
    tldr: `Launch express shipping is free on all orders across India. We dispatch within ${C.dispatchHrs} business hours in shatter-safe packaging. Check your pincode on any product page for an estimated date.`,
    sections: [
      { h: 'Dispatch', p: [`Orders confirmed before 2 PM IST are dispatched the same working day where possible, and always within ${C.dispatchHrs} business hours. Working days are Monday to Saturday, excluding public holidays.`] },
      { h: 'Delivery time', ul: ['Local zone: 1–2 working days after dispatch', 'Metro cities: 2–4 working days', 'Rest of India: 3–5 working days', 'Remote areas (for example J&K, North-East, islands): 5–8 working days'], p: ['These are estimates. The pincode checker on each product page gives you a date range, and your order confirmation has the final estimate.'] },
      { h: 'Charges', p: ['As part of our launch offer, express shipping is completely free on all orders across India with no minimum order value.'] },
      { h: 'Tracking', p: ['You will get live tracking details by SMS, WhatsApp or email once your order ships, or track directly anytime via Track Order using your Order ID and mobile number.'] },
      { h: 'Delivery attempts', p: ['The courier will attempt delivery up to three times. If it fails, the parcel returns to us and we will contact you to re-ship or issue a refund.'] },
      { h: 'Address accuracy', p: ['Please check your address and pincode before paying. We cannot change an address after dispatch. Re-delivery after a wrong or incomplete address may be charged.'] },
      { h: 'Shatter-safe packaging & transit damage', p: [`Every vessel—including our 150 ml glass cleanser bottle—ships in protective cushioning. Please do not accept a visibly tampered parcel. If a product arrives damaged or leaked, tell us within ${C.reportHrs} hours with photos or a short unboxing video and we will send a free instant replacement or full refund.`] },
      { h: 'Where we deliver', p: ['We currently deliver within India to all courier-serviceable pincodes.'] },
      { h: 'Delays', p: ['Weather, strikes, festivals or courier disruptions can delay delivery. We will keep you informed.'] }
    ]
  },
  returns: {
    title: 'Returns',
    group: 'Orders & delivery',
    tldr: `Return sealed, unopened products within ${C.returnDays} days of delivery. If something arrives damaged, defective or wrong, tell us within ${C.reportHrs} hours and we will replace or refund it immediately.`,
    sections: [
      { h: 'What you can return', ul: [`Sealed, unopened, unused products in original packaging, within ${C.returnDays} days of delivery.`, `Products that are damaged, defective or not what you ordered, reported within ${C.reportHrs} hours of delivery. These can be opened.`] },
      { h: 'What we cannot accept', ul: ['Opened or used products, unless defective (for hygiene and safety).', 'Promotional gifts.', 'Products returned after the return window, or without original packaging and batch details.'] },
      { h: 'How to return', ul: [`Email ${C.email} with your order number and, for damage or defects, photos or a short video.`, 'We confirm eligibility and arrange a reverse pickup where available. Otherwise we share a return address.', 'We inspect the product at our warehouse.', 'We issue your refund or replacement.'] },
      { h: 'Pickup', p: ['We aim to collect within 2–4 business days of approval.'] },
      { h: 'Exchanges', p: ['You can exchange for the other MEDIQUS product subject to stock. Any price difference is charged or refunded.'] },
      { h: 'Daily Duo returns', p: ['If you return one product from a Daily Duo, the pair discount is shared between the two products. See the Refunds policy.'] }
    ]
  },
  refunds: {
    title: 'Refunds',
    group: 'Orders & delivery',
    tldr: `All approved refunds go back automatically to your original prepaid payment method (UPI, card, or bank account) within ${C.refundDays}.`,
    sections: [
      { h: 'When we refund', ul: ['An approved return or damaged, defective or wrong item.', 'An order cancelled before dispatch.', 'An order we cancel or cannot deliver.', 'A failed or duplicate payment.'] },
      { h: 'How and when', p: [`Because all orders are prepaid, approved refunds are credited straight back to your original payment method (UPI, card, or NetBanking) within ${C.refundDays} of approval. Your bank may take an extra 1–2 working days to reflect the credit.`] },
      { h: 'What is refunded', p: ['The cash amount you paid for the returned item after discounts.'] },
      { h: 'Daily Duo and discounts', p: ['The pair discount is split across both products in proportion to their prices. If you return one, you get back what you paid for that item after its share of the discount. We show the exact amount before you confirm.'] },
      { h: 'Refill Credit', p: ['Refill Credit used on an order is restored to your balance if the order is cancelled or refunded, and credit earned on that order is reversed. Refunds cover the cash amount paid; Refill Credit is not refunded as cash.'] },
      { h: 'Failed or double payments', p: ['If money left your account but the order failed, it is normally reversed automatically within 5–7 business days. If not, write to us with your payment reference.'] }
    ]
  },
  cancellations: {
    title: 'Cancellations',
    group: 'Orders & delivery',
    tldr: 'Cancel for free any time before your order ships for a full refund to your original payment method. After it ships, refuse delivery or return it under our Returns policy.',
    sections: [
      { h: 'Before dispatch', p: [`Email or message us at ${C.email} with your order number before dispatch. We cancel it at no cost and refund you in full to your original payment method.`] },
      { h: 'After dispatch', p: ['Once an order is handed to the courier it cannot be cancelled. You can refuse delivery or return it unopened under the Returns policy.'] },
      { h: 'Cancelling one item', p: ['If you cancel one product from a Daily Duo, the pair discount no longer applies and the remaining item is priced at its regular price.'] },
      { h: 'When we cancel', p: ['We may cancel an order for stock issues, pricing or product errors, failed payment verification, an undeliverable pincode, or suspected fraud or resale. You will be refunded in full.'] }
    ]
  }
};

