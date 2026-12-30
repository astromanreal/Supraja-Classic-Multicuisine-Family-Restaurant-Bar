import type { GalleryItem, MenuCategoryId, MenuItem, ReviewItem, SiteDetails } from '../types';

export const COORDINATES = {
  lat: 15.3720958,
  lng: 73.8920488,
} as const;

export const SATELLITE_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=15.3720958,73.8920488&t=k&z=20&ie=UTF8&iwloc=&output=embed';

export const GOOGLE_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=15.3720958,73.8920488';

export const GOOGLE_REVIEW_URL =
  'https://www.google.com/maps/search/?api=1&query=Supraja+Classic+Multicuisine+Family+Restaurant+and+Bar+15.3720958,73.8920488';

export const MEDIA_ASSETS = {
  heroDining: '/src/assets/images/hero_supraja_dining_1798644183190.jpg',
  goanSeafood: '/src/assets/images/featured_goan_seafood_1798644183910.jpg',
  tandoorBiryani: '/src/assets/images/featured_tandoor_biryani_1798644183137.jpg',
  loungeCocktail: '/src/assets/images/featured_lounge_cocktail_1798644183265.jpg',
  exteriorFacade: '/src/assets/images/gallery_bar_exterior_1798644185489.jpg',
  ownerPortrait: '/src/assets/images/owner_welcome_portrait_1798644185572.jpg',
} as const;

export const DEFAULT_SITE_DETAILS: SiteDetails = {
  venueName: 'Supraja Classic Multicuisine Family Restaurant and Bar',
  shortName: 'Supraja Classic',
  tagline: 'Warm family dining & classic lounge hospitality in Goa',
  subTagline:
    'Coastal Goan classics, charcoal tandoor, fragrant biryanis, and crafted bar pours served in a calm, welcoming setting.',
  phoneDisplay: '+91 00000 00000',
  phoneHref: '+910000000000',
  whatsappNumber: '910000000000',
  whatsappMessage:
    'Hello Supraja Classic, I would like to inquire about a table reservation.',
  email: 'reservations@suprajaclassic.example',
  addressLine1: '[Street Name / Landmark Placeholder]',
  addressLine2: 'Goa, India · PIN 403XXX',
  hoursPrimary: '11:30 AM – 11:30 PM',
  hoursBar: '12:00 PM – 11:00 PM',
  hoursNote: 'Open daily · Update holiday hours as needed',
  ratingScore: '4.5',
  ratingCount: '240+ sample reviews',
  ratingLabel: 'Sample guest rating',
  ownerName: '[Owner Full Name]',
  ownerRole: 'Founder & Host · Editable Profile',
  ownerGreeting:
    '“Whether you are gathering with three generations for Sunday lunch or pausing for an evening drink after work, our doors are open with the warmth of a Goan home.”',
  ownerStory:
    'Replace this placeholder with the founding story of Supraja Classic—how your family brought together regional Goan recipes, comforting North Indian tandoor dishes, Indo-Chinese favourites, and an unhurried lounge bar under one roof.',
  ownerPhilosophy:
    'Fresh local produce, measured spices, generous portions for the table, and attentive service that gives families and friends room to linger.',
  responsibleServiceTitle: 'Responsible Service Notice',
  responsibleServiceNotice:
    'Placeholder notice: Alcohol is served strictly to guests of legal drinking age as prescribed by Goa Excise regulations. Valid government photo ID may be requested. Please drink responsibly and arrange a safe ride home.',
  parkingNote: '[Parking & accessibility details placeholder — e.g., On-site parking available]',
  coordinatesLabel: '15.3720958° N, 73.8920488° E',
  lat: COORDINATES.lat,
  lng: COORDINATES.lng,
  mapEmbedUrl: SATELLITE_MAP_EMBED_URL,
  directionsUrl: GOOGLE_DIRECTIONS_URL,
  reviewUrl: GOOGLE_REVIEW_URL,
};

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All Dishes' },
  { id: 'starters', label: 'Starters' },
  { id: 'mains', label: 'Multicuisine Mains' },
  { id: 'tandoor', label: 'Tandoor & Breads' },
  { id: 'rice', label: 'Rice & Biryanis' },
  { id: 'seafood', label: 'Seafood' },
  { id: 'lounge-bites', label: 'Lounge Bites' },
  { id: 'beverages', label: 'Beverages' },
];

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Crispy Corn Salt & Pepper',
    category: 'starters',
    description: 'Golden sweet corn kernels tossed with cracked pepper, garlic, spring onions, and roasted chilli flakes.',
    price: 260,
    dietary: 'veg',
    spiceNote: 'Medium',
  },
  {
    id: 'st-2',
    name: 'Paneer Chilli Dry',
    category: 'starters',
    description: 'Fresh cottage cheese cubes seared with bell peppers, soy glaze, ginger juliennes, and green chillies.',
    price: 310,
    dietary: 'veg',
    spiceNote: 'Medium',
  },
  {
    id: 'st-3',
    name: 'Chicken Cafreal Bites',
    category: 'starters',
    description: 'Tender boneless chicken marinated in vibrant Goan coriander, mint, and green spice masala.',
    price: 360,
    dietary: 'non-veg',
    spiceNote: 'Spiced',
    featured: true,
  },
  {
    id: 'st-4',
    name: 'Drums of Heaven',
    category: 'starters',
    description: 'Crisp chicken lollipops glazed in house sweet-garlic chilli sauce with sesame finish.',
    price: 350,
    dietary: 'non-veg',
    spiceNote: 'Medium',
  },

  // Multicuisine Mains
  {
    id: 'mn-1',
    name: 'Paneer Lababdar',
    category: 'mains',
    description: 'Slow-simmered tomato and cashew gravy finished with crushed kasuri methi, cream, and grated paneer.',
    price: 340,
    dietary: 'veg',
    spiceNote: 'Mild',
  },
  {
    id: 'mn-2',
    name: 'Dal Tadka Classic',
    category: 'mains',
    description: 'Yellow lentils tempered with golden ghee, cumin, roasted garlic, hing, and whole red chillies.',
    price: 250,
    dietary: 'veg',
    spiceNote: 'Mild',
  },
  {
    id: 'mn-3',
    name: 'Butter Chicken Heritage',
    category: 'mains',
    description: 'Charcoal-grilled chicken tikka simmered in velvety smoked tomato butter sauce.',
    price: 420,
    dietary: 'non-veg',
    spiceNote: 'Mild',
  },
  {
    id: 'mn-4',
    name: 'Goan Chicken Xacuti',
    category: 'mains',
    description: 'Traditional roasted coconut, poppy seed, and whole aromatic spice curry served with warmth.',
    price: 410,
    dietary: 'non-veg',
    spiceNote: 'Spiced',
  },
  {
    id: 'mn-5',
    name: 'Veg Hakka Noodles',
    category: 'mains',
    description: 'Wok-tossed noodles with crisp shredded cabbage, carrots, peppers, and light soy-garlic seasoning.',
    price: 280,
    dietary: 'veg',
    spiceNote: 'Mild',
  },

  // Tandoor & Breads
  {
    id: 'tn-1',
    name: 'Tandoori Chicken (Half / Full)',
    category: 'tandoor',
    description: 'Overnight hung-curd and Kashmiri chilli marinated chicken roasted in our clay tandoor with mint chutney.',
    price: 390,
    dietary: 'non-veg',
    spiceNote: 'Medium',
    featured: true,
    servingNote: 'Half portion sample price',
  },
  {
    id: 'tn-2',
    name: 'Paneer Malai Tikka',
    category: 'tandoor',
    description: 'Soft cottage cheese skewers dressed in cardamom cream, roasted cashews, and mild white pepper.',
    price: 340,
    dietary: 'veg',
    spiceNote: 'Mild',
  },
  {
    id: 'tn-3',
    name: 'Murgh Seekh Kebab',
    category: 'tandoor',
    description: 'Hand-minced spiced chicken skewers finished over glowing charcoal with pickled shallots.',
    price: 380,
    dietary: 'non-veg',
    spiceNote: 'Medium',
  },
  {
    id: 'tn-4',
    name: 'Butter Garlic Naan',
    category: 'tandoor',
    description: 'Blistered clay-oven flatbread brushed generously with clarified butter, chopped garlic, and coriander.',
    price: 95,
    dietary: 'veg',
  },
  {
    id: 'tn-5',
    name: 'Tandoori Roti / Laccha Paratha',
    category: 'tandoor',
    description: 'Crisp whole-wheat tandoor bread available plain, buttered, or flaky layered style.',
    price: 55,
    dietary: 'veg',
  },

  // Rice & Biryanis
  {
    id: 'rc-1',
    name: 'Hyderabadi Chicken Dum Biryani',
    category: 'rice',
    description: 'Aged basmati layered with spiced chicken, saffron milk, caramelised onions, mint, and raita.',
    price: 390,
    dietary: 'non-veg',
    spiceNote: 'Medium',
    featured: true,
  },
  {
    id: 'rc-2',
    name: 'Subz Dum Biryani',
    category: 'rice',
    description: 'Fragrant saffron basmati steamed with seasonal vegetables, paneer, and whole warming spices.',
    price: 320,
    dietary: 'veg',
    spiceNote: 'Mild',
  },
  {
    id: 'rc-3',
    name: 'Goan Prawn Pulao',
    category: 'rice',
    description: 'Coastal-spiced aromatic rice tossed with tender prawns, fresh coconut notes, and curry leaves.',
    price: 460,
    dietary: 'seafood',
    spiceNote: 'Medium',
  },
  {
    id: 'rc-4',
    name: 'Jeera Basmati Rice',
    category: 'rice',
    description: 'Fluffy steamed basmati tempered with toasted cumin seeds and a touch of desi ghee.',
    price: 190,
    dietary: 'veg',
  },

  // Seafood
  {
    id: 'sf-1',
    name: 'Goan King Prawn Curry',
    category: 'seafood',
    description: 'Fresh local prawns simmered in tangy red coconut masala with kokum and steamed rice.',
    price: 540,
    dietary: 'seafood',
    spiceNote: 'Medium',
    featured: true,
  },
  {
    id: 'sf-2',
    name: 'Butter Garlic Prawns',
    category: 'seafood',
    description: 'Juicy prawns pan-tossed in herb butter, roasted garlic slivers, cracked pepper, and charred lime.',
    price: 520,
    dietary: 'seafood',
    spiceNote: 'Mild',
  },
  {
    id: 'sf-3',
    name: 'Kingfish Rava Fry',
    category: 'seafood',
    description: 'Crisp semolina-crusted Goan kingfish steak marinated in coastal recheado spices.',
    price: 490,
    dietary: 'seafood',
    spiceNote: 'Medium',
    servingNote: 'Seasonal catch',
  },
  {
    id: 'sf-4',
    name: 'Calamari Golden Fry',
    category: 'seafood',
    description: 'Lightly spiced squid rings flash-fried crisp and paired with house tartar dip.',
    price: 440,
    dietary: 'seafood',
    spiceNote: 'Mild',
  },

  // Lounge Bites
  {
    id: 'lb-1',
    name: 'Classic Masala Peanut Platter',
    category: 'lounge-bites',
    description: 'Roasted peanuts tossed with finely diced onion, tomato, coriander, chaat masala, and fresh lime.',
    price: 160,
    dietary: 'veg',
  },
  {
    id: 'lb-2',
    name: 'Peri-Peri Loaded Fries',
    category: 'lounge-bites',
    description: 'Crisp skin-on fries dusted with house peri-peri blend and served with garlic aioli.',
    price: 220,
    dietary: 'veg',
    spiceNote: 'Medium',
  },
  {
    id: 'lb-3',
    name: 'Pepper Garlic Squid Bites',
    category: 'lounge-bites',
    description: 'Bite-sized lounge favourite finished with wok-charred garlic, curry leaves, and cracked black pepper.',
    price: 380,
    dietary: 'seafood',
    spiceNote: 'Spiced',
  },
  {
    id: 'lb-4',
    name: 'Tandoori Sharing Platter',
    category: 'lounge-bites',
    description: 'Assorted skewers ideal for groups—tikka, seekh kebab, spiced potatoes, and mint dip.',
    price: 690,
    dietary: 'non-veg',
    servingNote: 'Serves 3–4',
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'Spiced Kokum Cooler',
    category: 'beverages',
    description: 'Refreshing coastal blend of chilled Goan kokum, roasted cumin, lime, and soda.',
    price: 170,
    dietary: 'beverage',
    servingNote: 'Mocktail',
    featured: true,
  },
  {
    id: 'bv-2',
    name: 'Passionfruit Ginger Fizz',
    category: 'beverages',
    description: 'Bright passionfruit nectar layered with pressed ginger, fresh mint, and sparkling tonic.',
    price: 210,
    dietary: 'beverage',
    servingNote: 'Mocktail',
  },
  {
    id: 'bv-3',
    name: 'House Signature Cocktail',
    category: 'beverages',
    description: 'Editable bar signature placeholder—craft spirit paired with botanical citrus and spiced syrup.',
    price: 420,
    dietary: 'beverage',
    servingNote: '21+ Lounge Bar',
  },
  {
    id: 'bv-4',
    name: 'Chilled Lager / Classic Pint',
    category: 'beverages',
    description: 'Selection of crisp domestic and imported bottled beers served ice cold at the lounge.',
    price: 240,
    dietary: 'beverage',
    servingNote: '21+ Lounge Bar',
  },
  {
    id: 'bv-5',
    name: 'Fresh Lime Soda & Masala Chaas',
    category: 'beverages',
    description: 'Traditional sweet, salted, or spiced buttermilk coolers made fresh to order.',
    price: 110,
    dietary: 'beverage',
    servingNote: 'Zero Proof',
  },
];

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rv-1',
    guestName: 'Sample Guest — Anita & Family',
    visitContext: 'Sunday family dinner',
    rating: 5,
    dateLabel: 'Sample review',
    quote:
      'Replace with a verified guest quote. Comfortable seating for elders and children, attentive staff, and the Goan prawn curry paired beautifully with hot garlic naan.',
  },
  {
    id: 'rv-2',
    guestName: 'Sample Guest — Rohan K.',
    visitContext: 'Evening lounge visit',
    rating: 5,
    dateLabel: 'Sample review',
    quote:
      'Replace with a verified guest quote. Calm lighting, well-paced bar service, and crisp tandoori starters that make it easy to stay for a full evening conversation.',
  },
  {
    id: 'rv-3',
    guestName: 'Sample Guest — Meera S.',
    visitContext: 'Celebration lunch',
    rating: 4,
    dateLabel: 'Sample review',
    quote:
      'Replace with a verified guest quote. Generous portions of dum biryani and classic butter chicken for our group table. Easy directions and friendly hosting throughout.',
  },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Photos' },
  { id: 'dining', label: 'Dining' },
  { id: 'bar', label: 'Bar' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'events', label: 'Family Events' },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gl-1',
    title: 'Main Dining Room at Twilight',
    category: 'dining',
    caption: 'Deep burgundy booth seating, warm brass pendant lights, and generous tables designed for unhurried family meals.',
    image: MEDIA_ASSETS.heroDining,
    objectPosition: 'center center',
  },
  {
    id: 'gl-2',
    title: 'Craft Cocktails & Zero-Proof Pours',
    category: 'bar',
    caption: 'Spiced Goan kokum infusions, ginger passionfruit mocktails, and classic lounge pours served from our timber bar.',
    image: MEDIA_ASSETS.loungeCocktail,
    objectPosition: 'center center',
  },
  {
    id: 'gl-3',
    title: 'Coastal Seafood Spread',
    category: 'dining',
    caption: 'Rich Goan king prawn curry and sizzling butter garlic prawns plated fresh from the kitchen.',
    image: MEDIA_ASSETS.goanSeafood,
    objectPosition: 'center center',
  },
  {
    id: 'gl-4',
    title: 'Arched Facade & Evening Glow',
    category: 'exterior',
    caption: 'Warm sandstone arches and tropical greenery welcome guests arriving for lunch or evening dining in Goa.',
    image: MEDIA_ASSETS.exteriorFacade,
    // Cropped cleanly toward the illuminated right arches & bougainvillea so no third-party signage appears
    imageClass: 'scale-[1.75] origin-[88%_58%]',
    objectPosition: '88% 58%',
  },
  {
    id: 'gl-5',
    title: 'Tandoor Platter & Dum Biryani',
    category: 'events',
    caption: 'Sharing handis and smoky clay-oven platters ideal for birthday dinners, reunions, and weekend family feasts.',
    image: MEDIA_ASSETS.tandoorBiryani,
    objectPosition: 'center center',
  },
  {
    id: 'gl-6',
    title: 'Host & Hospitality',
    category: 'events',
    caption: 'Personalised family hosting placeholder—update with your actual team or celebration photography anytime.',
    image: MEDIA_ASSETS.ownerPortrait,
    objectPosition: 'center 18%',
  },
  {
    id: 'gl-7',
    title: 'Private Family Celebrations',
    category: 'events',
    caption: 'Placeholder slot for anniversary setups, birthday tables, and custom group menus (8 to 40+ guests).',
    isTypographicCard: true,
    accentLabel: 'Group Dining Slot',
    detailLine: 'Custom multi-course menus · Dedicated booth zone · Advance booking via WhatsApp',
  },
  {
    id: 'gl-8',
    title: 'Evening Bar Counter',
    category: 'bar',
    caption: 'Placeholder slot for close-up bar counter and live music night photography.',
    isTypographicCard: true,
    accentLabel: 'Lounge Photo Slot',
    detailLine: 'Classic spirits · Coastal mocktails · Responsible 21+ service',
  },
];

export const FEATURED_SHOWCASE = [
  {
    id: 'fs-1',
    title: 'Coastal Seafood',
    subtitle: 'Goan prawn curry & butter garlic specials',
    priceRange: '₹440 – ₹540*',
    image: MEDIA_ASSETS.goanSeafood,
    categoryTarget: 'seafood' as MenuCategoryId,
  },
  {
    id: 'fs-2',
    title: 'Tandoor & Dum Biryani',
    subtitle: 'Copper-handi saffron rice & clay-oven grills',
    priceRange: '₹320 – ₹460*',
    image: MEDIA_ASSETS.tandoorBiryani,
    categoryTarget: 'tandoor' as MenuCategoryId,
  },
  {
    id: 'fs-3',
    title: 'Bar & Crafted Coolers',
    subtitle: 'Spiced kokum mixes, mocktails & classic pours',
    priceRange: '₹110 – ₹420*',
    image: MEDIA_ASSETS.loungeCocktail,
    categoryTarget: 'beverages' as MenuCategoryId,
  },
];
