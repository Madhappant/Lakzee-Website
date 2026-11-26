import { media } from "@/lib/media";

export const BRAND = {
  domain: "https://lakzee32.com",
  name: "Lakzee Fitness",
  tagline: "Fitness friend forever",
  founder: "Sakthi Vel",
  email: "zeroonefitness@gmail.com",
  instagram: "@lakzee.fitness",
  instagramUrl: "https://instagram.com/lakzee.fitness",
  phones: ["9087689926", "9087520750"],
  whatsapp: "919087689926",
  address: [
    "Salem Main Road",
    "Opposite Bharat Petrol Bunk",
    "Kunjandiyur",
    "Mettur Dam – 04",
  ],
  mapsQuery: "11.819472, 77.861222",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Transformations", href: "#transformations" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export const MISSION = [
  {
    title: "Personalized training",
    body: "Coaching blocks and exercise selection tailored directly to your body, schedule, and goals.",
  },
  {
    title: "Supportive community",
    body: "A steady neighborhood gym culture that keeps you showing up, lifting heavier, and staying accountable.",
  },
  {
    title: "Health & mental wellness",
    body: "Training that builds durable energy, stress relief, and habits that last past short challenges.",
  },
  {
    title: "Modern coaching methods",
    body: "Structured progression across free weights, conditioning work, and practical nutrition tracking.",
  },
];

export const WHAT_SETS_US_APART = [
  {
    title: "Serious iron & cardio floor",
    body: "Full free-weight zones, calibrated plate-loaded machines, battle ropes, and commercial cardio lines.",
    image: media["gym-1"],
  },
  {
    title: "Certified coaching floor",
    body: "Trained coaches watching technique, adjusting loads, and building plans around real progress.",
    image: media["cerft"],
  },
  {
    title: "Programs for every stage",
    body: "From beginner conditioning and injury rehab to competitive bodybuilding prep and youth athletics.",
    image: media["gym-9"],
  },
];

export const PROGRAMS = [
  {
    title: "Structured weight loss",
    body: "Progressive fat-loss blocks pairing resistance training, conditioning work, and clear weekly nutrition accountability.",
    image: media["gym-6"],
    meta: "Fat loss and conditioning",
  },
  {
    title: "Recovery & rehabilitation",
    body: "Controlled, low-impact strength work designed to restore joint mobility and rebuild confidence after setbacks.",
    image: media["gym-3"],
    meta: "Mobility and corrective work",
  },
  {
    title: "Spinning & cardio class",
    body: "High-output spin and interval sessions built to raise cardiovascular endurance and daily stamina.",
    image: media["gym-8"],
    meta: "Group stamina and intervals",
  },
  {
    title: "Children & youth fitness",
    body: "Coach-supervised movement, coordination, and athletic strength foundations built safely for younger lifters.",
    image: media["welcome"],
    meta: "Youth athleticism",
  },
];

export const SERVICES = [
  {
    icon: "heart",
    title: "Cardio training",
    body: "Build endurance and burn calories on commercial treadmills, ellipticals, spin bikes, and rowing stations.",
  },
  {
    icon: "dumbbell",
    title: "Strength & weights",
    body: "Add lean muscle and functional power across free weights, squat racks, cables, and pin-loaded machines.",
  },
  {
    icon: "users",
    title: "Group fitness classes",
    body: "Train alongside others in high-energy Zumba, mobility, and interval conditioning sessions.",
  },
  {
    icon: "target",
    title: "One-on-one coaching",
    body: "Follow a tailored program with a certified Lakzee coach guiding reps, recovery, and nutrition.",
  },
] as const;

export type TransformationCategory = "men" | "women";
export type TransformationMode = "online";

export const TRANSFORMATIONS: {
  id: string;
  name: string;
  category: TransformationCategory;
  mode: TransformationMode;
  note: string;
  before: string;
  after: string;
}[] = [
  {
    id: "f1",
    name: "Women's online coaching",
    category: "women",
    mode: "online",
    note: "85 kg down to 64 kg",
    before: media["f1-before"],
    after: media["f1-after"],
  },
  {
    id: "f2",
    name: "Women's fat-loss block",
    category: "women",
    mode: "online",
    note: "Structured weight loss plan",
    before: media["f2-before"],
    after: media["f2-after"],
  },
  {
    id: "f3",
    name: "Nutrition & strength",
    category: "women",
    mode: "online",
    note: "Guided nutrition & training",
    before: media["f3-before"],
    after: media["f3-after"],
  },
  {
    id: "m1",
    name: "Body recomposition",
    category: "men",
    mode: "online",
    note: "Fat loss & lean muscle retention",
    before: media["m1-before"],
    after: media["m1-after"],
  },
  {
    id: "m2",
    name: "120-day coaching block",
    category: "men",
    mode: "online",
    note: "Day 1 to day 120",
    before: media["m2-before"],
    after: media["m2-after"],
  },
  {
    id: "m3",
    name: "Four-month conditioning",
    category: "men",
    mode: "online",
    note: "Month 1 to month 4",
    before: media["m3-before"],
    after: media["m3-after"],
  },
  {
    id: "m4",
    name: "60-day cut",
    category: "men",
    mode: "online",
    note: "60 days, 90 kg down to 79 kg",
    before: media["m4-before"],
    after: media["m4-after"],
  },
  {
    id: "m5",
    name: "Lean-out coaching",
    category: "men",
    mode: "online",
    note: "Waist reduction & muscle definition",
    before: media["m5-before"],
    after: media["m5-after"],
  },
];

export const TRAINERS = [
  {
    name: "Bhuvana",
    role: "Women's fitness coach",
    bio: "Guides women through strength foundations, form confidence, and sustainable routines.",
    specialization: "Strength foundations, women's training",
    image: media["trainer-bhuvana"],
  },
  {
    name: "Sakthi",
    role: "Founder & head coach",
    bio: "Leads individualized programming and long-term body transformation across the studio.",
    specialization: "Personalized programming, physique",
    image: media["trainer-sakthi"],
  },
  {
    name: "Vijay",
    role: "Physique & competition coach",
    bio: "Competitive stage athlete coaching contest prep, conditioning peaks, and stage posing.",
    specialization: "Bodybuilding, contest prep",
    image: media["trainer-vijay"],
  },
  {
    name: "Dhanush",
    role: "Strength & conditioning coach",
    bio: "Drives progressive overload, metabolic circuits, and youth athletic fundamentals.",
    specialization: "Conditioning, youth fitness",
    image: media["trainer-dhanush"],
  },
];

export const WHY_CHOOSE = [
  "Welcoming training environment for beginners and experienced lifters",
  "Certified coaches supervising form and weekly progression",
  "Structured routines built around your schedule and body goals",
  "Full free weights, racks, cables, and resistance machines",
  "Commercial cardio equipment for endurance and fat-loss work",
  "Energizing group classes spanning spin, HIIT, yoga, and Zumba",
];

export const STATS = [
  { value: 5, suffix: "+", label: "Coaching certifications" },
  { value: 50, suffix: "+", label: "Completed challenges" },
];

export const MEMBERSHIPS = [
  {
    tier: "Basic",
    rateNote: "Studio rate on visit or call",
    summary: "Complete access to the gym floor on your own daily schedule.",
    features: [
      "Open gym floor access",
      "Full cardio line",
      "Free weights & machines",
      "Locker access",
    ],
    featured: false,
  },
  {
    tier: "Premium",
    rateNote: "Studio rate on visit or call",
    summary: "Structured programming plus group sessions for steady momentum.",
    features: [
      "Everything in Basic",
      "Group fitness classes",
      "Structured training plan",
      "Monthly progress review",
    ],
    featured: true,
  },
  {
    tier: "VIP",
    rateNote: "Studio rate on visit or call",
    summary:
      "Dedicated one-on-one coaching with full training and diet support.",
    features: [
      "Everything in Premium",
      "One-on-one personal training",
      "Personalized nutrition guidance",
      "Priority training slots",
    ],
    featured: false,
  },
];

export const GALLERY = [
  {
    src: media["gym-1"],
    alt: "Lakzee Fitness gym floor with dumbbells and machines",
  },
  { src: media["gym-2"], alt: "Strength training area with benches and racks" },
  { src: media["gym-3"], alt: "Cable machines and free weight zone" },
  {
    src: media["gym-4"],
    alt: "Treadmill and cardio equipment at Lakzee Fitness",
  },
  {
    src: media["gym-5"],
    alt: "Weight benches and rubber flooring in the studio",
  },
  { src: media["gym-6"], alt: "Treadmill row inside the gym" },
  { src: media["gym-8"], alt: "Spin bikes for cardio classes" },
  { src: media["gym-9"], alt: "Functional training equipment" },
  { src: media["welcome"], alt: "Two members training with a medicine ball" },
  { src: media["rope"], alt: "Athlete training with battle ropes" },
  {
    src: media["comp-1"],
    alt: "Lakzee athlete posing at a bodybuilding stage",
  },
  { src: media["comp-2"], alt: "Athlete flexing during a physique session" },
  { src: media["comp-3"], alt: "Conditioned physique of a Lakzee athlete" },
  { src: media["comp-4"], alt: "Athlete posing in the studio" },
  { src: media["comp-5"], alt: "Bodybuilding competition podium moment" },
  { src: media["comp-6"], alt: "Stage physique at a bodybuilding contest" },
  { src: media["gym-11"], alt: "Members and trainers at Lakzee Fitness" },
  { src: media["gym-7"], alt: "Resistance machine in the strength zone" },
  { src: media["gym-10"], alt: "Member training on the gym floor" },
  { src: media["gym-12"], alt: "Trainer on the Lakzee Fitness gym floor" },
];

export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BRAND.domain}/#website`,
      url: `${BRAND.domain}/`,
      name: `${BRAND.name} Studio`,
      description:
        "Lakzee Fitness Studio in Kunjandiyur, Mettur Dam — coached strength training, weight loss, physique prep, online coaching, and gym memberships.",
      inLanguage: "en",
      publisher: { "@id": `${BRAND.domain}/#studio` },
    },
    {
      "@type": "HealthClub",
      "@id": `${BRAND.domain}/#studio`,
      name: `${BRAND.name} Studio`,
      alternateName: BRAND.name,
      slogan: BRAND.tagline,
      description:
        "Personalised strength training, fat loss coaching, competition physique preparation, and transformation guidance in Kunjandiyur, Mettur Dam.",
      url: `${BRAND.domain}/`,
      image: {
        "@type": "ImageObject",
        url: `${BRAND.domain}/og-image.jpg`,
        width: 1920,
        height: 1088,
      },
      logo: {
        "@type": "ImageObject",
        url: `${BRAND.domain}/favicon.png`,
        width: 637,
        height: 391,
      },
      email: BRAND.email,
      telephone: BRAND.phones.map(
        (num) => `+91-${num.slice(0, 5)}-${num.slice(5)}`,
      ),
      founder: {
        "@type": "Person",
        name: BRAND.founder,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${BRAND.address[0]}, ${BRAND.address[1]}, ${BRAND.address[2]}`,
        addressLocality: "Mettur Dam",
        addressRegion: "Tamil Nadu",
        postalCode: "636403",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.819472,
        longitude: 77.861222,
      },
      hasMap: `https://maps.google.com/?q=${encodeURIComponent(BRAND.mapsQuery)}`,
      areaServed: [
        { "@type": "City", name: "Mettur Dam" },
        { "@type": "AdministrativeArea", name: "Salem" },
      ],
      sameAs: [BRAND.instagramUrl],
    },
    {
      "@type": "WebPage",
      "@id": `${BRAND.domain}/#webpage`,
      url: `${BRAND.domain}/`,
      name: "Lakzee Fitness Studio | Gym & Personal Training, Mettur Dam",
      isPartOf: { "@id": `${BRAND.domain}/#website` },
      about: { "@id": `${BRAND.domain}/#studio` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${BRAND.domain}/og-image.jpg`,
        width: 1920,
        height: 1088,
      },
      inLanguage: "en",
    },
  ],
};
