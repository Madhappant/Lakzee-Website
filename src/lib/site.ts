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
        "Lakzee Fitness Studio in Kunjandiyur, Mettur Dam: coached strength training, weight loss, physique prep, online coaching, and gym memberships.",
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

export interface ProgramDetail {
  slug: string;
  title: string;
  meta: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
  directAnswer: string;
  image: string;
  goalOption: string;
  leadCoachName: string;
  recommendedTier: string;
  focusPoints: string[];
  transformationIds: string[];
  faqs: { question: string; answer: string }[];
}

export const PROGRAM_DETAILS: ProgramDetail[] = [
  {
    slug: "structured-weight-loss",
    title: "Structured weight loss",
    meta: "Fat loss and conditioning",
    seoTitle: "Weight Loss Gym Program in Mettur Dam",
    seoDescription:
      "Structured weight loss training at Lakzee Fitness Studio, Kunjandiyur, Mettur Dam: resistance workouts, cardio conditioning, and weekly nutrition accountability.",
    body: "Progressive fat-loss blocks pairing resistance training, conditioning work, and clear weekly nutrition accountability.",
    directAnswer:
      "Lakzee Fitness Studio runs progressive fat-loss blocks in Kunjandiyur, Mettur Dam combining resistance training, metabolic conditioning, and weekly nutrition accountability. Rather than crash dieting, coaches track bodyweight, measurements, and lifting progression across multi-week blocks for both studio members and online clients.",
    image: media["gym-6"],
    goalOption: "Weight Loss",
    leadCoachName: "Sakthi",
    recommendedTier: "Premium",
    focusPoints: [
      "Resistance sessions across free weights, machines, and racks to preserve lean muscle during a calorie deficit",
      "Progressive cardio conditioning on treadmills, spin bikes, battle ropes, and rowing stations",
      "Practical weekly nutrition check-ins aligned with sustainable Indian everyday eating",
      "Structured onboarding suitable for complete beginners as well as returning lifters",
    ],
    transformationIds: ["f1", "f2", "m4", "m5"],
    faqs: [
      {
        question:
          "How is weight loss coached at Lakzee Fitness Studio in Mettur Dam?",
        answer:
          "Weight loss coaching at Lakzee pairs strength sessions with progressive cardio work and weekly check-ins led by head coach Sakthi Vel and the floor team. Workouts scale to your starting fitness level so fat loss happens alongside measurable strength retention.",
      },
      {
        question:
          "Can I follow the weight loss program online if I live outside Mettur Dam?",
        answer:
          "Yes. Lakzee Fitness runs remote online weight-loss blocks with documented client results ranging from 60-day cuts (90 kg down to 79 kg) to longer fat-loss blocks (85 kg down to 64 kg). Visit or message the studio desk to select your format.",
      },
    ],
  },
  {
    slug: "womens-fitness",
    title: "Women's strength & conditioning",
    meta: "Coached women's routines",
    seoTitle: "Women's Gym & Personal Training in Mettur Dam",
    seoDescription:
      "Women's strength foundations, form coaching, and fat-loss routines with coach Bhuvana at Lakzee Fitness Studio in Kunjandiyur, Mettur Dam.",
    body: "Supportive strength training, posture and form confidence, and sustainable routines guided by women's fitness coach Bhuvana.",
    directAnswer:
      "At Lakzee Fitness Studio in Kunjandiyur, Mettur Dam, coach Bhuvana guides women through foundational strength training, exercise form confidence, and sustainable nutrition routines. Programs support beginner women stepping onto a free-weight floor for the first time as well as online fat-loss coaching blocks.",
    image: media["gym-4"],
    goalOption: "Weight Loss",
    leadCoachName: "Bhuvana",
    recommendedTier: "Premium",
    focusPoints: [
      "Step-by-step technique instruction across dumbbells, cables, machines, and lower-body lifts",
      "Supportive, non-intimidating coaching culture tailored for first-time gym members",
      "Targeted fat loss and strength toning backed by documented women's transformation blocks",
      "Available both on the Kunjandiyur studio floor and via remote online coaching",
    ],
    transformationIds: ["f1", "f2", "f3"],
    faqs: [
      {
        question:
          "Does Lakzee Fitness have a dedicated women's fitness coach in Mettur Dam?",
        answer:
          "Yes. Coach Bhuvana leads women's fitness training at Lakzee Fitness Studio, focusing on strength foundations, form confidence, and practical nutrition routines tailored to sustainable everyday schedules.",
      },
      {
        question:
          "Is women's coaching beginner friendly if I have never lifted weights?",
        answer:
          "Yes. Every beginner starts with supervised form fundamentals, manageable machine and dumbbell progressions, and guided pacing so you build confidence safely across your first few weeks.",
      },
    ],
  },
  {
    slug: "physique-contest-prep",
    title: "Physique & competition prep",
    meta: "Hypertrophy & stage peaks",
    seoTitle: "Bodybuilding & Physique Coaching in Mettur Dam",
    seoDescription:
      "Competitive bodybuilding prep, hypertrophy programming, and stage conditioning with coach Vijay at Lakzee Fitness Studio, Mettur Dam.",
    body: "Structured hypertrophy splits, stage posing feedback, and peak-week conditioning led by competitive athlete Vijay.",
    directAnswer:
      "Physique and competition preparation at Lakzee Fitness Studio in Mettur Dam is coached by competitive stage athlete Vijay alongside head coach Sakthi Vel. Training covers targeted muscle hypertrophy, structured fat-loss phases, stage posing practice, and conditioning peaks using commercial free-weight and plate-loaded zones.",
    image: media["comp-1"],
    goalOption: "Muscle Gain",
    leadCoachName: "Vijay",
    recommendedTier: "VIP",
    focusPoints: [
      "Hypertrophy programming built around weak-point symmetry and progressive overload",
      "Full free-weight area, squat racks, cables, and pin/plate-loaded equipment on floor",
      "Competition stage posing practice and structured conditioning timelines",
      "1-on-1 VIP coaching option with priority studio slots and diet tracking",
    ],
    transformationIds: ["m1", "m2", "m3"],
    faqs: [
      {
        question:
          "Who coaches bodybuilding and contest preparation at Lakzee Fitness?",
        answer:
          "Competitive stage athlete Vijay leads physique and bodybuilding contest prep at Lakzee Fitness Studio, covering hypertrophy blocks, conditioning peaks, and stage posing alongside head coach Sakthi.",
      },
      {
        question:
          "Do I need competition experience to join hypertrophy training?",
        answer:
          "No. Structured muscle gain and body recomposition plans work for everyday lifters aiming to add lean mass as well as athletes preparing for local or state bodybuilding stages.",
      },
    ],
  },
  {
    slug: "recovery-rehabilitation",
    title: "Recovery & rehabilitation",
    meta: "Mobility and corrective work",
    seoTitle: "Recovery & Mobility Training in Mettur Dam",
    seoDescription:
      "Controlled, low-impact strength training and mobility coaching to restore movement confidence at Lakzee Fitness Studio, Mettur Dam.",
    body: "Controlled, low-impact strength work designed to restore joint mobility and rebuild confidence after setbacks.",
    directAnswer:
      "Recovery and rehabilitation training at Lakzee Fitness Studio uses controlled, low-impact resistance and mobility work to help Mettur Dam members rebuild joint stability and movement confidence after training layoffs or minor setbacks. Coached regressions match your pain-free range before adding external load.",
    image: media["gym-3"],
    goalOption: "General Fitness",
    leadCoachName: "Sakthi",
    recommendedTier: "VIP",
    focusPoints: [
      "Low-impact cable, machine, and bodyweight movements emphasizing joint alignment",
      "Gradual range-of-motion progression under direct floor supervision",
      "Balanced core, posterior chain, and postural strengthening around everyday movement patterns",
      "Personalized load pacing tailored to individual recovery timelines",
    ],
    transformationIds: [],
    faqs: [
      {
        question:
          "How does supervised recovery training differ from standard open gym access?",
        answer:
          "Standard open gym access leaves exercise selection up to you. Coached recovery work uses controlled tempos, machine and cable stability, and supervised progression tailored to your comfortable range of motion.",
      },
      {
        question:
          "Should I book a consultation before starting post-layoff strength training?",
        answer:
          "Yes. Reserve a pre-booking slot or call the studio desk (+91-90876-89926) so head coach Sakthi can review your movement background and schedule a supervised onboarding check.",
      },
    ],
  },
  {
    slug: "spinning-cardio",
    title: "Spinning & cardio class",
    meta: "Group stamina and intervals",
    seoTitle: "Spinning, HIIT & Cardio Classes in Mettur Dam",
    seoDescription:
      "Spin bikes, HIIT, Zumba, yoga, and commercial cardio conditioning classes at Lakzee Fitness Studio, Kunjandiyur, Mettur Dam.",
    body: "High-output spin and interval sessions built to raise cardiovascular endurance and daily stamina.",
    directAnswer:
      "Lakzee Fitness Studio offers group spinning, HIIT intervals, Zumba, and yoga sessions alongside commercial treadmills, ellipticals, spin bikes, and battle ropes in Kunjandiyur, Mettur Dam. Group formats keep intensity consistent while building aerobic endurance and energy levels.",
    image: media["gym-8"],
    goalOption: "General Fitness",
    leadCoachName: "Dhanush",
    recommendedTier: "Premium",
    focusPoints: [
      "Coach-paced indoor spinning sessions built around structured work-and-recovery intervals",
      "Group fitness lineup spanning HIIT circuits, Zumba, mobility, and yoga sessions",
      "Commercial treadmill, elliptical, battle rope, and rowing stations on the studio floor",
      "Included directly within the Premium and VIP membership tiers",
    ],
    transformationIds: [],
    faqs: [
      {
        question:
          "What group fitness classes are available at Lakzee Fitness Mettur Dam?",
        answer:
          "Lakzee Fitness runs energizing group training across indoor spinning, HIIT conditioning, yoga, mobility work, and Zumba alongside individual cardio equipment.",
      },
      {
        question:
          "Which membership plan includes spinning and group fitness classes?",
        answer:
          "The Premium and VIP membership plans include group fitness classes in addition to full gym floor and cardio equipment access.",
      },
    ],
  },
  {
    slug: "children-youth-fitness",
    title: "Children & youth fitness",
    meta: "Youth athleticism",
    seoTitle: "Youth Athletic & Fitness Training in Mettur Dam",
    seoDescription:
      "Coach-supervised movement skills, coordination, and age-appropriate athletic fundamentals for young athletes at Lakzee Fitness Studio, Mettur Dam.",
    body: "Coach-supervised movement, coordination, and athletic strength foundations built safely for younger lifters.",
    directAnswer:
      "Children and youth fitness at Lakzee Fitness Studio teaches proper movement mechanics, coordination, balance, and safe athletic strength under constant coach supervision led by Dhanush. Training develops general athleticism and lifelong movement habits rather than maximal barbell lifting.",
    image: media["welcome"],
    goalOption: "Beginner Fitness",
    leadCoachName: "Dhanush",
    recommendedTier: "Premium",
    focusPoints: [
      "Motor coordination, agility drills, balance, and medicine-ball fundamentals",
      "Strict form coaching with age-appropriate resistance and bodyweight progression",
      "Encouraging team-style atmosphere led by strength & conditioning coach Dhanush",
      "Focus on injury resilience, posture, and carryover for school sports",
    ],
    transformationIds: [],
    faqs: [
      {
        question:
          "How is strength training kept safe for children and teen beginners?",
        answer:
          "Youth sessions emphasize bodyweight mastery, movement quality, coordination, and light progressive resistance strictly under coach supervision with zero ego lifting.",
      },
      {
        question: "What goals does youth athletic training support?",
        answer:
          "It builds stamina, agility, posture, and foundational strength that carry over smoothly to school sports and healthy daily activity.",
      },
    ],
  },
];

export const STUDIO_FAQS: { question: string; answer: string }[] = [
  {
    question: "Where is Lakzee Fitness Studio located in Mettur Dam?",
    answer:
      "Lakzee Fitness Studio is on Salem Main Road, Opposite Bharat Petrol Bunk, in Kunjandiyur, Mettur Dam – 04, Tamil Nadu 636403. You can call +91-90876-89926 or +91-90875-20750 or reserve a pre-booking slot before walking in.",
  },
  {
    question: "What membership plans does Lakzee Fitness offer?",
    answer:
      "Lakzee offers three membership tiers: Basic (full open gym floor, cardio line, free weights, and lockers), Premium (adds group classes, structured training plan, and monthly progress review), and VIP (adds 1-on-1 personal training, nutrition guidance, and priority slots). Current rates are confirmed directly at the studio desk or by phone.",
  },
  {
    question: "Are personal trainers and female coaching available?",
    answer:
      "Yes. Head coach and founder Sakthi Vel leads individualized programming alongside women's fitness coach Bhuvana, physique and competition coach Vijay, and strength and conditioning coach Dhanush.",
  },
  {
    question:
      "Does Lakzee Fitness provide online weight loss and transformation coaching?",
    answer:
      "Yes. Alongside in-studio coaching in Mettur Dam, Lakzee provides remote online coaching blocks with structured training, nutrition check-ins, and measurable outcomes (documented client transformations include 85 kg down to 64 kg and 90 kg down to 79 kg over 60 days).",
  },
  {
    question: "Is Lakzee Fitness beginner friendly for first-time gym members?",
    answer:
      "Yes. Certified coaches supervise form and progression across every routine, helping complete beginners start safely with structured machine, dumbbell, and conditioning foundations.",
  },
];
