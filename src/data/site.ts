/**
 * HIKADO — single source of truth for site content.
 *
 * Everything a dojo administrator is likely to change lives here.
 * Values marked PLACEHOLDER must be replaced with verified information
 * before this site is published as the official HIKADO website.
 */

export type NavItem = { label: string; href: string };

export type DisplayHeadline = {
  lead: string;
  accent: string;
};

export type Value = {
  kanji: string;
  name: string;
  description: string;
};

export type Program = {
  id: string;
  name: string;
  meta: string;
  description: string;
  details: string[];
  image: string;
  alt: string;
};

export type Reason = {
  name: string;
  description: string;
};

export type Activity = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
};

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  aspect: string;
};

export const site = {
  name: "HIKADO",
  fullName: "Hikari Karate Dojo",
  kanji: "光道",
  kanjiReading: "hikari no michi",
  tagline: "More than karate.",
  description:
    "A karate dojo built on discipline, respect and self-development — for children, young people and adults who want to grow through practice.",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Activities", href: "#activities" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  /** PLACEHOLDER — replace every value with the dojo's official details. */
  contact: {
    headline: { lead: "Come train", accent: "with us." },
    intro:
      "Whether you are completely new to karate or returning to practice, the first step is a conversation. Send a message and the dojo will confirm class times, eligibility and what to bring.",
    note: "Contact details, address and social links are placeholders — replace them with HIKADO's verified information.",
    image: "/images/about-hall.webp",
    imageAlt:
      "A karate student kneeling on the wooden floor of a traditional dojo",
    addressLines: [
      "Add the dojo's official street address",
      "City · Province · Postal code",
    ],
    mapLabel: "Open location in Google Maps",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Hikari+Karate+Dojo",
    whatsappDisplay: "+00 0000 0000",
    whatsappHref: "https://wa.me/",
    email: "hello@hikado.example",
    emailHref: "mailto:hello@hikado.example",
    instagramHandle: "@your-dojo",
    instagramHref: "https://www.instagram.com/",
  },

  hero: {
    headline: ["Discipline", "Strength", "Character"],
    subheadline:
      "More than karate. A journey of discipline, respect and self-development — built one practice at a time.",
    primaryCta: { label: "Join Our Dojo", href: "#contact" },
    secondaryCta: { label: "Discover HIKADO", href: "#about" },
    image: "/images/hero.webp",
    imageAlt:
      "Two karateka facing each other in a sunlit dojo, their shadows crossing the floor",
  },

  about: {
    headline: { lead: "More than", accent: "karate." },
    intro:
      "HIKADO — Hikari Karate Dojo — is a place to learn karate properly: with patience, precision and respect for the person behind the technique.",
    body: [
      "We teach karate as it was meant to be carried: a discipline of body and character. Students learn to stand correctly, move with intention and meet difficulty with calm.",
      "A dojo is not a factory for belts. It is a room where people grow — in confidence, in composure and in the quiet knowledge that they can do hard things.",
    ],
    vision:
      "A dojo where every student leaves stronger in body and steadier in character.",
    mission:
      "To teach karate with clarity, care and high standards — and to make the dojo a place where honest effort is respected.",
    record: [
      { label: "Founded", value: "Add founding year" },
      { label: "Location", value: "Add official address" },
      { label: "Instructor", value: "Add instructor profiles" },
      { label: "Affiliation", value: "Add style or federation" },
    ],
    image: "/images/about-hall.webp",
    imageAlt:
      "A karate student kneeling on the wooden floor of a traditional dojo beneath a calligraphy scroll",
    imageSecondary: "/images/gallery-training.webp",
    imageSecondaryAlt:
      "A line of karate students in white gi practicing together in black and white",
  },

  values: [
    {
      kanji: "律",
      name: "Discipline",
      description: "Arrive, repeat, improve. The practice begins with showing up.",
    },
    {
      kanji: "礼",
      name: "Respect",
      description: "For the art, the instructor, the partner and the self.",
    },
    {
      kanji: "勇",
      name: "Courage",
      description: "To try, to fail in front of others and to try again.",
    },
    {
      kanji: "忍",
      name: "Perseverance",
      description: "Progress is earned slowly. We stay with the work.",
    },
    {
      kanji: "制",
      name: "Self-Control",
      description: "Strength held with care is stronger than strength released.",
    },
  ] satisfies Value[],

  philosophy: {
    headline: { lead: "The way of karate is the", accent: "way of life." },
    statement: "The way of karate is the way of life.",
    body: "Karate is not only a method of fighting. It is a practice of attention — a way to learn how you stand, how you breathe, how you respond when something is difficult. The techniques matter. The person they shape matters more.",
    principles: [
      {
        kanji: "礼",
        title: "Begin and end with respect",
        text: "Rei opens and closes every practice. It is not ceremony; it is the habit of recognizing another person.",
      },
      {
        kanji: "制",
        title: "Power is nothing without control",
        text: "A strike is measured by what it is asked to do — and by what it is deliberately held back from doing.",
      },
      {
        kanji: "己",
        title: "The opponent is the self",
        text: "The real work is internal: patience, focus and the honesty to correct what is weak.",
      },
    ],
    image: "/images/philosophy.webp",
    imageAlt:
      "A row of karateka kneeling in meditation before training, photographed in soft daylight",
  },

  programs: {
    headline: { lead: "Five paths.", accent: "One standard." },
    intro:
      "Every program rests on the same foundation: correct basics, honest effort and respect for training partners. Choose the path that meets you where you are.",
    note: "Exact schedules, eligibility and fees are confirmed directly by the dojo.",
    items: [
      {
        id: "kids",
        name: "Kids Karate",
        meta: "Children · Beginner friendly",
        description:
          "A patient, structured introduction to karate that builds coordination, confidence and the habit of listening well.",
        details: [
          "Fundamental stances, blocks, strikes and kicks",
          "Age-appropriate partner work and games",
          "Dojo etiquette, focus and respect",
        ],
        image: "/images/program-kids.webp",
        alt: "A young karate student in a white gi and green belt practicing a stance",
      },
      {
        id: "beginner",
        name: "Beginner Class",
        meta: "New students · White belt",
        description:
          "Start from the beginning. Learn the language of the dojo, the first kata and the confidence that comes from good fundamentals.",
        details: [
          "Kihon: the core techniques, taught slowly",
          "First kata and basic combinations",
          "Safe falling, distance and partner awareness",
        ],
        image: "/images/program-beginner.webp",
        alt: "Two karate students in white gi and colored belts training together",
      },
      {
        id: "intermediate",
        name: "Intermediate Class",
        meta: "Color belts · Graded students",
        description:
          "Sharpen technique and begin to connect it. More demanding kata, controlled kumite and a closer reading of your own movement.",
        details: [
          "Progressive kata study",
          "Controlled kumite and timing drills",
          "Strength, mobility and conditioning",
        ],
        image: "/images/program-intermediate.webp",
        alt: "Two senior karate students sparring on a red and yellow mat",
      },
      {
        id: "advanced",
        name: "Advanced Training",
        meta: "Senior grades · Advanced practice",
        description:
          "For students ready to take ownership of their practice: precision, pressure, conditioning and the details that separate good from true.",
        details: [
          "Advanced kata and bunkai",
          "Free and semi-free kumite",
          "Technical review and personal training targets",
        ],
        image: "/images/gallery-kick.webp",
        alt: "Close-up of a karateka in a black gi performing a controlled kick",
      },
      {
        id: "competition",
        name: "Competition Preparation",
        meta: "Kata & kumite · Competition track",
        description:
          "Structured preparation for students who choose to test their training in competition — with the dojo behind them at every step.",
        details: [
          "Competition kata refinement",
          "Kumite tactics and match conditioning",
          "Rules, preparation and recovery habits",
        ],
        image: "/images/program-competition.webp",
        alt: "Two karate athletes competing in a black and white tournament photograph",
      },
    ] satisfies Program[],
  },

  why: {
    headline: { lead: "The work", accent: "changes you." },
    intro:
      "A dojo is judged by more than its techniques. It is judged by how its students carry themselves when they leave the floor.",
    ctaLabel: "Start training",
    words: ["Discipline", "Respect", "Courage", "Perseverance", "Self-Control"],
  },

  reasons: [
    {
      name: "Character Development",
      description:
        "Training asks for patience, humility and honesty. Those habits travel far beyond the dojo floor.",
    },
    {
      name: "Discipline & Respect",
      description:
        "Clear expectations and consistent etiquette create an environment where effort is safe and standards are shared.",
    },
    {
      name: "Physical Fitness",
      description:
        "Strength, mobility, balance and cardio built through movement that has a purpose, not repetition for its own sake.",
    },
    {
      name: "Confidence Building",
      description:
        "Confidence comes from evidence. Students earn it by learning to do difficult things with composure.",
    },
    {
      name: "Technical Development",
      description:
        "Basics are revisited at every level. Precision is a practice, not a stage you pass through once.",
    },
    {
      name: "Supportive Environment",
      description:
        "Senior students help newer ones. Progress is celebrated, and no one is left to figure it out alone.",
    },
  ] satisfies Reason[],

  activities: {
    headline: { lead: "The dojo", accent: "in motion." },
    intro:
      "The dojo lives in its daily practice and in the moments the wider community sees: gradings, competitions, seminars and the work we do together.",
    achievementNote:
      "Verified competition results, gradings and dojo milestones will be published here once confirmed by HIKADO. No achievements have been invented for this website.",
    items: [
      {
        id: "training",
        title: "Regular Training",
        category: "The daily work",
        description:
          "Kihon, kata and kumite form the rhythm of the dojo week. Repetition is not the opposite of progress — it is how progress is made.",
        image: "/images/gallery-training.webp",
        alt: "Karate students training in a line during a class",
        featured: true,
      },
      {
        id: "examination",
        title: "Karate Examination",
        category: "Grading & progression",
        description:
          "Gradings are a chance to show the work, not a shortcut to a new color. Students are assessed on technique, attitude and understanding.",
        image: "/images/activity-exam.webp",
        alt: "A karate instructor standing before students in a dojo",
      },
      {
        id: "championship",
        title: "Championship",
        category: "Competition",
        description:
          "Competition is optional and always prepared for. Athletes learn to perform under pressure and to represent the dojo with grace, win or lose.",
        image: "/images/program-competition.webp",
        alt: "Two karate athletes competing at a tournament",
      },
      {
        id: "seminar",
        title: "Seminar & Workshop",
        category: "Learning beyond the floor",
        description:
          "Guest sessions and focused workshops widen the students' understanding of kata, kumite, history and the responsibilities of practice.",
        image: "/images/about-hall.webp",
        alt: "A traditional dojo interior with a calligraphy scroll on the wall",
      },
      {
        id: "community",
        title: "Community Activities",
        category: "Dojo & neighborhood",
        description:
          "Demonstrations, open sessions and community events share karate with the people around us and strengthen the dojo's place in its community.",
        image: "/images/activity-community.webp",
        alt: "Karate students performing a board-breaking demonstration outdoors",
      },
    ] satisfies Activity[],
  },

  gallery: {
    headline: { lead: "Inside", accent: "the dojo." },
    intro:
      "Frames from training, gradings and the life of the dojo. Open any image to look closer.",
    note: "Placeholder archive — replace with dojo photography",
    items: [
      {
        src: "/images/gallery-focus.webp",
        alt: "Two young karate students facing each other during practice",
        caption: "Focus, before movement",
        tag: "Training",
        aspect: "aspect-[4/5]",
      },
      {
        src: "/images/program-competition.webp",
        alt: "Two karate athletes competing in a tournament",
        caption: "The edge of competition",
        tag: "Championship",
        aspect: "aspect-[3/2]",
      },
      {
        src: "/images/gallery-training.webp",
        alt: "A large karate class training in unison",
        caption: "One line, one breath",
        tag: "Regular training",
        aspect: "aspect-[4/5]",
      },
      {
        src: "/images/hero.webp",
        alt: "Two karateka training in a room crossed by window light",
        caption: "The room teaches too",
        tag: "Dojo",
        aspect: "aspect-[3/2]",
      },
      {
        src: "/images/program-kids.webp",
        alt: "A young karate student practicing a technique in a gymnasium",
        caption: "The first hundred lessons",
        tag: "Kids",
        aspect: "aspect-[4/5]",
      },
      {
        src: "/images/philosophy.webp",
        alt: "A row of karateka kneeling in meditation",
        caption: "Stillness before the work",
        tag: "Kata",
        aspect: "aspect-[3/2]",
      },
      {
        src: "/images/gallery-kick.webp",
        alt: "A karateka in a black gi executing a controlled kick",
        caption: "Control at speed",
        tag: "Technique",
        aspect: "aspect-[4/5]",
      },
      {
        src: "/images/activity-community.webp",
        alt: "Karate students giving a board-breaking demonstration in public",
        caption: "Karate in the open",
        tag: "Community",
        aspect: "aspect-[3/2]",
      },
      {
        src: "/images/activity-exam.webp",
        alt: "An instructor facing two students in a dojo with large windows",
        caption: "The line of transmission",
        tag: "Instruction",
        aspect: "aspect-[4/5]",
      },
      {
        src: "/images/about-hall.webp",
        alt: "A student kneeling on the wooden floor of a traditional dojo",
        caption: "Rei: where practice begins",
        tag: "Etiquette",
        aspect: "aspect-[3/2]",
      },
      {
        src: "/images/gallery-match.webp",
        alt: "A black and white photograph of a karate match",
        caption: "Under the lights",
        tag: "Championship",
        aspect: "aspect-[4/5]",
      },
    ] satisfies GalleryItem[],
  },

  cta: {
    headline: { lead: "Your journey", accent: "starts here." },
    body: "Take the first step toward discipline, confidence and excellence. Become part of the HIKADO family.",
    primary: { label: "Join HIKADO", href: "#contact" },
    secondary: { label: "Explore Programs", href: "#programs" },
    image: "/images/gallery-match.webp",
  },

  footer: {
    description:
      "Hikari Karate Dojo. A practice of body, mind and character — open to those ready to begin.",
    legal: "© {year} HIKADO — Hikari Karate Dojo. All rights reserved.",
  },
};

export type SiteContent = typeof site;

export type EditableSiteContent = Pick<
  SiteContent,
  | "hero"
  | "about"
  | "values"
  | "philosophy"
  | "programs"
  | "why"
  | "reasons"
  | "activities"
  | "gallery"
  | "cta"
  | "contact"
  | "footer"
>;

export function editableContent(content: SiteContent): EditableSiteContent {
  return {
    hero: content.hero,
    about: content.about,
    values: content.values,
    philosophy: content.philosophy,
    programs: content.programs,
    why: content.why,
    reasons: content.reasons,
    activities: content.activities,
    gallery: content.gallery,
    cta: content.cta,
    contact: content.contact,
    footer: content.footer,
  };
}

export const navItems = site.nav;
