import { SITE_URL } from "@/shared/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SAME_AS = [
  "https://github.com/WaqasZafar9",
  "https://www.linkedin.com/in/m-waqas-zafar",
  "https://x.com/m_waqaszafar",
  "https://waqaszafar01.medium.com",
  "https://orcid.org/0009-0000-5849-7038",
];

export const KNOWS_ABOUT = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "React Native",
  "Flutter",
  "REST APIs",
  "Supabase",
  "MongoDB",
  "Strapi CMS",
  "Technical SEO",
  "Full-stack web development",
  "Cross-platform mobile development",
];

export const PERSON_SCHEMA = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Waqas Zafar",
  alternateName: ["M. Waqas Zafar", "Muhammad Waqas Zafar"],
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  jobTitle: "Associate Software Engineer",
  description:
    "Software engineer in Lahore, Pakistan, building web and mobile products with React, Next.js, Node.js and React Native.",
  worksFor: { "@type": "Organization", name: "Lab 23 Technology" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Riphah International University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  knowsAbout: KNOWS_ABOUT,
  sameAs: SAME_AS,
};

export const FAQ_ITEMS = [
  {
    q: "Who is Waqas Zafar?",
    a: "Waqas Zafar is a software engineer based in Lahore, Pakistan. He is an Associate Software Engineer at Lab 23 Technology, where he builds web and mobile products end to end, and he holds a BS in Computer Science from Riphah International University.",
  },
  {
    q: "What does Waqas Zafar build?",
    a: "Full-stack web applications with React, Next.js and Node.js, cross-platform mobile apps with React Native and Flutter, REST APIs, CMS-driven marketing sites, and technical SEO for client websites.",
  },
  {
    q: "Which technologies does Waqas Zafar work with?",
    a: "React, Next.js, TypeScript, JavaScript, Node.js, Express, Tailwind CSS, Redux, React Native, Flutter, Supabase, PostgreSQL, MongoDB, Firebase, Strapi, Webflow, WordPress and Stripe.",
  },
  {
    q: "Which projects has Waqas Zafar shipped?",
    a: "Zanderio AI (an AI sales agent for online stores), Lynx Systems (a B2B invoicing SaaS), Lahoriya, Max Retirement, Guest Pass, Cooksbook, Rivendell Tech and Logitech Energy, among others. Every project has its own case study page.",
  },
  {
    q: "Is Waqas Zafar available for freelance or full-time work?",
    a: "Yes. He is open to freelance work, collaborations and full-time opportunities. The fastest way to reach him is the contact page or a 30-minute call booked at cal.com/m-waqas-zafar/30min.",
  },
  {
    q: "Where did Waqas Zafar study?",
    a: "He completed a BS in Computer Science at Riphah International University, Lahore, from October 2021 to July 2025, after FSc Pre-Engineering at Punjab Group of Colleges.",
  },
];
