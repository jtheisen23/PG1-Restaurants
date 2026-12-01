/**
 * Single source of truth for all site content.
 *
 * Every string here was taken from the live pg1restaurants.com (Wix) site in
 * Nov 2026 unless marked NEEDS REVIEW. Swap this file for a CMS later without
 * touching components.
 */

export const company = {
  name: "PG1 Restaurants",
  shortName: "PG1",
  tagline: "Building exceptional brands by developing exceptional people.",
  founded: 2015,
  hq: {
    street: "410 East Water St.",
    suite: "Suite 888",
    city: "Charlottesville",
    state: "VA",
    zip: "22902",
  },
  email: "info@pg1restaurants.com",
  hrEmail: "hr@pg1restaurants.com",
  cateringEmail: "catering@pg1restaurants.com",
  // From the live "Apply Here" page.
  phone: "(434) 235-9754",
  phoneHref: "+14342359754",
  founders: 6,
  // Dom Lopes, Delvin Kyle, Tony Carter, Davie Wick.
  operatingPartners: 4,
  // Group-wide headline figures. Strings, since they carry the "+".
  restaurants: "70+",
  employees: "1,000+",
} as const;

/** The PG1 group mark. Black lettering, so it needs a dark-mode variant. */
export const pg1Logo = {
  src: "/logos/pg1.avif",
  darkSrc: "/logos/pg1-dark.png",
  width: 305,
  height: 139,
};

export const hqAddressLines = [
  company.hq.street,
  company.hq.suite,
  `${company.hq.city}, ${company.hq.state} ${company.hq.zip}`,
];

/** Verbatim from the live homepage. */
export const story = {
  heading: "A multi-concept restaurant group built on people.",
  body: [
    "PG1 Restaurants was founded in 2015 with a simple but powerful purpose: to build exceptional restaurant brands while developing exceptional people. What began with Jersey Mike’s Subs has grown into a multi-concept restaurant group, adding Dave’s Hot Chicken in 2025, then MÓGŪ Modern Chinese Kitchen and Dog Haus in 2026.",
    "More than anything, PG1 is committed to mentoring the next generation of restaurant leaders. We believe great brands are built by great people, and our greatest impact comes from coaching, developing, and empowering our teams to grow personally and professionally.",
    `With ${company.founders} founders and ${company.operatingPartners} operating partners, we are united by a shared belief that our success is measured not just by the restaurants we open, but by the leaders we build and the communities we serve.`,
  ],
};

/** Verbatim from the live homepage. */
export const coreValues = [
  {
    title: "Protect and Promote Our Culture",
    body: "Culture is the product. We guard it deliberately and pass it on in every shift, every store, every hire.",
  },
  {
    title: "Be Coachable",
    body: "The best operators stay students. Feedback is a gift, and growth starts with the willingness to hear it.",
  },
  {
    title: "Positivity & Progress with a Purpose",
    body: "Energy is contagious and momentum compounds. We move forward on purpose, not by accident.",
  },
  {
    title: "Mentor the Next Generation of Restaurant Leaders",
    body: "Our highest-leverage work is developing the people who will run this business after us.",
  },
  {
    title: "Spirit of Giving, Give to Give",
    body: "We give because it’s right, not because of what comes back. Our communities are partners, not markets.",
  },
  {
    title: "Operate with Compassion and Integrity",
    body: "Do the right thing when it costs something. Treat people the way they deserve to be treated.",
  },
];

export type BrandLogo = {
  src: string;
  darkSrc?: string;
  width: number;
  height: number;
};

export type TeamMember = {
  name: string;
  title: string;
  email?: string;
  bio?: string;
};

export type Brand = {
  slug: string;
  name: string;
  displayName: string;
  since: number;
  kind: string;
  blurb: string;
  description: string[];
  orderUrl: string | null;
  careersUrl: string;
  accent: string;
  logo: BrandLogo;
  team?: TeamMember[];
};

export const brands: Brand[] = [
  {
    slug: "jersey-mikes",
    name: "Jersey Mike’s Subs",
    displayName: "Jersey Mike’s",
    since: 2015,
    kind: "Subs, made the way they should be",
    blurb:
      "The brand PG1 was built on. Authentic subs, sliced fresh, served by teams that treat hospitality as a craft.",
    description: [
      "Jersey Mike’s is where PG1 started, and it remains the backbone of the group. Our stores are run by operators who came up through the business and now develop the next group coming up behind them.",
      "We are looking for team players who are easy going, outgoing and friendly, who love to work in a fast-paced, fun environment, and who are always willing to learn more.",
    ],
    orderUrl: "https://www.jerseymikes.com/locations",
    careersUrl: "/careers/apply?brand=jersey-mikes",
    accent: "brand-jm",
    logo: { src: "/logos/jersey-mikes.webp", width: 500, height: 364 },
    team: [
      { name: "Dom Lopes", title: "Operating Partner / Vice President", email: "dom@pg1restaurants.com" },
      { name: "Delvin Kyle", title: "Operating Partner / Vice President", email: "delvin@pg1restaurants.com" },
      { name: "Austin Wagoner", title: "VP of Operations", email: "austinw@pg1restaurants.com" },
      { name: "Thomas Yego", title: "Director of Operations", email: "thomas@pg1restaurants.com" },
      { name: "David Thalman", title: "Director of Operations", email: "david@pg1restaurants.com" },
      { name: "Melissa Boyd", title: "Director of Operations", email: "melissa@pg1restaurants.com" },
      { name: "Emma Stanley", title: "Director of Operations", email: "emma@pg1restaurants.com" },
      { name: "Marcus Carter", title: "Director of Operations", email: "marcus@pg1restaurants.com" },
      { name: "Loghan Drumheller", title: "Director of Operations", email: "loghan@pg1restaurants.com" },
      { name: "Jasmine Toney", title: "Director of Operations", email: "jasmine@pg1restaurants.com" },
      { name: "Gabriel Metzger", title: "Director of Operations", email: "gabriel@pg1restaurants.com" },
      { name: "Tyler Zadloudil", title: "Director of Operations", email: "tyler@pg1restaurants.com" },
      { name: "Rudy Rojas", title: "Director of Operations", email: "rudy@pg1restaurants.com" },
    ],
  },
  {
    slug: "daves-hot-chicken",
    name: "Dave’s Hot Chicken",
    displayName: "Dave’s Hot Chicken",
    since: 2025,
    kind: "Nashville-style hot chicken",
    blurb:
      "Added in 2025. Tenders and sliders with heat levels from no-spice to reaper, and a crew that brings the energy to match.",
    description: [
      "Dave’s Hot Chicken joined the PG1 portfolio in 2025, operated in partnership with Inspired Hospitality Collective.",
      "It’s loud, fast, and built for people who like a room with energy in it. The standards are the same ones we hold everywhere: clean execution, real hospitality, and operators who develop their teams.",
    ],
    orderUrl: "https://daveshotchicken.com/locations/",
    careersUrl: "/careers/apply?brand=daves-hot-chicken",
    accent: "brand-dhc",
    logo: { src: "/logos/daves-hot-chicken.png", width: 1000, height: 1000 },
    team: [
      {
        name: "Tony Carter",
        title: "Operating Partner",
        bio: "Tony began his journey at Jersey Mike’s, where he developed a passion for the restaurant industry and strong leadership skills. Today, he’s the proud owner and operator of Dave’s Hot Chicken, bringing bold flavors and entrepreneurial drive to every location.",
      },
      {
        name: "Davie Wick",
        title: "Operating Partner",
        bio: "Davie operates and oversees development across New England and will play a key role in expanding Dave’s Hot Chicken into Virginia.",
      },
      { name: "Javier Moreno", title: "Director of Operations" },
      { name: "Brendan Weeks", title: "Director of Training" },
    ],
  },
  {
    slug: "mogu",
    name: "MÓGŪ Modern Chinese Kitchen",
    displayName: "MÓGŪ",
    since: 2026,
    kind: "Modern Chinese kitchen",
    blurb:
      "Our newest concept, opening in 2026. A fresh take on the classics — bold flavors, fresh food, memorable experiences.",
    description: [
      "We’re bringing a fresh take to the classics, and we’re looking for great people to be part of it. At MÓGŪ, it takes a team to make bold flavors, fresh food, and memorable experiences happen every day.",
      "Great food starts with great people. From the kitchen to the front of house, our team brings the energy, care, and attention to detail that make every MÓGŪ experience special. If you’re ready to learn, grow, and do things a little differently, there’s a place for you here.",
    ],
    orderUrl: "https://orderonline.moguchinese.com/",
    careersUrl: "/careers/apply?brand=mogu",
    accent: "brand-mogu",
    logo: {
      src: "/logos/mogu.webp",
      darkSrc: "/logos/mogu-dark.png",
      width: 1500,
      height: 464,
    },
    team: [
      { name: "Neal Elliott", title: "Operating Partner" },
      { name: "Luke Palumbo", title: "Director of Operations" },
    ],
  },
  {
    slug: "dog-haus",
    name: "Dog Haus",
    displayName: "Dog Haus",
    since: 2026,
    kind: "Hot dogs, sausages and burgers",
    blurb:
      "Joining the group in 2026. Craft hot dogs, sausages and burgers served on King's Hawaiian rolls, built for people who take casual food seriously.",
    description: [
      "Dog Haus joins the PG1 portfolio in 2026. It is a different kind of kitchen to anything else we run \u2014 hot dogs, sausages and burgers treated with the care most places reserve for the entr\u00e9e menu.",
      "The standards do not change with the concept. We are looking for people who want to learn a craft, work fast without cutting corners, and be developed by operators who came up the same way.",
    ],
    orderUrl: "https://locations.doghaus.com/find-a-location",
    careersUrl: "/careers/apply?brand=dog-haus",
    accent: "brand-haus",
    logo: {
      src: "/logos/dog-haus.webp",
      // The wordmark's "DOG" is pure black and vanishes on dark backgrounds.
      darkSrc: "/logos/dog-haus-dark.webp",
      width: 2000,
      height: 338,
    },
  },
];

/**
 * Spelled-out brand count for headline copy. Derived, because "Three concepts"
 * was still on the page after a fourth brand was added.
 */
const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
export const brandCountWord = COUNT_WORDS[brands.length] ?? String(brands.length);

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);

/**
 * Leadership, verbatim from the live "Contact Us" page.
 * Emails are already published publicly on the current site; role-based
 * aliases are preferred for public contact where one exists.
 */
export const leadership = [
  { name: "Mookie Golden", title: "Founder & CEO", email: "mookie@pg1restaurants.com", group: "Founders" },
  { name: "Cliff Brown", title: "Founder & President of PG1 — Jersey Mike’s", email: "cliff@pg1restaurants.com", group: "Founders" },
  { name: "Gordon Pannill", title: "Founder", email: "gordon@pg1restaurants.com", group: "Founders" },
  { name: "Chris Daniels", title: "Founder", email: "chris@pg1restaurants.com", group: "Founders" },
  { name: "John Skeele", title: "Founder", email: "john@pg1restaurants.com", group: "Founders" },
  { name: "Andy Curde", title: "Founder", email: "andy@pg1restaurants.com", group: "Founders" },
  { name: "Kim DeCarolis", title: "Chief Development Officer", email: "kim@pg1restaurants.com", group: "Leadership" },
  { name: "Mason Turner", title: "Chief of Staff", email: "mason@pg1restaurants.com", group: "Leadership" },
  { name: "Loredana Carter", title: "VP of Hiring and Culture", email: "loredana@pg1restaurants.com", group: "Leadership" },
  { name: "Evan Tarrazi", title: "VP of Training", email: "evan@pg1restaurants.com", group: "Leadership" },
  { name: "Terry Rasnake", title: "VP of Construction & Facility Maintenance", email: "terry@pg1restaurants.com", group: "Leadership" },
  { name: "Andrea Reppert", title: "Controller", email: "andrea@pg1restaurants.com", group: "Leadership" },
  { name: "Crystal Campbell", title: "Director of Human Resources", email: "hr@pg1restaurants.com", group: "Leadership" },
  { name: "Carol Corwin", title: "Catering & Marketing", email: "catering@pg1restaurants.com", group: "Leadership" },
  { name: "Anne Goldman", title: "Director of Real Estate", email: "anne@pg1restaurants.com", group: "Leadership" },
] as const;

export const leadershipGroups = ["Founders", "Leadership"] as const;

/** Verbatim from the live Jersey Mike’s careers page. */
export const lookingFor = [
  "Are easy going, outgoing and friendly",
  "Love to work in a fast-paced, fun environment",
  "Are always willing to learn more",
  "Are always courteous",
  "Treat people the way they want to be treated",
  "Always come to work with a smile",
  "Listen well to instruction",
  "Are coachable",
];

/** NEEDS REVIEW — plausible defaults; confirm with PG1 before launch. */
export const applicationPositions = [
  "Crew Member",
  "Shift Leader",
  "Assistant Manager",
  "General Manager",
  "District / Multi-Unit Manager",
  "Corporate / Support Center",
];

export const referralBonus = {
  amount: "$100",
  terms:
    "After your referral completes 30 days of employment in good standing, you receive a referral bonus.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/brands", label: "Our Brands" },
  { href: "/leadership", label: "Leadership" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];
