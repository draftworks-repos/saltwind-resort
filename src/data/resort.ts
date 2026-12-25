export type AssetKey =
  | 'hero_main'
  | 'welcome_1'
  | 'welcome_2'
  | 'welcome_3'
  | 'stay_1'
  | 'stay_2'
  | 'stay_3'
  | 'stay_4'
  | 'stay_5'
  | 'stay_6'
  | 'amenity_pool'
  | 'amenity_spa'
  | 'amenity_gym'
  | 'amenity_bar'
  | 'amenity_kids'
  | 'amenity_yoga'
  | 'amenity_beach'
  | 'amenity_events'
  | 'rest_interior'
  | 'rest_terrace'
  | 'dish_1'
  | 'dish_2'
  | 'dish_3'
  | 'dish_4'
  | 'dish_5'
  | 'dish_6'
  | 'exp_1'
  | 'exp_2'
  | 'exp_3'
  | 'exp_4'
  | 'gallery_1'
  | 'gallery_2'
  | 'gallery_3'
  | 'gallery_4'
  | 'gallery_5'
  | 'gallery_6'
  | 'reserve_bg'
  | 'about_wide';

export type ArtPlateId =
  | 'gym'
  | 'kids'
  | 'yoga'
  | 'exp_hike'
  | 'exp_tide'
  | 'exp_bonfire'
  | 'reserve_bg'
  | 'about_wide'
  | 'gallery_courtyard';

export interface AssetEntry {
  url: string | null;
  alt: string;
  artPlate?: ArtPlateId;
  caption?: string;
}

export const ASSETS: Record<AssetKey, AssetEntry> = {
  hero_main: {
    url: 'https://images.pexels.com/photos/12437962/pexels-photo-12437962.jpeg?auto=compress&cs=tinysrgb&w=2400',
    alt: 'Sunlit coastal resort view framed by sea breeze and tropical greenery at Saltwind',
    caption: 'Saltwind Headland · Golden Hour',
  },
  welcome_1: {
    url: 'https://images.pexels.com/photos/6507835/pexels-photo-6507835.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Morning light spilling across coastal veranda cushions and woven textures',
    caption: 'Slow mornings on the veranda',
  },
  welcome_2: {
    url: 'https://images.pexels.com/photos/804878/pexels-photo-804878.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Crisp blue sky meeting gentle waves along a sandy cove',
    caption: 'Two minutes to the water',
  },
  welcome_3: {
    url: 'https://images.pexels.com/photos/756099/pexels-photo-756099.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Sun-bleached coastal pathway lined with palms toward the horizon',
    caption: 'Barefoot paths at dusk',
  },
  stay_1: {
    url: 'https://images.pexels.com/photos/9119733/pexels-photo-9119733.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Airy linen-dressed Sea Breeze Cottage bedroom opening to bright daylight',
    caption: 'Sea Breeze Cottage',
  },
  stay_2: {
    url: 'https://images.pexels.com/photos/17650007/pexels-photo-17650007.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Warm timber Veranda Garden Suite with woven pendant light and calm palette',
    caption: 'Veranda Garden Suite',
  },
  stay_3: {
    url: 'https://images.pexels.com/photos/35681353/pexels-photo-35681353.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Spacious Driftwood Cliff Villa interior looking out across calm coastal views',
    caption: 'Driftwood Cliff Villa',
  },
  stay_4: {
    url: 'https://images.pexels.com/photos/33753402/pexels-photo-33753402.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Coral Deck Studio with sunlit bedding and natural sand-toned finishes',
    caption: 'Coral Deck Studio',
  },
  stay_5: {
    url: 'https://images.pexels.com/photos/14917453/pexels-photo-14917453.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Treetop Canopy Suite nestled among lush green palms with breezy terrace',
    caption: 'Treetop Canopy Suite',
  },
  stay_6: {
    url: 'https://images.pexels.com/photos/15531226/pexels-photo-15531226.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Grand Headland Family House designed for relaxed group holidays by the sea',
    caption: 'Headland Family House',
  },
  amenity_pool: {
    url: 'https://images.pexels.com/photos/5751697/pexels-photo-5751697.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Shimmering saltwater infinity pool edged with loungers and coastal sun',
    caption: 'Saltwater Infinity Pool',
  },
  amenity_spa: {
    url: 'https://images.pexels.com/photos/31234753/pexels-photo-31234753.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Calm spa sanctuary with warm herbal oils, soft towels, and botanicals',
    caption: 'Tide & Herb Spa',
  },
  amenity_gym: {
    url: null,
    alt: 'Open-air coastal movement pavilion illustration with sunlit windows',
    artPlate: 'gym',
    caption: 'Open-Air Movement Studio',
  },
  amenity_bar: {
    url: 'https://images.pexels.com/photos/4993247/pexels-photo-4993247.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Handcrafted citrus cocktails served warm at the coastal sunset bar',
    caption: 'Tangerine Sunset Bar',
  },
  amenity_kids: {
    url: null,
    alt: 'Shellcraft kids club illustration with paper boats and sunlit bunting',
    artPlate: 'kids',
    caption: 'Little Sailors Club',
  },
  amenity_yoga: {
    url: null,
    alt: 'Morning cliffside yoga deck illustration under warm coastal sunrise',
    artPlate: 'yoga',
    caption: 'Morning Yoga Deck',
  },
  amenity_beach: {
    url: 'https://images.pexels.com/photos/18429112/pexels-photo-18429112.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Quiet private stretch of golden beach with gentle shoreline foam',
    caption: 'Private Cove Shore',
  },
  amenity_events: {
    url: 'https://images.pexels.com/photos/7790540/pexels-photo-7790540.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Long celebratory outdoor dining table set beneath string lights and palms',
    caption: 'Garden Feast Lawn',
  },
  rest_interior: {
    url: 'https://images.pexels.com/photos/5531096/pexels-photo-5531096.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Sun-dappled dining room with warm wood tables, linen napkins, and ceramics',
    caption: 'The Main Dining Room',
  },
  rest_terrace: {
    url: 'https://images.pexels.com/photos/20460455/pexels-photo-20460455.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Breezy oceanfront terrace tables dressed for sunset dinner service',
    caption: 'The Salt Terrace',
  },
  dish_1: {
    url: 'https://images.pexels.com/photos/18354015/pexels-photo-18354015.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Charred coastal seafood plate served with herbs and bright citrus',
    caption: 'Charred Reef Snapper',
  },
  dish_2: {
    url: 'https://images.pexels.com/photos/6763284/pexels-photo-6763284.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Wood-fired seasonal flatbread topped with blistered greens and cheese',
    caption: 'Blistered Sea-Salt Flatbread',
  },
  dish_3: {
    url: 'https://images.pexels.com/photos/33033789/pexels-photo-33033789.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Vibrant heirloom salad plate garnished with toasted seeds and herbs',
    caption: 'Heirloom Tomato & Kokum',
  },
  dish_4: {
    url: 'https://images.pexels.com/photos/23644633/pexels-photo-23644633.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Spiced coastal curry served in handmade stoneware bowl with warm bread',
    caption: 'Malabar Coconut Moilee',
  },
  dish_5: {
    url: 'https://images.pexels.com/photos/28915289/pexels-photo-28915289.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Delicate grilled skewers glazed with smoky tamarind and chili',
    caption: 'Smoked Tamarind Skewers',
  },
  dish_6: {
    url: 'https://images.pexels.com/photos/17137896/pexels-photo-17137896.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Sun-warmed coastal tart dessert finished with citrus cream and flowers',
    caption: 'Jaggery & Citrus Tart',
  },
  exp_1: {
    url: null,
    alt: 'Illustrated headland trail winding above calm turquoise water at sunrise',
    artPlate: 'exp_hike',
    caption: 'Headland Sunrise Walk',
  },
  exp_2: {
    url: 'https://images.pexels.com/photos/33159939/pexels-photo-33159939.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Sailboat gliding across open sunlit coastal waters in gentle wind',
    caption: 'Golden Hour Sailing',
  },
  exp_3: {
    url: null,
    alt: 'Illustrated coastal tide pools, shells, and gentle shoreline ripples',
    artPlate: 'exp_tide',
    caption: 'Tide-Pool Sketching & Shells',
  },
  exp_4: {
    url: null,
    alt: 'Illustrated twilight beach bonfire with lanterns and acoustic notes',
    artPlate: 'exp_bonfire',
    caption: 'Lantern & Firepit Evenings',
  },
  gallery_1: {
    url: null,
    alt: 'Illustrated afternoon sunlight pouring across calm coastal courtyard walls',
    artPlate: 'gallery_courtyard',
    caption: '3:15 PM · Courtyard hush',
  },
  gallery_2: {
    url: 'https://images.pexels.com/photos/10312840/pexels-photo-10312840.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Crisp blue sea horizon seen through breezy coastal palms',
    caption: 'Low tide breeze',
  },
  gallery_3: {
    url: 'https://images.pexels.com/photos/24289168/pexels-photo-24289168.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Table details with handmade stoneware, linens, and coastal flowers',
    caption: 'Set for Sunday lunch',
  },
  gallery_4: {
    url: 'https://images.pexels.com/photos/3756485/pexels-photo-3756485.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Warm golden sun glowing over gentle ocean swells near the headland',
    caption: 'Just before dinner',
  },
  gallery_5: {
    url: 'https://images.pexels.com/photos/16827411/pexels-photo-16827411.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Relaxed terrace seating framed by tropical foliage and clean white walls',
    caption: 'Shade under the canopy',
  },
  gallery_6: {
    url: 'https://images.pexels.com/photos/31234754/pexels-photo-31234754.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Calm spa textures with linen, stone trays, and botanical sprigs',
    caption: 'Quiet ritual corner',
  },
  reserve_bg: {
    url: null,
    alt: 'Wide atmospheric coastal sunset horizon backdrop',
    artPlate: 'reserve_bg',
  },
  about_wide: {
    url: null,
    alt: 'Wide illustrated panorama of the Saltwind headland, palms, and ocean horizon',
    artPlate: 'about_wide',
  },
};

export interface Stay {
  id: string;
  slug: string;
  name: string;
  shortNote: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  sizeSqm: number;
  bedConfig: string;
  viewLabel: string;
  image: AssetKey;
  gallery: AssetKey[];
  tilt: number;
  highlights: string[];
  category: 'Cottage' | 'Suite' | 'Villa';
}

export interface Amenity {
  id: string;
  name: string;
  shortText: string;
  details: string;
  hours: string;
  image: AssetKey;
  frameVariant: 'polaroid' | 'gold' | 'stamp' | 'taped';
  tilt: number;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Small Plates' | 'Coastal Mains' | 'Wood-Fired Flatbreads' | 'Desserts' | 'Zero-Proof & Cocktails';
  dietary: 'Seafood' | 'Vegetarian' | 'Vegan' | 'Signature';
  image?: AssetKey;
  tilt?: number;
}

export interface Experience {
  id: string;
  title: string;
  duration: string;
  timeOfDay: string;
  summary: string;
  priceSample: number;
  image: AssetKey;
  frameVariant: 'polaroid' | 'gold' | 'stamp' | 'taped';
  tilt: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Stays' | 'Dining' | 'Shore' | 'Moments';
  image: AssetKey;
  frameVariant: 'polaroid' | 'gold' | 'stamp' | 'taped';
  tilt: number;
}

export interface ReviewItem {
  id: string;
  initials: string;
  nameLabel: string;
  stayLabel: string;
  monthLabel: string;
  rating: number;
  quote: string;
  postmark: string;
  accent: 'sky' | 'peach' | 'white';
}

export const WELCOME_FACTS = [
  { label: 'Coastal suites & villas', value: 24, suffix: '' },
  { label: 'Steps from the quiet cove', value: 180, suffix: 'm' },
  { label: 'Wood-fired seasonal plates', value: 42, suffix: '' },
  { label: 'Years welcoming guests', value: 12, suffix: '' },
] as const;

export const STAYS: Stay[] = [
  {
    id: 'stay-1',
    slug: 'sea-breeze-cottage',
    name: 'Sea Breeze Cottage',
    shortNote: 'Whitewashed walls, louvered shutters, and morning salt air.',
    description:
      'Tucked three rows back from the tide line, our Sea Breeze Cottage pairs cool lime-plaster interiors with cotton canopies and a shaded stone stoop built for unhurried morning coffee.',
    pricePerNight: 12500,
    maxGuests: 2,
    sizeSqm: 44,
    bedConfig: '1 King Four-Poster',
    viewLabel: 'Palm Garden View',
    image: 'stay_1',
    gallery: ['stay_1', 'welcome_1', 'gallery_1'],
    tilt: -2.4,
    category: 'Cottage',
    highlights: [
      'Private woven-cane veranda',
      'Outdoor rain shower with botanicals',
      'Complimentary breakfast at Saltwind Kitchen',
      'Hand-loomed khadi linens & cotton robes',
    ],
  },
  {
    id: 'stay-2',
    slug: 'veranda-garden-suite',
    name: 'Veranda Garden Suite',
    shortNote: 'Warm timber beams opening onto frangipani and shade.',
    description:
      'Generous daylight pours through wide folding doors into a calm living nook wrapped in warm teak. Spend afternoons swinging on the veranda hammock while birds cross the courtyard.',
    pricePerNight: 15800,
    maxGuests: 3,
    sizeSqm: 58,
    bedConfig: '1 King + Daybed',
    viewLabel: 'Frangipani Courtyard',
    image: 'stay_2',
    gallery: ['stay_2', 'welcome_3', 'gallery_5'],
    tilt: 1.9,
    category: 'Suite',
    highlights: [
      'Wrap-around timber veranda',
      'Hand-carved writing desk & postcard kit',
      'Deep soaking terrazzo tub',
      'Evening herbal tea tray service',
    ],
  },
  {
    id: 'stay-3',
    slug: 'driftwood-cliff-villa',
    name: 'Driftwood Cliff Villa',
    shortNote: 'Elevated coastal hush with an unobstructed horizon deck.',
    description:
      'Perched above the headland breeze, the Driftwood Cliff Villa turns every hour into a postcard. Slide open the glass pavilion to let eagles drift past eye level above the bay.',
    pricePerNight: 24500,
    maxGuests: 4,
    sizeSqm: 96,
    bedConfig: '1 King + 2 Daybeds',
    viewLabel: 'Panoramic Sea View',
    image: 'stay_3',
    gallery: ['stay_3', 'gallery_2', 'gallery_4'],
    tilt: -1.6,
    category: 'Villa',
    highlights: [
      'Private sun deck overlooking the cove',
      'Plunge pool heated by the afternoon sun',
      'Vinyl turntable with curated coastal records',
      'Dedicated host for private terrace dinners',
    ],
  },
  {
    id: 'stay-4',
    slug: 'coral-deck-studio',
    name: 'Coral Deck Studio',
    shortNote: 'Bright, playful simplicity a quick walk from the pool.',
    description:
      'Our lightest room for two — pale sky tiles, tangerine woven cushions, and a compact terracotta terrace right next to the saltwater pool and morning juice table.',
    pricePerNight: 9800,
    maxGuests: 2,
    sizeSqm: 38,
    bedConfig: '1 Queen Bed',
    viewLabel: 'Pool Terrace',
    image: 'stay_4',
    gallery: ['stay_4', 'amenity_pool', 'gallery_3'],
    tilt: 2.3,
    category: 'Cottage',
    highlights: [
      'Steps from the saltwater infinity pool',
      'Curated seaside reading shelf',
      'Filtered chilled water & artisan pour-over',
      'Woven beach tote & Turkish towels included',
    ],
  },
  {
    id: 'stay-5',
    slug: 'treetop-canopy-suite',
    name: 'Treetop Canopy Suite',
    shortNote: 'Lifted into the palm crowns for cool breezes and quiet light.',
    description:
      'Built on slender timber stilts to preserve the dune roots below, this breezy upper suite frames swaying palm fronds from every window and catches the very first golden light.',
    pricePerNight: 18200,
    maxGuests: 3,
    sizeSqm: 64,
    bedConfig: '1 King + Reading Alcove',
    viewLabel: 'Canopy & Partial Sea',
    image: 'stay_5',
    gallery: ['stay_5', 'welcome_2', 'gallery_6'],
    tilt: -2.0,
    category: 'Suite',
    highlights: [
      'Elevated tree-height balcony for two',
      'Brass binoculars for coastal birding',
      'Natural lime plaster & quiet ceiling fan',
      'Priority sunset table request window',
    ],
  },
  {
    id: 'stay-6',
    slug: 'headland-family-house',
    name: 'Headland Family House',
    shortNote: 'Two sunlit bedrooms, a long dining table, and room to linger.',
    description:
      'Made for slow family holidays and small friend reunions. Two airy suites connect around a shared breezy lounge and covered garden patio where everyone gathers barefoot after the beach.',
    pricePerNight: 31500,
    maxGuests: 6,
    sizeSqm: 142,
    bedConfig: '2 Kings + 2 Twin Beds',
    viewLabel: 'Garden & Sea Breeze',
    image: 'stay_6',
    gallery: ['stay_6', 'rest_terrace', 'amenity_events'],
    tilt: 1.5,
    category: 'Villa',
    highlights: [
      'Two en-suite bedrooms plus kids loft',
      'Eight-seat outdoor feast table',
      'Board games, sketchbooks & kite basket',
      'Direct sand-path access to the shore',
    ],
  },
];

export const AMENITIES: Amenity[] = [
  {
    id: 'pool',
    name: 'Saltwater Infinity Pool',
    shortText: 'Cool blue water gently salted and edged with striped loungers.',
    details: 'Heated naturally through the morning with poolside fresh coconut, citrus coolers, and shaded reading cabanas.',
    hours: '7:00 AM – 8:00 PM',
    image: 'amenity_pool',
    frameVariant: 'polaroid',
    tilt: -1.8,
  },
  {
    id: 'spa',
    name: 'Tide & Herb Spa',
    shortText: 'Warm coconut oil rituals, sea-salt scrubs, and quiet breeze.',
    details: 'Three sunlit treatment rooms using locally harvested lemongrass, kokum butter, and slow coastal massage rhythms.',
    hours: '9:00 AM – 8:00 PM',
    image: 'amenity_spa',
    frameVariant: 'gold',
    tilt: 1.4,
  },
  {
    id: 'gym',
    name: 'Movement Studio',
    shortText: 'Timber kettlebells, rowing decks, and cross-ventilated arches.',
    details: 'An open-air pavilion tucked behind the palms so morning strength sessions stay bright, cool, and unhurried.',
    hours: '6:00 AM – 9:00 PM',
    image: 'amenity_gym',
    frameVariant: 'stamp',
    tilt: -1.2,
  },
  {
    id: 'bar',
    name: 'Tangerine Sunset Bar',
    shortText: 'Citrus spritzes, roasted cashews, and front-row dusk skies.',
    details: 'Small-batch botanical cocktails and zero-proof coastal sodas shaken to order as the horizon turns peach and navy.',
    hours: '4:30 PM – 11:00 PM',
    image: 'amenity_bar',
    frameVariant: 'taped',
    tilt: 2.0,
  },
  {
    id: 'kids',
    name: 'Little Sailors Club',
    shortText: 'Shell painting, kite making, and gentle afternoon stories.',
    details: 'Supervised creative afternoons with natural craft materials, wooden boats, sandcastle kits, and homemade mango pops.',
    hours: '10:00 AM – 5:00 PM',
    image: 'amenity_kids',
    frameVariant: 'polaroid',
    tilt: 1.6,
  },
  {
    id: 'yoga',
    name: 'Morning Yoga Deck',
    shortText: 'Guided breathwork and slow vinyasa facing the rising sun.',
    details: 'Complimentary cork mats, herbal infusions after class, and quiet sound-of-waves acoustics every morning.',
    hours: '6:30 AM & 5:00 PM',
    image: 'amenity_yoga',
    frameVariant: 'stamp',
    tilt: -1.9,
  },
  {
    id: 'beach',
    name: 'Private Cove Shore',
    shortText: 'Direct sand trail to a calm crescent bay lined with palms.',
    details: 'Hand-stitched umbrellas, woven mats, and warm outdoor foot-rinse basins waiting at the top of the dune steps.',
    hours: 'Sunrise – Sunset',
    image: 'amenity_beach',
    frameVariant: 'gold',
    tilt: 1.2,
  },
  {
    id: 'events',
    name: 'Garden Feast Lawn',
    shortText: 'String-lit long tables for intimate birthdays and vow renewals.',
    details: 'Host up to 60 guests under the canopy with custom wood-fired menus, acoustic trios, and handmade paper stationery.',
    hours: 'By private request',
    image: 'amenity_events',
    frameVariant: 'taped',
    tilt: -1.5,
  },
];

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'dish-1',
    name: 'Charred Reef Snapper',
    description: 'Line-caught snapper roasted over cashew wood with pickled fennel and burnt lime.',
    price: 1280,
    category: 'Coastal Mains',
    dietary: 'Seafood',
    image: 'dish_1',
    tilt: -2.0,
  },
  {
    id: 'dish-2',
    name: 'Blistered Sea-Salt Flatbread',
    description: '48-hour sourdough crust with caramelized shallots, coastal greens, and fresh curd.',
    price: 760,
    category: 'Wood-Fired Flatbreads',
    dietary: 'Vegetarian',
    image: 'dish_2',
    tilt: 1.8,
  },
  {
    id: 'dish-3',
    name: 'Heirloom Tomato & Kokum',
    description: 'Chilled farm tomatoes, smoky kokum vinaigrette, crispy curry leaves, and sesame.',
    price: 620,
    category: 'Small Plates',
    dietary: 'Vegan',
    image: 'dish_3',
    tilt: -1.5,
  },
  {
    id: 'dish-4',
    name: 'Malabar Coconut Moilee',
    description: 'Gentle turmeric-ginger coconut broth with tender root vegetables and lacy appams.',
    price: 940,
    category: 'Coastal Mains',
    dietary: 'Signature',
    image: 'dish_4',
    tilt: 2.1,
  },
  {
    id: 'dish-5',
    name: 'Smoked Tamarind Skewers',
    description: 'Open-flame skewers brushed with jaggery, toasted chili, and crushed coastal herbs.',
    price: 890,
    category: 'Small Plates',
    dietary: 'Signature',
    image: 'dish_5',
    tilt: -1.8,
  },
  {
    id: 'dish-6',
    name: 'Jaggery & Citrus Tart',
    description: 'Crisp buckwheat pastry filled with tangy calamansi curd and roasted coconut cream.',
    price: 540,
    category: 'Desserts',
    dietary: 'Vegetarian',
    image: 'dish_6',
    tilt: 1.6,
  },
];

export const FULL_MENU: Dish[] = [
  ...SIGNATURE_DISHES,
  {
    id: 'menu-7',
    name: 'Roasted Corn & Seaweed Butter',
    description: 'Sweet embers-roasted corn brushed with whipped kelp butter and crushed lime zest.',
    price: 480,
    category: 'Small Plates',
    dietary: 'Vegetarian',
  },
  {
    id: 'menu-8',
    name: 'Crispy Calamari & Green Mango',
    description: 'Light rice-flour toss served with tart raw mango relish and mint emulsion.',
    price: 790,
    category: 'Small Plates',
    dietary: 'Seafood',
  },
  {
    id: 'menu-9',
    name: 'Prawn Balchão Flatbread',
    description: 'Tangy coastal prawn masala, blistered cherry tomatoes, and pickled red onion.',
    price: 980,
    category: 'Wood-Fired Flatbreads',
    dietary: 'Seafood',
  },
  {
    id: 'menu-10',
    name: 'Charred Eggplant & Herb Flatbread',
    description: 'Smoky smashed aubergine, tahini drizzle, pine nuts, and wild oregano.',
    price: 740,
    category: 'Wood-Fired Flatbreads',
    dietary: 'Vegan',
  },
  {
    id: 'menu-11',
    name: 'Garlic Butter Tiger Prawns',
    description: 'Sizzling skillet prawns with crusty sourdough to catch every drop of saffron oil.',
    price: 1450,
    category: 'Coastal Mains',
    dietary: 'Seafood',
  },
  {
    id: 'menu-12',
    name: 'Cardamom Rice Pudding',
    description: 'Slow-simmered gobindobhog rice cooled with toasted pistachios and rose petals.',
    price: 490,
    category: 'Desserts',
    dietary: 'Vegetarian',
  },
  {
    id: 'menu-13',
    name: 'Salted Caramel Kulfi',
    description: 'House-churned coastal cream popsicle dipped in crushed peanut brittle.',
    price: 420,
    category: 'Desserts',
    dietary: 'Signature',
  },
  {
    id: 'menu-14',
    name: 'Tangerine Salt Spritz',
    description: 'Pressed tangerine juice, rosemary tonic, sea-salt rim, and crisp botanical spirit.',
    price: 680,
    category: 'Zero-Proof & Cocktails',
    dietary: 'Signature',
  },
  {
    id: 'menu-15',
    name: 'Hibiscus & Ginger Cooler',
    description: 'Bright chilled hibiscus tea shaken with fresh ginger syrup and sparkling water.',
    price: 380,
    category: 'Zero-Proof & Cocktails',
    dietary: 'Vegan',
  },
  {
    id: 'menu-16',
    name: 'Smoked Pineapple Highball',
    description: 'Charred island pineapple, aged rum, cracked black pepper, and lime.',
    price: 720,
    category: 'Zero-Proof & Cocktails',
    dietary: 'Signature',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    title: 'Headland Sunrise Walk',
    duration: '90 mins',
    timeOfDay: '6:15 AM daily',
    summary: 'Follow our naturalist along the quiet cliff trail with thermos chai waiting at the lookout.',
    priceSample: 1200,
    image: 'exp_1',
    frameVariant: 'polaroid',
    tilt: -2.0,
  },
  {
    id: 'exp-2',
    title: 'Golden Hour Sailing',
    duration: '2 hours',
    timeOfDay: '4:30 PM departure',
    summary: 'Drift past sea caves and eagles aboard our wooden lateen sailboat with citrus sodas on deck.',
    priceSample: 3400,
    image: 'exp_2',
    frameVariant: 'gold',
    tilt: 1.5,
  },
  {
    id: 'exp-3',
    title: 'Tide-Pool Sketching',
    duration: '75 mins',
    timeOfDay: 'Low tide morning',
    summary: 'Watercolour postcards, found shells, and a gentle guided walk across the calm flat rocks.',
    priceSample: 950,
    image: 'exp_3',
    frameVariant: 'stamp',
    tilt: -1.4,
  },
  {
    id: 'exp-4',
    title: 'Lantern & Firepit Evenings',
    duration: '2 hours',
    timeOfDay: '7:30 PM Fridays',
    summary: 'Barefoot acoustic guitars, warm roasted cashews, and stories under the wide coastal stars.',
    priceSample: 1500,
    image: 'exp_4',
    frameVariant: 'taped',
    tilt: 2.0,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Courtyard Hush',
    caption: '3:15 PM · Afternoon light across white plaster',
    category: 'Stays',
    image: 'gallery_1',
    frameVariant: 'polaroid',
    tilt: -3.2,
  },
  {
    id: 'gal-2',
    title: 'Low Tide Breeze',
    caption: 'Palm shadows stretching toward the bay',
    category: 'Shore',
    image: 'gallery_2',
    frameVariant: 'stamp',
    tilt: 2.8,
  },
  {
    id: 'gal-3',
    title: 'Set for Sunday Lunch',
    caption: 'Stoneware, linen, and fresh basil on the table',
    category: 'Dining',
    image: 'gallery_3',
    frameVariant: 'gold',
    tilt: -1.9,
  },
  {
    id: 'gal-4',
    title: 'Just Before Dinner',
    caption: 'Peach light across calm headland swells',
    category: 'Shore',
    image: 'gallery_4',
    frameVariant: 'taped',
    tilt: 3.1,
  },
  {
    id: 'gal-5',
    title: 'Shade Under the Canopy',
    caption: 'Where long novels disappear before tea',
    category: 'Moments',
    image: 'gallery_5',
    frameVariant: 'polaroid',
    tilt: -2.5,
  },
  {
    id: 'gal-6',
    title: 'Quiet Ritual Corner',
    caption: 'Lemongrass towels and cool stone trays',
    category: 'Moments',
    image: 'gallery_6',
    frameVariant: 'gold',
    tilt: 2.1,
  },
];

export const EXTENDED_GALLERY: GalleryItem[] = [
  ...GALLERY_ITEMS,
  {
    id: 'gal-7',
    title: 'First Light Veranda',
    caption: 'Woven pillows warming in early sun',
    category: 'Stays',
    image: 'welcome_1',
    frameVariant: 'taped',
    tilt: -1.5,
  },
  {
    id: 'gal-8',
    title: 'The Salt Terrace',
    caption: 'Tables angled toward the sunset wind',
    category: 'Dining',
    image: 'rest_terrace',
    frameVariant: 'polaroid',
    tilt: 2.0,
  },
  {
    id: 'gal-9',
    title: 'Cove Trail',
    caption: 'Barefoot path lined with coastal palms',
    category: 'Shore',
    image: 'welcome_3',
    frameVariant: 'stamp',
    tilt: -2.2,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    initials: 'A.M.',
    nameLabel: 'Aanya M.',
    stayLabel: 'Driftwood Cliff Villa',
    monthLabel: 'November',
    rating: 5,
    quote:
      'We kept meaning to explore the coast, yet somehow stayed barefoot between the saltwater pool, charred snapper, and our breezy veranda for three straight days.',
    postmark: 'P.O. PALOLEM · 04',
    accent: 'sky',
  },
  {
    id: 'rev-2',
    initials: 'R.K.',
    nameLabel: 'Rohan K.',
    stayLabel: 'Veranda Garden Suite',
    monthLabel: 'December',
    rating: 5,
    quote:
      'The kitchen feels like eating at a friend’s seaside home — blistered flatbread straight from the oven, warm service, and tangerine spritzes right at dusk.',
    postmark: 'HEADLAND · 11',
    accent: 'peach',
  },
  {
    id: 'rev-3',
    initials: 'N.S.',
    nameLabel: 'Neha S.',
    stayLabel: 'Headland Family House',
    monthLabel: 'October',
    rating: 5,
    quote:
      'Traveling with two kids usually feels rushed. Here, shellcraft mornings and the quiet crescent cove meant everyone actually slowed down and slept deeply.',
    postmark: 'COVE MAIL · 07',
    accent: 'white',
  },
  {
    id: 'rev-4',
    initials: 'D.P.',
    nameLabel: 'Dev P.',
    stayLabel: 'Sea Breeze Cottage',
    monthLabel: 'January',
    rating: 4,
    quote:
      'Thoughtful little details everywhere — cool cotton canopies, brass binoculars on the ledge, and the kindest morning coffee before our cliff walk.',
    postmark: 'SALTWIND · 02',
    accent: 'sky',
  },
  {
    id: 'rev-5',
    initials: 'T.V.',
    nameLabel: 'Tara V.',
    stayLabel: 'Treetop Canopy Suite',
    monthLabel: 'February',
    rating: 5,
    quote:
      'Waking up eye-level with swaying palms while eagles drifted over the water was pure calm. Already planning to request the same suite next winter.',
    postmark: 'POSTMARK · 19',
    accent: 'peach',
  },
];

export const MENU_LINKS = [
  { label: 'Home', to: '/', image: 'hero_main' as AssetKey, note: 'Return to the cove' },
  { label: 'Stays', to: '/stays', image: 'stay_3' as AssetKey, note: 'Six sunlit retreats' },
  { label: 'Dining', to: '/dining', image: 'rest_terrace' as AssetKey, note: 'Wood-fired coastal kitchen' },
  { label: 'Amenities', to: '/amenities', image: 'amenity_pool' as AssetKey, note: 'Pool, spa, bar & shore' },
  { label: 'Gallery', to: '/gallery', image: 'gallery_4' as AssetKey, note: 'Scrapbook from the coast' },
  { label: 'About', to: '/about', image: 'welcome_1' as AssetKey, note: 'Our story & headland' },
  { label: 'Contact', to: '/contact', image: 'rest_interior' as AssetKey, note: 'Reach the front desk' },
] as const;

export const ABOUT_TIMELINE = [
  {
    year: '2014',
    title: 'Six cottages behind the palms',
    text: 'Saltwind began as a quiet family guest house built with local laterite, lime plaster, and salvaged teak shutters.',
  },
  {
    year: '2018',
    title: 'The wood-fired kitchen opens',
    text: 'A single cashew-wood oven on the terrace turned simple daily catches and heirloom produce into our heart of the house.',
  },
  {
    year: '2022',
    title: 'Saltwater pool & herb spa',
    text: 'We tucked a gentle saltwater pool into the palm grove alongside three breezy treatment rooms scented with lemongrass.',
  },
  {
    year: 'Today',
    title: 'Twenty-four unhurried stays',
    text: 'Still small enough to remember how you take morning coffee, yet generous enough for celebrations by the sea.',
  },
] as const;
