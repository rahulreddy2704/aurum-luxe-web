// All page content. EVERYTHING is illustrative concept content for a fictional brand.
// Keep "illustrative" / concept labels visible wherever products, figures or quotes appear.

export const brand = {
  name: 'Aurum & Co.',
  monogram: 'A',
  tagline: 'Fine jewellery · Hyderabad',
  seoTitle: 'Aurum & Co. | Fine gold, diamond & bridal jewellery in Hyderabad',
  seoDescription: 'Timeless gold, diamond and bridal jewellery with personal styling appointments. A concept jewellery website by Smanv Info Tech.',
  conceptNote: 'Concept website by Smanv Info Tech. Brand, pieces, weights and quotes are illustrative.',
  agency: { name: 'Smanv Info Tech Private Limited', url: 'https://smanvit.com' },
};

export const contact = {
  // Empty until the owner sets PUBLIC_WHATSAPP_NUMBER. Until then, WhatsApp links go to the appointment form.
  whatsapp: import.meta.env.PUBLIC_WHATSAPP_NUMBER || '',
  whatsappLive: Boolean(import.meta.env.PUBLIC_WHATSAPP_NUMBER),
  whatsappText: 'Hello Aurum & Co., I would like to enquire about your jewellery.',
  // TODO: restore telephone and email in the JSON-LD (src/layouts/Base.astro) once real contact details exist.
  phone: '+91 90000 00000',
  email: 'hello@aurumandco.example',
  address: ['Banjara Hills, Hyderabad · full address shared on booking (illustrative)', 'Telangana, India'],
  hours: ['Tuesday – Sunday', '11:00 AM – 8:00 PM', 'Closed Mondays'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Banjara+Hills+Hyderabad',
  instagram: '#',
};

export const nav = [
  { label: 'Collections', href: '#collections' },
  { label: 'Craft', href: '#craft' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Care', href: '#care' },
  { label: 'Visit', href: '#appointment' },
];

export const hero = {
  eyebrow: 'The art of everyday luxury',
  title: ['Jewellery that', 'holds a story.'],
  body: 'Thoughtfully chosen pieces in gold and diamonds, made to celebrate the moments that matter and the beauty of every day in between.',
  primaryCta: { label: 'Explore the collection', href: '#collections' },
  secondaryCta: { label: 'Book a private viewing', href: '#appointment' },
  caption: 'The Signature Edit',
};

export const trust = ['Thoughtful craftsmanship', 'Considered design', 'Personal styling appointments', 'Care beyond purchase'];

export const statement =
  'Whether you are marking a milestone, choosing a gift or treating yourself, we believe the right piece should feel personal, considered and made to last a lifetime.';

export const stats = [
  { value: 25, suffix: '+', label: 'Years of combined craft experience' },
  { value: 400, suffix: '+', label: 'Designs in the showroom' },
  { value: 1, suffix: ':1', label: 'Private styling appointments' },
]; // illustrative

export type Category = 'necklaces' | 'rings' | 'earrings' | 'bridal' | 'bangles';

export interface Piece {
  slug: string;
  name: string;
  category: Category;
  metal: string;      // e.g. '18K yellow gold'
  stones?: string;    // e.g. 'Diamonds, VS clarity'
  approxWeight: string; // e.g. '≈ 8.4 g' (illustrative)
  occasion: string;
  tag?: 'Bestseller' | 'New' | 'Bridal edit' | 'Limited';
  image: string;
  gallery: string[];
  description: string;
}

export const priceNote = 'Price on request. Gold jewellery is priced on the day’s gold rate, weight and making charges.';

export const pieces: Piece[] = [
  { slug: 'solstice-pendant', name: 'The Solstice Pendant', category: 'necklaces', metal: '18K yellow gold', approxWeight: '≈ 6.2 g', occasion: 'Everyday', tag: 'Bestseller', image: 'solstice-pendant.jpg', gallery: ['necklace-layered.jpg'], description: 'A sunburst pendant on a fine cable chain, made to be layered or worn alone.' },
  { slug: 'celeste-ring', name: 'Celeste Diamond Ring', category: 'rings', metal: '18K white gold', stones: 'Round brilliant diamond', approxWeight: '≈ 3.8 g', occasion: 'Engagement', image: 'celeste-ring.jpg', gallery: ['ring-detail.jpg'], description: 'A single brilliant held in a slim four-claw setting that lets the stone do the talking.' },
  { slug: 'petal-drops', name: 'Petal Drop Earrings', category: 'earrings', metal: '22K yellow gold', approxWeight: '≈ 7.5 g', occasion: 'Festive', tag: 'New', image: 'petal-drops.jpg', gallery: [], description: 'Hand-finished petals that catch the light with every movement.' },
  { slug: 'heirloom-bands', name: 'Heirloom Bands', category: 'bridal', metal: '22K yellow gold', approxWeight: '≈ 9.6 g (pair)', occasion: 'Wedding', tag: 'Bridal edit', image: 'heirloom-bands.jpg', gallery: ['bridal-detail.jpg'], description: 'A pair of wedding bands with a heritage-inspired finish, made to be passed down.' },
  { slug: 'aria-stack', name: 'Aria Stacking Rings', category: 'rings', metal: '18K rose & yellow gold', approxWeight: '≈ 5.1 g (set of 3)', occasion: 'Everyday', image: 'aria-stack.jpg', gallery: [], description: 'Three delicate bands to mix, match and wear every day.' },
  { slug: 'luna-necklace', name: 'Luna Diamond Necklace', category: 'necklaces', metal: '18K white gold', stones: 'Graduated diamonds', approxWeight: '≈ 14.6 g', occasion: 'Celebration', tag: 'Limited', image: 'luna-necklace.jpg', gallery: [], description: 'A line of graduated diamonds that sits perfectly at the collarbone.' },
  { slug: 'kaveri-bangles', name: 'Kaveri Bangles', category: 'bangles', metal: '22K yellow gold', approxWeight: '≈ 32 g (pair)', occasion: 'Festive', image: 'kaveri-bangles.jpg', gallery: [], description: 'Softly textured bangles inspired by the flow of a river.' },
  { slug: 'halo-studs', name: 'Halo Studs', category: 'earrings', metal: '18K white gold', stones: 'Diamond halo', approxWeight: '≈ 2.9 g', occasion: 'Gift', tag: 'Bestseller', image: 'halo-studs.jpg', gallery: [], description: 'Small, bright and easy to wear: the gift that never misses.' },
  { slug: 'sitara-bracelet', name: 'Sitara Tennis Bracelet', category: 'bangles', metal: '18K yellow gold', stones: 'Diamonds', approxWeight: '≈ 11.2 g', occasion: 'Celebration', image: 'sitara-bracelet.jpg', gallery: [], description: 'A continuous line of light for the wrist.' },
];

export const categories = [
  { value: 'all', label: 'All pieces' },
  { value: 'necklaces', label: 'Necklaces' },
  { value: 'rings', label: 'Rings' },
  { value: 'earrings', label: 'Earrings' },
  { value: 'bangles', label: 'Bangles & bracelets' },
  { value: 'bridal', label: 'Bridal' },
];

export const craft = [
  { step: '01', title: 'The sketch', body: 'Every design starts on paper, shaped around proportion and how the piece will sit on the body.' },
  { step: '02', title: 'Setting the stones', body: 'Stones are matched by eye and set by hand so each one sits securely and catches the light.' },
  { step: '03', title: 'Hand finishing', body: 'Polishing, texturing and final detailing, done slowly, by hand.' },
  { step: '04', title: 'Quality check', body: 'Each piece is inspected for finish, fit and comfort before it reaches you.' },
];

export const bridal = {
  eyebrow: 'The bridal edit',
  title: ['For the day', 'you will always remember.'],
  body: 'A private consultation for brides and families: heirloom-inspired sets, coordinated looks for every ceremony, and time to decide without pressure.',
  points: ['Private bridal lounge by appointment', 'Looks planned across every ceremony', 'Custom design and remodelling of family pieces'],
  cta: { label: 'Book a bridal consultation', href: '#appointment' },
  image: 'bridal-feature.jpg',
};

export const care = [
  { tab: 'Gold', tips: ['Store pieces separately in soft pouches to avoid scratches.', 'Remove before swimming, workouts or applying perfume.', 'Clean gently with mild soap, warm water and a soft brush.'] },
  { tab: 'Diamonds', tips: ['Diamonds attract grease; a gentle clean restores their sparkle.', 'Check settings every few months for loose claws.', 'Store away from other pieces; diamonds can scratch gold.'] },
  { tab: 'Pearls & polki', tips: ['Put pearls on last, after make-up and perfume.', 'Wipe with a soft, dry cloth after wearing.', 'Keep polki away from moisture and store flat.'] },
];

export const testimonials = [
  { quote: 'They helped me redesign my grandmother’s necklace into something I actually wear every week.', name: 'Illustrative client', role: 'Remodelling commission' },
  { quote: 'The bridal consultation was calm and unhurried. We planned every ceremony in one visit.', name: 'Illustrative client', role: 'Bridal client' },
  { quote: 'I walked in for a gift and they knew exactly what to suggest within my budget.', name: 'Illustrative client', role: 'Gift purchase' },
]; // illustrative, not real reviews

export const faqs = [
  { q: 'What does a BIS hallmark mean?', a: 'In India, the BIS hallmark certifies the purity of gold. Hallmarked gold jewellery carries a 6-digit HUID code, which buyers can check on the BIS CARE app. A live store would confirm here how its pieces are hallmarked.' },
  { q: 'How are your pieces priced?', a: 'Gold jewellery is usually priced on the day’s gold rate, the weight of the piece and making charges, plus the value of any stones. We share a full breakdown before you buy.' },
  { q: 'Can you make a custom design?', a: 'Yes. Share a reference or an idea and we will sketch options, agree the details and timeline with you, and keep you updated as it is made.' },
  { q: 'Do you resize rings?', a: 'Most rings can be resized. Ask our team and we will advise based on the design and stones.' },
  { q: 'What is your exchange policy?', a: 'Exchange and buy-back terms vary by piece. A live store would publish its policy here.' },
];

export const appointment = {
  slots: ['11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'],
  occasions: ['Engagement', 'Wedding / bridal', 'Anniversary', 'Gift', 'For myself', 'Remodelling a family piece'],
  budgets: ['Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – 5 lakh', 'Above ₹5 lakh', 'Prefer not to say'],
};

// UI copy for every component. Components read from here, never hard-code text.
export const copy = {
  notFound: { eyebrow: '404 • Not found', title: 'This page has moved on.', body: 'The page you are looking for is not here. Browse the collection or book a visit instead.', cta: 'Back to the collection' },
  badge: 'Concept project · Aurum & Co.',
  statement: { eyebrow: '001 • Our philosophy', note: 'Figures are illustrative.' },
  collections: {
    eyebrow: '002 • Collections',
    title: 'Pieces made to be lived in.',
    filterLabel: 'Filter by category',
    resultTemplate: 'Showing {n} of {total} pieces',
    empty: 'No pieces in this category yet.',
    reset: 'Show all pieces',
    priceOnRequest: 'Price on request',
    specsNote: 'Weights, purities and stones are illustrative.',
    enquire: 'Enquire on WhatsApp',
    enquireFallback: 'Enquire by appointment',
    open: 'View details',
    wishlistAdd: 'Save to wishlist',
    wishlistRemove: 'Remove from wishlist',
    viewDetails: 'View details',
    seeInStore: 'Book a visit to see it',
    close: 'Close',
    galleryPrev: 'Previous photo',
    galleryNext: 'Next photo',
  },
  wishlist: {
    open: 'Wishlist',
    title: 'Your wishlist',
    empty: 'Nothing saved yet. Tap the heart on any piece to keep it here.',
    remove: 'Remove',
    send: 'Send my wishlist on WhatsApp',
    sendFallback: 'Request an appointment with this list',
    close: 'Close wishlist',
    intro: 'Saved on this device only. Nothing is sent until you tap the button below.',
    messageIntro: 'Hello Aurum & Co., I have saved these pieces:',
  },
  craft: { eyebrow: '003 • The craft', title: 'Four steps, done slowly.', note: 'Illustrative process.' },
  bridal: { eyebrow: '004 • Bridal', ctaLabel: 'Book a bridal consultation' },
  care: { eyebrow: '005 • Caring for your pieces', title: 'Keep them shining for years.', tabsLabel: 'Care guide by material' },
  testimonials: {
    eyebrow: '006 • Kind words',
    label: 'Illustrative client stories',
    prev: 'Previous story',
    next: 'Next story',
    pause: 'Pause',
    play: 'Play',
  },
  faq: { eyebrow: '007 • Questions', title: 'Questions, answered.' },
  appointment: {
    eyebrow: '008 • Visit the showroom',
    title: 'Book a private styling appointment.',
    body: 'Share a few details and our team will confirm a time. Or message us directly on WhatsApp.',
    bodyFallback: 'Share a few details and our team will confirm a time.',
    whatsappPending: 'WhatsApp enquiries open at launch (illustrative).',
    slotLabel: 'Preferred time',
    dateLabel: 'Preferred date',
    occasionLabel: 'Occasion',
    budgetLabel: 'Budget',
    nameLabel: 'Full name',
    phoneLabel: 'Mobile number',
    emailLabel: 'Email (optional)',
    messageLabel: 'Message (optional)',
    consent: 'I agree that Aurum & Co. may contact me about this appointment.',
    submit: 'Request appointment',
    sending: 'Sending…',
    success: 'Thank you. Our team will confirm your appointment shortly.',
    whatsappOpened: 'We have opened WhatsApp with your details. Send the message to complete your request.',
    error: 'Something went wrong. Please try again or message us on WhatsApp.',
    general: 'General enquiry',
    dateError: 'Choose a future date. We are closed on Mondays.',
    dateRequired: 'Choose a visit date.',
    nameError: 'Please enter your full name.',
    phoneError: 'Enter a 10-digit mobile number starting with 6 to 9.',
    emailError: 'Enter a valid email address, or leave it blank.',
    consentError: 'Please confirm before sending.',
    phonePrefix: '+91',
    addressLabel: 'Showroom',
    hoursLabel: 'Hours',
    callLabel: 'Call',
    contactEmailLabel: 'Email',
    mapLabel: 'Open in Google Maps',
  },
  marquee: { label: 'Pause', name: 'Pause trust messages animation' },
  footer: { credit: 'Website by', instagram: 'Instagram', copyright: '© {year} Aurum & Co.' },
};
