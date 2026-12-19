const CF_BASE = "https://d1k91sbs9n9dpy.cloudfront.net/image/";
const cf = (file) => `${CF_BASE}${encodeURIComponent(file)}`;

export const PHONE = "+971555769195";
export const PHONE_DISPLAY = "+971 55 576 9195";
export const WHATSAPP_TEXT =
  "Hello, I am interested in Masaar 3 by Arada in Sharjah (starting from AED 2M). Please share the latest price list, floor plans, payment plan, and available units.";

export const IMAGES = {
  aradaLogo: cf("636a765f-1954-40ff-9664-2b55d1dabc0blogo.webp"),
  masaarLogo: cf("2abaf4ca-0dc4-4135-a367-32370e6b087dlogo.webp"),
  masaarLogoAlt: cf("c6120a06-f76e-4256-9091-f9262d112d2elogo masaar.webp"),

  // Hero (1)
  heroDesktop: cf("7b3e94df-dd48-4192-b840-98128a8f8c4bcover.webp"),

  // Residences — 5 unique home renders (no reuse elsewhere)
  unit2Br: cf("2232e370-1e22-4f4b-bd6f-d9ff516f351bmain.webp"),
  unit3Br: "/images/masaar3/villa-front-700.webp",
  unit4BrTownhouse: cf("485bfdd2-3690-4751-8bf6-5f4b61e3bb53gallery01.webp"),
  unit4BrVilla: "/images/masaar3/villa-pool-700.webp",
  unit5BrVilla: "/images/masaar3/Masaar-3-arial-view.jpg",

  // Amenities — 6 unique lifestyle/facility renders matching each title (no reuse elsewhere)
  amenityLagoon: "/images/masaar3/Amenities-waterfall.jpg",
  amenityTrees: "/images/masaar3/masaar2.jpg",
  amenityCycling: "/images/masaar3/masaar6.jpg",
  amenitySports: "/images/masaar3/masaar5.jpg",
  amenitySmartHome: "/images/masaar3/Masaar-3-Townhouse-4B-Living-Room.jpg",
  amenityClubhouse: "/images/masaar3/Masaar-3-feature2.jpg",

  // Gallery — 6 unique community/architectural renders (no reuse elsewhere)
  galleryMasterplan: "/images/masaar3/masaar7.jpg",
  galleryClusters: "/images/masaar3/community-aerial-800.webp",
  galleryPoolLounge: "/images/masaar3/villa-garden-700.webp",
  galleryBedroom: cf("0a5faea7-17f1-47f3-a1a8-0cf0658d5dbdgallery02.webp"),
  galleryDining: cf("02f77cbf-98dc-4ccf-bba7-1d3ca0a8d200gallery03.webp"),
  galleryBeachSports: "/images/masaar3/Masaar-3-feature1.jpg",

  // Bottom contact backdrop (unique, unused elsewhere)
  contactBackdrop: "/images/masaar3/masaar4.jpg",
};

export const HERO_STATS = [
  { value: "AED 2M", label: "Starting Price" },
  { value: "5%", label: "Down Payment" },
  { value: "30 / 70", label: "Payment Plan" },
  { value: "2 – 5 BR", label: "Townhouses & Villas" },
];

export const TRUST_PILLARS = [
  "Direct Arada Inventory",
  "0% Commission",
  "Sharjah Ownership Options",
  "Smart Home & Appliances Included",
];

export const UNIT_TIERS = [
  {
    id: "2br-townhouse",
    category: "townhouse",
    badge: "Best Entry Value",
    title: "2-Bedroom Townhouse",
    subtitle: "Warm modern architecture framed by shaded forest pathways",
    priceAed: 2_000_000,
    priceLabel: "From AED 2M",
    area: "From 1,959 sq.ft",
    specs: ["Private Garden & Covered Parking", "Smart Home System Standard", "European Kitchen Appliances"],
    image: IMAGES.unit2Br,
  },
  {
    id: "3br-townhouse",
    category: "townhouse",
    badge: "Most Popular",
    title: "3-Bedroom Townhouse",
    subtitle: "Mid & corner layouts with floor-to-ceiling woodland glazing",
    priceAed: 2_350_000,
    priceLabel: "From AED 2.35M*",
    area: "2,150 – 2,580 sq.ft",
    specs: ["Maid's Room + En-Suite Bedrooms", "Double Covered Carport", "Golden Visa Eligible (AED 2M+)"],
    image: IMAGES.unit3Br,
  },
  {
    id: "4br-townhouse",
    category: "townhouse",
    badge: "Corner Plot",
    title: "4-Bedroom End Townhouse",
    subtitle: "Expansive corner plot designed for growing families",
    priceAed: 2_950_000,
    priceLabel: "From AED 2.95M*",
    area: "2,630 – 3,180 sq.ft",
    specs: ["Wrap-Around Private Garden", "Dual Living & Dining Zones", "Direct Access to Green Spine"],
    image: IMAGES.unit4BrTownhouse,
  },
  {
    id: "4br-villa",
    category: "villa",
    badge: "Standalone Villa",
    title: "4-Bedroom Forest Villa",
    subtitle: "Detached privacy with rooftop terrace and private pool",
    priceAed: 4_100_000,
    priceLabel: "From AED 4.1M*",
    area: "3,780 – 4,600 sq.ft",
    specs: ["Detached Villa Plot", "Maid's & Driver's Quarters", "Private Pool, Garden & Terrace"],
    image: IMAGES.unit4BrVilla,
  },
  {
    id: "5br-villa",
    category: "villa",
    badge: "Signature Collection",
    title: "5-Bedroom Signature Forest Villa",
    subtitle: "Flagship multi-level sanctuary overlooking the deepest woodland",
    priceAed: 5_600_000,
    priceLabel: "From AED 5.6M*",
    area: "5,200 – 6,735 sq.ft",
    specs: ["Private Swimming Pool Included", "Double-Height Living Atrium", "VIP Forest Park Frontage"],
    image: IMAGES.unit5BrVilla,
  },
];

export const PAYMENT_MILESTONES = [
  { step: "01", pct: "5%", title: "On Booking", desc: "Reserve your preferred unit with instant allocation" },
  { step: "02", pct: "25%", title: "During Construction", desc: "Flexible stage-linked installments through handover" },
  { step: "03", pct: "70%", title: "On Handover", desc: "Settle the balance upon handover (varies by phase & unit)" },
];

export const AMENITIES = [
  {
    title: "Swimmable Forest Lagoon",
    desc: "Crystal-clear central lagoon with cascading rock waterfalls, shaded sun loungers, and lakeside walkways.",
    image: IMAGES.amenityLagoon,
    tag: "Signature Feature",
  },
  {
    title: "100,000+ Tree Green Spine",
    desc: "A lush canopy woodland heart linking clusters via elevated boardwalks, rest nets, and cooler microclimates.",
    image: IMAGES.amenityTrees,
    tag: "Nature First",
  },
  {
    title: "Woodland Cycling & Jogging Tracks",
    desc: "Dedicated looped cycling highway and forested running paths immersed beneath 100,000+ shaded trees.",
    image: IMAGES.amenityCycling,
    tag: "Active Living",
  },
  {
    title: "Padel, Tennis & Sports Hub",
    desc: "Floodlit woodland padel courts, basketball courts, skate park, volleyball courts, and outdoor fitness zones.",
    image: IMAGES.amenitySports,
    tag: "Wellness",
  },
  {
    title: "Smart Homes & Modern Living Rooms",
    desc: "Sunlit floor-to-ceiling woodland living rooms with smart lighting, climate automation, and European appliances.",
    image: IMAGES.amenitySmartHome,
    tag: "Standard Spec",
  },
  {
    title: "Forest Clubhouse, Pools & Community Hub",
    desc: "Resort-style cluster pools, shaded amphitheatres, community retail, mosque, and international schools nearby.",
    image: IMAGES.amenityClubhouse,
    tag: "Self-Sustained",
  },
];

export const GALLERY_ITEMS = [
  { src: IMAGES.galleryMasterplan, alt: "Masaar 3 by Arada aerial forested masterplan community", label: "Forest Masterplan" },
  { src: IMAGES.galleryClusters, alt: "Masaar 3 forested residential clusters and central park", label: "Green Spine Clusters" },
  { src: IMAGES.galleryPoolLounge, alt: "Masaar 3 private sunken courtyard lounge and infinity pool", label: "Private Pool & Terrace" },
  { src: IMAGES.galleryBedroom, alt: "Masaar 3 sunlit bedroom opening onto private landscaped garden", label: "Sunlit Suites" },
  { src: IMAGES.galleryDining, alt: "Masaar 3 spacious double-aspect living and dining pavilion", label: "Contemporary Interiors" },
  { src: IMAGES.galleryBeachSports, alt: "Outdoor community recreation and sand court surrounded by trees at Masaar 3", label: "Outdoor Community Life" },
];

export const LOCATION_TIMES = [
  { time: "2 Mins", place: "Tilal City & Tilal Mall", note: "Retail, dining & green leisure next door in Sharjah" },
  { time: "2 Mins", place: "Sharjah Grand Mosque & E611", note: "Direct access to Emirates Road & Khorfakkan Road" },
  { time: "15 Mins", place: "University City Sharjah", note: "Leading Sharjah schools & university campuses" },
  { time: "15 Mins", place: "Sharjah International Airport", note: "Convenient Sharjah aviation & travel access" },
];

export const FAQ_ITEMS = [
  {
    q: "Where is Masaar 3 located?",
    a: "Masaar 3 is located in the Rowdat suburb of Sharjah, near Tilal City.",
  },
  {
    q: "What types of properties are available?",
    a: "Masaar 3 offers a selection of townhouses and villas with different layouts and bedroom configurations. Availability depends on the phase.",
  },
  {
    q: "What is the starting price?",
    a: "Prices depend on the property type, phase and current availability. Contact us for the latest verified prices.",
  },
  {
    q: "When is the handover?",
    a: "Handover dates depend on the phase and individual property. Confirm the date against the current inventory.",
  },
  {
    q: "Can international buyers purchase property in Masaar 3?",
    a: "We can explain the applicable ownership options and eligibility requirements to international buyers.",
  },
];
