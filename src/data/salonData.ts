export type ServiceCategory = 'Hair' | 'Skin' | 'Bridal' | 'Nails & Spa';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  duration: string;
  price: number;
  priceLabel: string;
  description: string;
  note?: string;
}

export interface BridalPackage {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  duration: string;
  price: number;
  priceLabel: string;
  inclusions: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interior' | 'Hair & Color' | 'Skin & Spa' | 'Bridal' | 'Nails';
  caption: string;
  image: string;
  aspectClass: string;
  spanClass: string;
  relatedServiceId: string;
}

export interface GuestReview {
  id: string;
  author: string;
  service: string;
  visitDate: string;
  quote: string;
}

export interface BookingRecord {
  id: string;
  reference: string;
  serviceId: string;
  serviceName: string;
  priceLabel: string;
  duration: string;
  stylist: string;
  date: string;
  timeSlot: string;
  guestName: string;
  demoContact: string;
  notes: string;
  createdAt: string;
}

export const IMAGES = {
  heroInterior: '/src/assets/images/hero_salon_interior_1798271651153.jpg',
  hairBalayage: '/src/assets/images/hair_balayage_studio_1798271652165.jpg',
  skinFacial: '/src/assets/images/skin_facial_spa_1798271652806.jpg',
  bridalPortrait: '/src/assets/images/bridal_makeup_suite_1798271653901.jpg',
  nailLounge: '/src/assets/images/nail_lounge_manicure_1798271651017.jpg',
  headSpaRitual: '/src/assets/images/spa_head_ritual_1798271650924.jpg',
};

export const STUDIO_LOCATION = {
  name: 'Aura Luxe Salon & Spa',
  label: 'Sample Flagship Demo Location',
  addressLine1: '18, Block B, Inner Circle',
  addressLine2: 'Connaught Place, New Delhi 110001',
  coordinates: {lat: 28.6315, lng: 77.2167},
  hours: [
    {days: 'Tue – Fri', time: '10:00 AM – 8:00 PM'},
    {days: 'Sat – Sun', time: '9:30 AM – 8:30 PM'},
    {days: 'Monday', time: 'Closed for Studio Care'},
  ],
  landmark: 'Opposite Central Park Gate 4 · Valet parking at curb',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=28.6315,77.2167',
};

export const SERVICE_CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Hair',
  'Skin',
  'Bridal',
  'Nails & Spa',
];

export const SALON_SERVICES: SalonService[] = [
  // Hair
  {
    id: 'hair-signature-cut',
    name: 'Signature Precision Cut & Blowout',
    category: 'Hair',
    duration: '60 min',
    price: 1400,
    priceLabel: '₹1,400',
    description:
      'Consultation, clarifying botanical wash, tailored cut, and smooth round-brush finish.',
  },
  {
    id: 'hair-caramel-balayage',
    name: 'Dimensional Balayage & Gloss',
    category: 'Hair',
    duration: '150 min',
    price: 6800,
    priceLabel: '₹6,800',
    description:
      'Hand-painted sunlit tones paired with bond-building glaze for natural grow-out.',
    note: 'Most requested',
  },
  {
    id: 'hair-keratin-infusion',
    name: 'Smooth Keratin Silk Treatment',
    category: 'Hair',
    duration: '120 min',
    price: 5500,
    priceLabel: '₹5,500',
    description:
      'Formaldehyde-free smoothing treatment that reduces frizz and restores humidity control.',
  },
  {
    id: 'hair-root-touchup',
    name: 'Ammonia-Free Root Colour & Style',
    category: 'Hair',
    duration: '75 min',
    price: 2400,
    priceLabel: '₹2,400',
    description:
      'Rich grey coverage using gentle oil-infused pigments followed by a soft blow-dry.',
  },

  // Skin
  {
    id: 'skin-hydra-glass',
    name: 'Hydra-Glow Renewal Facial',
    category: 'Skin',
    duration: '75 min',
    price: 3800,
    priceLabel: '₹3,800',
    description:
      'Ultrasonic cleanse, gentle enzyme exfoliation, peptide serum infusion, and cooling mask.',
    note: 'Most requested',
  },
  {
    id: 'skin-botanical-peel',
    name: 'Brightening Botanical Peel',
    category: 'Skin',
    duration: '45 min',
    price: 2900,
    priceLabel: '₹2,900',
    description:
      'Targeted lactic and vitamin-C resurfacing formulated for dullness and uneven tone.',
  },
  {
    id: 'skin-sculpt-gua-sha',
    name: 'Lymphatic Sculpt & Gua Sha Ritual',
    category: 'Skin',
    duration: '60 min',
    price: 3200,
    priceLabel: '₹3,200',
    description:
      'Deep facial contour massage with rosehip oil to ease jaw tension and lift cheekbones.',
  },
  {
    id: 'skin-detan-cleanse',
    name: 'Purifying Cleanup & Sun-Soothing Pack',
    category: 'Skin',
    duration: '40 min',
    price: 1600,
    priceLabel: '₹1,600',
    description:
      'Gentle steam extraction, calming chamomile toner, and sandalwood barrier recovery.',
  },

  // Bridal
  {
    id: 'bridal-signature-couture',
    name: 'Signature Bridal Makeup & Draping',
    category: 'Bridal',
    duration: '180 min',
    price: 18500,
    priceLabel: '₹18,500',
    description:
      'Luminous HD bridal artistry, custom hairstyling with fresh floral prep, lashes, and saree draping.',
    note: 'Includes trial consult',
  },
  {
    id: 'bridal-reception-glam',
    name: 'Engagement & Reception Glam',
    category: 'Bridal',
    duration: '120 min',
    price: 12000,
    priceLabel: '₹12,000',
    description:
      'Soft sculpted evening look with airbrush durability, statement hairstyling, and touch-up kit.',
  },
  {
    id: 'bridal-pre-radiance',
    name: '3-Session Pre-Bridal Radiance Plan',
    category: 'Bridal',
    duration: '3 visits',
    price: 14500,
    priceLabel: '₹14,500',
    description:
      'Curated schedule of brightening facials, body polishing, hair spa, and hand & foot care.',
  },

  // Nails & Spa
  {
    id: 'spa-japanese-head',
    name: 'Botanical Head Spa & Rosemary Oil Ritual',
    category: 'Nails & Spa',
    duration: '60 min',
    price: 2800,
    priceLabel: '₹2,800',
    description:
      'Warm oil infusion, scalp steam therapy, neck release massage, and deep conditioning mask.',
    note: 'Most requested',
  },
  {
    id: 'nails-russian-gel',
    name: 'Signature Gel Manicure',
    category: 'Nails & Spa',
    duration: '50 min',
    price: 1350,
    priceLabel: '₹1,350',
    description:
      'Precision cuticle detailing, sheer neutral or colour builder gel, and almond oil massage.',
  },
  {
    id: 'spa-limestone-pedicure',
    name: 'Mineral Salt Luxury Pedicure',
    category: 'Nails & Spa',
    duration: '60 min',
    price: 1650,
    priceLabel: '₹1,650',
    description:
      'Warm jasmine soak, gentle heel refinement, botanical scrub, and hot-towel wrap.',
  },
  {
    id: 'spa-aroma-back',
    name: 'Back, Neck & Shoulder Aroma Release',
    category: 'Nails & Spa',
    duration: '45 min',
    price: 1950,
    priceLabel: '₹1,950',
    description:
      'Targeted tension relief with warm basalt stones and eucalyptus-lavender essential oil.',
  },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: 'bridal-signature-couture',
    index: '01',
    title: 'Signature Bridal Couture',
    subtitle: 'Wedding day artistry in our private daylight suite',
    duration: '180 min',
    price: 18500,
    priceLabel: '₹18,500',
    inclusions: [
      'Skin-prep ritual & luminous HD or airbrush makeup',
      'Bespoke hairstyling, veil setting & fresh floral placement',
      'Complete lehenga or saree draping & jewelry styling',
    ],
  },
  {
    id: 'bridal-pre-radiance',
    index: '02',
    title: 'Pre-Bridal Radiance Ritual',
    subtitle: 'Four weeks of tailored skin, hair & body preparation',
    duration: '3 visits',
    price: 14500,
    priceLabel: '₹14,500',
    inclusions: [
      'Two Hydra-Glow facials timed before your functions',
      'Botanical head spa & glossy hair gloss treatment',
      'Full-body satin polish, manicure & luxury pedicure',
    ],
  },
  {
    id: 'bridal-reception-glam',
    index: '03',
    title: 'Engagement & Reception Glam',
    subtitle: 'Camera-ready softness tailored to evening lighting',
    duration: '120 min',
    price: 12000,
    priceLabel: '₹12,000',
    inclusions: [
      'Long-wear sculpted eye & luminous complexion artistry',
      'Effortless waves, sleek bun, or contemporary braid',
      'Complimentary mini lip & blotting touch-up pouch',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    title: 'The Styling Gallery',
    category: 'Interior',
    caption: 'Sunlit arched brass mirrors and honed travertine counters designed for quiet appointments.',
    image: IMAGES.heroInterior,
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-2',
    relatedServiceId: 'hair-signature-cut',
  },
  {
    id: 'gal-bridal',
    title: 'Heritage Bridal Suite',
    category: 'Bridal',
    caption: 'Soft dewy complexion paired with a classic low bun and fresh jasmine gajra.',
    image: IMAGES.bridalPortrait,
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-1 md:row-span-2',
    relatedServiceId: 'bridal-signature-couture',
  },
  {
    id: 'gal-hair',
    title: 'Honey-Caramel Balayage',
    category: 'Hair & Color',
    caption: 'Hand-painted warmth formulated for natural dimension and effortless upkeep.',
    image: IMAGES.hairBalayage,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-1',
    relatedServiceId: 'hair-caramel-balayage',
  },
  {
    id: 'gal-skin',
    title: 'Private Facial Suite',
    category: 'Skin & Spa',
    caption: 'Organic ivory linen, warm plaster walls, and botanical serums curated per skin type.',
    image: IMAGES.skinFacial,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-1',
    relatedServiceId: 'skin-hydra-glass',
  },
  {
    id: 'gal-nails',
    title: 'Sheer Neutral Nail Lounge',
    category: 'Nails',
    caption: 'Unrushed gel manicures served with warm herbal tea in our quiet limestone lounge.',
    image: IMAGES.nailLounge,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-1',
    relatedServiceId: 'nails-russian-gel',
  },
  {
    id: 'gal-spa',
    title: 'Botanical Head Spa Ritual',
    category: 'Skin & Spa',
    caption: 'Rosemary oil infusions, jasmine water, and warm basalt stones for restorative scalp care.',
    image: IMAGES.headSpaRitual,
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-2',
    relatedServiceId: 'spa-japanese-head',
  },
];

export const STYLISTS = [
  'First Available Specialist',
  'Meera Kapoor — Creative Hair Director',
  'Ananya Verma — Lead Bridal Artist',
  'Riya Sethi — Senior Skin Therapist',
  'Kavya Nair — Nail & Head Spa Lead',
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:15 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Priya Malhotra',
    service: 'Dimensional Balayage & Gloss',
    visitDate: 'February 2026',
    quote:
      'I wanted warmth without harsh streaks before my sister’s wedding. Three months later the blend still looks effortless, and the studio stays calm instead of rushing you out.',
  },
  {
    id: 'rev-2',
    author: 'Nandini Rao',
    service: 'Signature Bridal Couture',
    visitDate: 'January 2026',
    quote:
      'My makeup held through twelve hours of ceremony and outdoor portraits while still looking like real skin. Every drape and pin stayed comfortable until midnight.',
  },
  {
    id: 'rev-3',
    author: 'Simran Bedi',
    service: 'Botanical Head Spa Ritual',
    visitDate: 'March 2026',
    quote:
      'Easily the most restorative hour in the city. The rosemary steam and warm towel neck release fixed weeks of screen fatigue in one sitting.',
  },
];
