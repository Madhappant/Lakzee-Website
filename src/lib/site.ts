import { media } from "@/lib/media";

export const BRAND = {
  domain: "https://lakzeefitness.com",
  name: "LAKZEE FITNESS",
  tagline: "Fitness friend forever",
  founder: "Sakthi Vel",
  email: "zeroonefitness@gmail.com",
  instagram: "@gym_lakzee_fitness_studio",
  instagramUrl: "https://instagram.com/gym_lakzee_fitness_studio",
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
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Services", href: "#services" },
  { label: "Transformations", href: "#transformations" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export const MISSION = [
  {
    title: "Personalized Training",
    body: "Top-notch fitness training and resources tailored to individual needs and goals.",
  },
  {
    title: "Supportive Community",
    body: "A motivating community that fosters growth, accountability and long-term success.",
  },
  {
    title: "Health & Mental Wellness",
    body: "Promoting physical health, mental wellness and a sustainable lifestyle for all.",
  },
  {
    title: "Modern Fitness Techniques",
    body: "Leveraging the latest fitness technologies and techniques to ensure optimal results.",
  },
];

export const WHAT_SETS_US_APART = [
  {
    title: "State-of-the-art equipment",
    body: "Cutting-edge machines, free weights and advanced workout tools to support every member's journey.",
    image: media["gym-1"],
  },
  {
    title: "Certified personal trainers",
    body: "Highly skilled trainers delivering customized routines built around your unique needs.",
    image: media["cerft"],
  },
  {
    title: "Innovative programs",
    body: "Stay ahead of the curve with access to the latest fitness trends, classes and techniques.",
    image: media["gym-9"],
  },
];

export const PROGRAMS = [
  {
    title: "Structured Weight Loss",
    body: "Progressive fat-loss blocks combining strength, conditioning and diet discipline — tracked week by week.",
    image: media["gym-6"],
    meta: "Fat loss · Conditioning",
  },
  {
    title: "Recovery & Rehabilitation",
    body: "Low-impact, corrective training that rebuilds mobility and confidence after injury or long layoffs.",
    image: media["gym-7"],
    meta: "Mobility · Corrective",
  },
  {
    title: "Spinning & Cardio Class",
    body: "High-energy spin and cardio sessions that build engine, stamina and relentless work capacity.",
    image: media["gym-8"],
    meta: "Endurance · Group",
  },
  {
    title: "Children & Youth Fitness",
    body: "Coach-led movement, athleticism and strength foundations designed for young bodies.",
    image: media["gym-10"],
    meta: "Athleticism · Coached",
  },
];

export const SERVICES = [
  {
    icon: "heart",
    title: "Cardio Training",
    body: "Boost stamina and burn calories on state-of-the-art treadmills, ellipticals and rowing machines.",
  },
  {
    icon: "dumbbell",
    title: "Strength & Weight Training",
    body: "Build muscle and endurance with free weights, resistance machines and functional training zones.",
  },
  {
    icon: "users",
    title: "Group Fitness Classes",
    body: "Stay motivated with fun, energizing group workouts like Zumba, yoga and HIIT sessions.",
  },
  {
    icon: "target",
    title: "Personalized Training",
    body: "Work one-on-one with certified personal trainers on a fitness plan tailored just for you.",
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
    name: "Online Client",
    category: "women",
    mode: "online",
    note: "Before 85kg → After 64kg",
    before: media["f1-before"],
    after: media["f1-after"],
  },
  {
    id: "f2",
    name: "Online Client",
    category: "women",
    mode: "online",
    note: "Structured weight loss plan",
    before: media["f2-before"],
    after: media["f2-after"],
  },
  {
    id: "f3",
    name: "Online Client",
    category: "women",
    mode: "online",
    note: "Guided nutrition & training",
    before: media["f3-before"],
    after: media["f3-after"],
  },
  {
    id: "m1",
    name: "Online Client",
    category: "men",
    mode: "online",
    note: "Fat loss & recomposition",
    before: media["m1-before"],
    after: media["m1-after"],
  },
  {
    id: "m2",
    name: "Online Client",
    category: "men",
    mode: "online",
    note: "Day 1 → Day 120",
    before: media["m2-before"],
    after: media["m2-after"],
  },
  {
    id: "m3",
    name: "Online Client",
    category: "men",
    mode: "online",
    note: "Month 1 → Month 4",
    before: media["m3-before"],
    after: media["m3-after"],
  },
  {
    id: "m4",
    name: "Online Client",
    category: "men",
    mode: "online",
    note: "60 days · 90kg → 79kg",
    before: media["m4-before"],
    after: media["m4-after"],
  },
  {
    id: "m5",
    name: "Online Client",
    category: "men",
    mode: "online",
    note: "Lean-out transformation",
    before: media["m5-before"],
    after: media["m5-after"],
  }
];

export const TRAINERS = [
  {
    name: "Bhuvana",
    role: "Women's Fitness Coach",
    bio: "Guides women through strength foundations and confident, sustainable training.",
    specialization: "Strength foundations · Women's training",
    image: media["trainer-bhuvana"],
  },
  {
    name: "Sakthi",
    role: "Founder & Head Coach",
    bio: "Builds the personalized programming and discipline behind every Lakzee transformation.",
    specialization: "Personalized programming · Physique",
    image: media["trainer-sakthi"],
  },
  {
    name: "Vijay",
    role: "Physique & Competition Coach",
    bio: "Competitive stage athlete coaching contest prep, conditioning and posing.",
    specialization: "Bodybuilding · Contest prep",
    image: media["trainer-vijay"],
  },
  {
    name: "Dhanush",
    role: "Strength & Conditioning Coach",
    bio: "Drives strength progression, conditioning circuits and youth athleticism.",
    specialization: "Conditioning · Youth fitness",
    image: media["trainer-dhanush"],
  },
];

export const WHY_CHOOSE = [
  "Welcoming, motivating environment for every fitness level",
  "Certified expert trainers guiding every step",
  "Personalized guidance built around your goals",
  "Free weights, resistance machines and strength zones",
  "State-of-the-art cardio equipment",
  "Group fitness from yoga to high-intensity intervals",
  "A transformation-focused coaching approach",
];

export const STATS = [
  { value: 5, suffix: "+", label: "Certificates we hold" },
  { value: 50, suffix: "+", label: "Completed challenges" },
];

export const MEMBERSHIPS = [
  {
    tier: "Basic",
    price: "$--",
    period: "/month",
    summary: "Full gym floor access to train on your own schedule.",
    features: [
      "Open gym floor access",
      "Cardio equipment",
      "Free weights & machines",
      "Locker access",
    ],
    featured: false,
  },
  {
    tier: "Premium",
    price: "$--",
    period: "/month",
    summary: "Coached programming plus group classes for faster progress.",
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
    price: "$--",
    period: "/month",
    summary: "One-on-one personal training with full accountability.",
    features: [
      "Everything in Premium",
      "One-on-one personal training",
      "Personalized nutrition guidance",
      "Priority scheduling",
    ],
    featured: false,
  },
];

export const GALLERY = [
  { src: media["gym-1"], alt: "Lakzee Fitness gym floor with dumbbells and machines" },
  { src: media["gym-2"], alt: "Strength training area with benches and racks" },
  { src: media["gym-3"], alt: "Cable machines and free weight zone" },
  { src: media["gym-4"], alt: "Treadmill and cardio equipment at Lakzee Fitness" },
  { src: media["gym-5"], alt: "Weight benches and rubber flooring in the studio" },
  { src: media["gym-6"], alt: "Treadmill row inside the gym" },
  { src: media["gym-7"], alt: "Resistance machine in the strength zone" },
  { src: media["gym-8"], alt: "Spin bikes for cardio classes" },
  { src: media["gym-9"], alt: "Functional training equipment" },
  { src: media["gym-10"], alt: "Member training on the gym floor" },
  { src: media["gym-11"], alt: "Members and trainers at Lakzee Fitness" },
  { src: media["gym-12"], alt: "Trainer on the Lakzee Fitness gym floor" },
  { src: media["comp-1"], alt: "Lakzee athlete posing at a bodybuilding stage" },
  { src: media["comp-2"], alt: "Athlete flexing during a physique session" },
  { src: media["comp-3"], alt: "Conditioned physique of a Lakzee athlete" },
  { src: media["comp-4"], alt: "Athlete posing in the studio" },
  { src: media["comp-5"], alt: "Bodybuilding competition podium moment" },
  { src: media["comp-6"], alt: "Stage physique at a bodybuilding contest" },
  { src: media["welcome"], alt: "Two members training with a medicine ball" },
  { src: media["rope"], alt: "Athlete training with battle ropes" },
];
export const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Lakzee Fitness Studio",
  slogan: BRAND.tagline,
  email: BRAND.email,
  telephone: BRAND.phones,
  address: {
    "@type": "PostalAddress",
    streetAddress: BRAND.address[0],
    addressLocality: "Mettur Dam",
    addressRegion: "Tamil Nadu",
    postalCode: "636403",
    addressCountry: "IN",
  },
  sameAs: [BRAND.instagramUrl],
};
