/**
 * Intranet content. Everything here sits behind Google Workspace SSO.
 *
 * Taken from the live Wix site (Nov 2026). Sensitive intake — SSN digits,
 * bank details — is deliberately NOT modelled as native forms here; see
 * `forms` below and the README.
 */

export const chainOfCommand = {
  intro:
    "We are committed to maintaining a respectful, safe, and supportive workplace for all team members.",
  escalation: [
    { issue: "A crew member", who: "Speak with your Operator" },
    { issue: "An Operator", who: "Speak with your Director of Operations" },
    { issue: "A Director of Operations", who: "Speak with your VP and/or HR" },
    { issue: "Anyone in the organization", who: "You may always contact HR directly" },
  ],
  routes: [
    {
      title: "Contact your Operator if you have",
      items: [
        "Questions about store policies or procedures",
        "Concerns about a coworker or crew member",
        "Scheduling issues",
        "Questions about your job responsibilities",
        "Concerns about your work environment",
        "Requests for time off",
        "General workplace concerns",
      ],
    },
    {
      title: "Contact your Director of Operations if",
      items: [
        "You have a concern involving your Operator",
        "You feel a workplace issue has not been resolved at the store level",
        "You need additional support regarding a store-related matter",
      ],
    },
    {
      title: "Contact HR at hr@pg1restaurants.com for",
      items: [
        "Payroll questions or concerns",
        "Insurance and benefits questions",
        "Employment verification requests",
        "Leave of absence questions",
        "Workplace concerns or complaints",
        "Harassment, discrimination, or retaliation concerns",
        "Any issue you are uncomfortable discussing with store leadership",
      ],
      note: "You may contact HR directly at any time, regardless of the issue.",
    },
    {
      title: "Contact your area VP if",
      items: [
        "You have a concern involving a Director of Operations",
        "You feel an issue has not been properly addressed through other channels",
        "You need assistance with a serious workplace concern",
      ],
    },
  ],
};

export const newHire = {
  uniform: {
    provided: "A blue button down and a visor or hat.",
    bringYourOwn:
      "Blue pants, all black non-slip shoes, and a black belt. These can be bought locally for under $30.",
    rules: [
      "No smoking in uniform, on the clock, or on the premises.",
      "No dangling earrings that hook in the ear. Hoops (under dime size) and studs are allowed but need a backing. No facial piercings.",
      "Clean shaven facial hair.",
      "Our uniform must be worn 100% in line with our standards.",
      "No false nails or nail polish is permitted.",
      "White undershirts are required under all uniforms.",
    ],
    note: "Prior to being hired you will receive a full policy guide to help you understand our standards in more detail.",
  },
  payroll: {
    provider: "Paychex Flex",
    url: "https://login.flex.paychex.com/login_static/UsernameOnly.html",
    body: "We run payroll through Paychex Flex. Once onboarded you can sign up to view paystubs or change your tax information.",
  },
  apps: [
    { name: "TeamLive", purpose: "Scheduling and shift management" },
    { name: "MaintainX", purpose: "Maintenance requests" },
  ],
  underage: [
    {
      state: "Virginia — under 16",
      url: "https://selfserviceportal.doli.virginia.gov",
      body: "Complete the employment certificate on the VA DOLI self-service portal. You will not be able to work until you do.",
    },
    {
      state: "Alabama — under 18",
      url: "https://adol.alabama.gov/wp-content/uploads/2023/11/Employee-Information-Form-2025.pdf",
      body: "Fill out the Employee Information Form and hand it to your Store Manager. You will not be able to work until you do.",
    },
  ],
  menuTest: "https://quizlet.com/87133042/jersey-mikes-subs-menu-test-flash-cards/",
  expectations: [
    "Have a positive attitude",
    "Be friendly",
    "Present ourselves with a sharp image",
    "Pursue growth and learning",
    "Be passionate and determined",
    "Be truly excited about life",
    "Have a genuine sense of care for others",
    "Be a shark, make success come your way",
    "Be an important part of PG1 Restaurants",
    "When a problem comes your way, solve it with the best possible solution, and then move on",
    "Look for ways to make things happen, never for the excuses why they can’t",
    "Consistently strive to be the high point in each customer’s day",
  ],
};

/**
 * Forms are Google Forms, not native forms.
 *
 * Several of these collect SSN digits or bank routing/account numbers. Routing
 * that through a custom app would mean PII in our logs, our error tracking and
 * our inbox. Workspace-restricted Google Forms give PG1 access control,
 * responses in Sheets and an audit trail for free.
 *
 * Each `env` key holds the published Google Form URL. Unset = the page shows a
 * "not configured" notice with the HR contact instead of a dead form.
 */
export type IntranetForm = {
  id: string;
  title: string;
  description: string;
  env: string;
  audience: "crew" | "manage";
  sensitive?: string;
  fallbackUrl?: string;
};

export const forms: IntranetForm[] = [
  {
    id: "w2",
    title: "W2 request",
    description: "Request a copy of your W2.",
    env: "GOOGLE_FORM_W2",
    audience: "crew",
    sensitive: "Collects the last 4 digits of your SSN.",
  },
  {
    id: "direct-deposit",
    title: "Direct deposit change",
    description:
      "Change the bank account your pay goes to. You can also do this yourself in Paychex Flex, which is faster and keeps your bank details inside the payroll system.",
    env: "GOOGLE_FORM_DIRECT_DEPOSIT",
    audience: "crew",
    sensitive: "Collects bank routing and account numbers.",
    fallbackUrl: "https://login.flex.paychex.com/login_static/UsernameOnly.html",
  },
  {
    id: "resignation",
    title: "Resignation form",
    description:
      "Must be submitted by the employee wishing to resign. If you have questions before or after resigning, contact HR on (820) 587-1126 or hr@pg1restaurants.com.",
    env: "GOOGLE_FORM_RESIGNATION",
    audience: "crew",
  },
  {
    id: "new-hire",
    title: "New hire submission",
    description:
      "Submit a new hire to payroll. The employee must be moved to the hiring swim lane and added to Flex POS first.",
    env: "GOOGLE_FORM_NEW_HIRE",
    audience: "manage",
    sensitive: "Collects employee legal name, pay rate and underage status.",
  },
  {
    id: "promotion",
    title: "Raise, promotion or change",
    description:
      "Submitted by a Director of Operations. Review the role qualifications first — team members must meet the required training, performance and leadership standards.",
    env: "GOOGLE_FORM_PROMOTION",
    audience: "manage",
  },
  {
    id: "store-needs",
    title: "Store needs",
    description: "Uniforms, deposit slips, store extras and marketing materials.",
    env: "GOOGLE_FORM_STORE_NEEDS",
    audience: "manage",
  },
  {
    id: "credits",
    title: "Supplier credits",
    description:
      "Submit images of the full box, defect, distributor label and product label to credits@pg1restaurants.com. Missing an item? Send a copy of the invoice showing it missing.",
    env: "GOOGLE_FORM_CREDITS",
    audience: "manage",
  },
  {
    id: "pto",
    title: "PTO request",
    description:
      "Multi-units, managers and lead assists. Must already be approved by your manager and/or DO before submitting.",
    env: "GOOGLE_FORM_PTO",
    audience: "manage",
  },
  {
    id: "marketing",
    title: "Marketing & community opportunities",
    description:
      "Community opportunities and donation requests. Email supporting paperwork to catering@pg1restaurants.com.",
    env: "GOOGLE_FORM_MARKETING",
    audience: "manage",
  },
  {
    id: "spirit-night",
    title: "Spirit night & fundraisers",
    description: "Poster requests, fundraiser requests and check requests.",
    env: "GOOGLE_FORM_SPIRIT_NIGHT",
    audience: "manage",
  },
  {
    id: "culture-training",
    title: "Culture & training needs",
    description: "14' sessions, classroom sessions, manager training and ServSafe certs.",
    env: "GOOGLE_FORM_CULTURE",
    audience: "manage",
  },
  {
    id: "hiring-needs",
    title: "Hiring needs",
    description:
      "Directors of Operations and VPs only. Operators should raise hiring needs with their DO.",
    env: "GOOGLE_FORM_HIRING",
    audience: "manage",
  },
  {
    id: "tax-exempt",
    title: "Catering tax exempt forms",
    description:
      "More than 2 pages? Email it to andrea@pg1restaurants.com instead.",
    env: "GOOGLE_FORM_TAX_EXEMPT",
    audience: "manage",
  },
];

export const maintenance = {
  portal: "https://app.getmaintainx.com/request-portal/e67667d5-018b-4491-a22f-6d9a4ecee0f4",
  note: "Use the store manager’s PG1 email when submitting. If you are an assistant, don’t use your own — list your DO if there is no store manager.",
  urgent: { name: "Terry", phone: "(540) 836-6926" },
};

/** Where to send things that don’t have a form. Verbatim from the live site. */
export const emailRouting = [
  {
    to: "mason@pg1restaurants.com",
    items: ["Anything without an assigned place — Mason will direct you to the right contact"],
  },
  {
    to: "hr@pg1restaurants.com",
    items: [
      "Write-ups for employees, if serious (and their Harri account, serious or not)",
      "Issues with payroll that need to be handled immediately",
    ],
  },
  {
    to: "credits@pg1restaurants.com",
    items: ["Photos of everything needed in order to receive a credit"],
  },
  {
    to: "Your Director of Operations",
    items: ["Issues with vendors", "To take an item off in Behind the Counter"],
  },
];

export type Store = { number: string; name: string; phone: string };

/** Store directory, verbatim from the live Contacts page. */
export const stores: Store[] = [
  { number: "3027", name: "University, NC", phone: "(704) 549-9003" },
  { number: "3053", name: "Cloverdale", phone: "(336) 777-1122" },
  { number: "3062", name: "Univ WS", phone: "(336) 377-2700" },
  { number: "3066", name: "Copperfield", phone: "(704) 788-7725" },
  { number: "3122", name: "Denver", phone: "(704) 827-9032" },
  { number: "3128", name: "Afton Ridge", phone: "(704) 792-0652" },
  { number: "3156", name: "Creekshire", phone: "(336) 893-9044" },
  { number: "3158", name: "Salisbury", phone: "(704) 638-0097" },
  { number: "3216", name: "Mount Airy", phone: "(336) 673-3003" },
  { number: "3234", name: "Lexington", phone: "(336) 357-4002" },
  { number: "3236", name: "Albemarle", phone: "(704) 961-9333" },
  { number: "3237", name: "Thomasville", phone: "(336) 313-0052" },
  { number: "3246", name: "Pfafftown", phone: "(336) 923-7087" },
  { number: "3248", name: "Forest City", phone: "(828) 382-4044" },
  { number: "3258", name: "Elkin", phone: "(336) 530-0992" },
  { number: "3271", name: "Peter’s Creek", phone: "(336) 283-4788" },
  { number: "3273", name: "King", phone: "(336) 296-3275" },
  { number: "3277", name: "Ashboro", phone: "(336) 308-0560" },
  { number: "4043", name: "Gunbarrel", phone: "(423) 386-5133" },
  { number: "4049", name: "Hixson", phone: "(423) 321-8145" },
  { number: "4051", name: "Cleveland", phone: "(423) 790-7844" },
  { number: "4056", name: "Ooltewah", phone: "(423) 910-1668" },
  { number: "4086", name: "East Ridge", phone: "(423) 763-7944" },
  { number: "5074", name: "Fort O", phone: "(706) 541-8200" },
  { number: "6046", name: "5th St, Charlottesville", phone: "(434) 328-8694" },
  { number: "6048", name: "Pantops, Charlottesville", phone: "(434) 529-6278" },
  { number: "6054", name: "King George", phone: "(540) 709-0263" },
  { number: "6058", name: "Harrisonburg", phone: "(540) 217-2426" },
  { number: "6059", name: "Blacksburg", phone: "(540) 605-7173" },
  { number: "6075", name: "Danville", phone: "(434) 228-4510" },
  { number: "6078", name: "Waynesboro", phone: "(540) 221-6303" },
  { number: "6085", name: "Christiansburg", phone: "(540) 251-5235" },
  { number: "6090", name: "Staunton", phone: "(540) 466-5861" },
  { number: "6096", name: "Salem", phone: "(540) 378-4410" },
  { number: "6098", name: "Martinsville", phone: "(276) 201-2578" },
  { number: "6106", name: "Lexington", phone: "(540) 600-2302" },
  { number: "6112", name: "Farmville", phone: "(540) 221-4945" },
  { number: "6113", name: "Wytheville", phone: "(540) 451-7735" },
  { number: "6119", name: "South Boston", phone: "(434) 471-4399" },
  { number: "6120", name: "Bluefield", phone: "(276) 245-1977" },
  { number: "12015", name: "Cullman", phone: "(256) 727-9701" },
  { number: "12017", name: "Gadsden", phone: "(256) 515-7116" },
  { number: "12035", name: "Scottsboro", phone: "(256) 575-4100" },
  { number: "12041", name: "Albertville", phone: "(256) 400-1241" },
  { number: "12042", name: "Huntsville", phone: "(256) 210-1051" },
  { number: "28023", name: "La Plata", phone: "(240) 901-8021" },
  { number: "28025", name: "Dunkirk", phone: "(443) 646-4443" },
  { number: "28032", name: "Waldorf", phone: "(240) 427-1994" },
  { number: "28035", name: "Clinton", phone: "(301) 238-7557" },
  { number: "28042", name: "Edgewater", phone: "(667) 888-2311" },
  { number: "28050", name: "Prince Frederick", phone: "(443) 295-6330" },
];

export type Vendor = { name: string; phone?: string; email?: string; note?: string };

/** Third-party and internal support contacts, verbatim from the live site. */
export const vendors: Vendor[] = [
  { name: "Jersey Mike’s Help Desk", phone: "(877) 589-5667", email: "support@jerseymikes.com" },
  { name: "JM POS Support", phone: "(877) 589-5667" },
  { name: "DoorDash", phone: "(855) 222-8111", email: "national@doordash.com" },
  { name: "GrubHub — real-time issues", phone: "(877) 585-1085", email: "help_me@grubhub.com" },
  { name: "GrubHub — other issues", phone: "(877) 799-0790", email: "restaurants@grubhub.com" },
  { name: "UberEats", phone: "(833) 275-3287", email: "eats-prioritysupport@uber.com" },
  { name: "HR", phone: "(820) 587-1126", email: "hr@pg1restaurants.com" },
  { name: "Terry — maintenance", phone: "(540) 836-6926" },
  { name: "Titan Hood Cleaning", phone: "(434) 987-2953" },
  { name: "Comcast", phone: "(877) 761-7401" },
  { name: "Sysco", phone: "(434) 882-2532" },
  { name: "Standard Produce", phone: "(434) 295-5171" },
  { name: "Roanoke Produce", phone: "(540) 343-5501" },
  { name: "Pepsi Tech", phone: "(877) 386-4567" },
  { name: "Easy Ice — ice machine cleaning", phone: "(866) 327-9423", email: "servicedelivery@easyice.com", note: "Option 3" },
  { name: "Vantage Tech Support", email: "subvalleysupport@vp-analytics.com" },
  { name: "Kaivac Support", phone: "(800) 287-1136" },
];

/**
 * Shared files. These are Google Drive links, already restricted by Drive’s own
 * permissions — this page just indexes them.
 */
export const driveResources = [
  { name: "Manager Guides", url: "https://drive.google.com/drive/u/5/folders/1_WZtF8BSTk_2G456-tU9FAkVQvjUUlg-" },
  { name: "Policy Guide", url: "https://drive.google.com/drive/u/5/folders/1y710ydexMYfYrDVJLIp1u2ccNIdGEy1W" },
  { name: "Employee Orientation", url: "https://drive.google.com/drive/u/5/folders/1vAsvAUd1xJwkR5LXP-gn0IQ9sCYkhOCh" },
  { name: "BLAST Method Sheet", url: "https://drive.google.com/drive/u/5/folders/1zeSOg9qibR4-DxML9TdPSLNySFnqFNAU" },
  { name: "Blue Book Files", url: "https://drive.google.com/drive/u/5/folders/1fxfJkHiam0A-VrG0zWoB86CnsXW-6jTJ" },
  { name: "Common Mistake PDF", url: "https://drive.google.com/drive/u/5/folders/1e_iIu3UGRwA8P0H0Uch9wM8yvh_ynWJT" },
  { name: "Leadership Roles", url: "https://drive.google.com/drive/u/5/folders/14TkVq64Acylw1TiwkL8FJNAYT1Ytj1qn" },
  { name: "Benefits Powerpoint", url: "https://drive.google.com/drive/u/5/folders/1O61fISzLUGl6FSFUE4RuKpko8aJglShV" },
  { name: "Slicing Guide Weights", url: "https://drive.google.com/drive/u/5/folders/13hY7Qw8RAyNR855WaRq2sYgaBxCy9y9W" },
  { name: "Door Signs", url: "https://drive.google.com/drive/u/5/folders/1KWHLCtpCYKqRV2aWhSVRNPuJUNlPqqxC" },
  { name: "Charity Logos", url: "https://drive.google.com/drive/u/5/folders/1PXxxq4T0QTE897u2NHofnC9An5z0klMt" },
  { name: "Day of Giving Files", url: "https://drive.google.com/drive/u/5/folders/1F0Nk0yiIebWZ-8QUcEjukUuU7ZOSfbOa" },
  { name: "Grassrooting Efforts", url: "https://drive.google.com/drive/u/5/folders/1W7FR_edWKPrZiRuy__pl4sYHbHPCER6Z" },
  { name: "Reviews / Comment Cards", url: "https://drive.google.com/drive/u/5/folders/1HxgY24vUR-mHcM30CzECZ4-qV2zH0uzF" },
  { name: "Rapid! Pay Card Info", url: "https://drive.google.com/drive/u/5/folders/1EKT329gHvJMcTWBGUFC67LWSrkSeTscn" },
  { name: "Stability Chart", url: "https://docs.google.com/spreadsheets/d/1faj2aZrruT6YbrhgDaG4JZqwEluzM-V7/edit" },
];

export const systems = [
  { name: "Paychex Flex", purpose: "Payroll, paystubs, tax info", url: "https://login.flex.paychex.com/login_static/UsernameOnly.html" },
  { name: "MaintainX", purpose: "Maintenance requests", url: "https://app.getmaintainx.com/auth/login" },
  { name: "Jersey Mike’s LMS", purpose: "Training and certifications", url: "http://jerseymikes.discoverlink.com" },
  { name: "Menu Test (Quizlet)", purpose: "Study the menu", url: "https://quizlet.com/87133042/jersey-mikes-subs-menu-test-flash-cards/" },
];

/**
 * The three operating priorities, carried over verbatim from the Management
 * page on the old site (where they lived inside a flattened image).
 */
export const priorities = [
  {
    title: "Profitability",
    body: "It goes without saying that profitability is key to our sustainability and growth. Let’s continue to leverage our strengths and optimize efficiencies while exploring new avenues for revenue generation. Together, we can ensure our financial health (strong EBITDA) remains robust and resilient.",
  },
  {
    title: "Constant Training",
    body: "Our commitment to constant improvement through training sets us apart. Investing in our team’s development equips us with the skills and knowledge needed to excel. Whether it’s our renowned 14-foot session training or fostering an atmosphere of unreasonable hospitality, let’s empower our staff to deliver exceptional experiences consistently.",
  },
  {
    title: "Store and Staff Presentability",
    body: "The first impression matters deeply. Maintaining impeccable store and staff presentability underscores our professionalism and dedication to excellence. From ensuring a uniform standard of appearance to radiating positivity every minute, let’s uphold our commitment to excellence down to the last detail.",
  },
];

/** The "Quick Links" logo row from the old Management page, as named links. */
export const quickLinks = [
  {
    name: "FLEXEPOS",
    purpose: "Point of sale and store reporting",
    url: "https://fms.flexepos.com/FlexeposWeb/login.seam?cid=43127&clr=true",
  },
  {
    name: "Harri",
    purpose: "Hiring, onboarding and employee records",
    url: "https://harri.com/user/login",
  },
  {
    name: "Teamworx",
    purpose: "Scheduling and labour",
    url: "https://www.ct-teamworx.com/",
  },
  {
    name: "CrunchTime",
    purpose: "Inventory, ordering and food cost",
    url: "https://jerseymikes.net-chef.com/ncext/index.ct#dashboardMenu",
  },
  {
    name: "Jersey Mike’s LMS",
    purpose: "Training and certifications",
    url: "http://jerseymikes.discoverlink.com",
  },
  {
    name: "Behind the Counter",
    purpose: "Jersey Mike’s franchisee portal",
    url: "https://franchisee.jerseymikes.com/home.php",
  },
  {
    name: "Steritech",
    purpose: "Food safety audits and pest control",
    url: "https://jerseymikessubs.steritech.com/#/sign-in?logged_out=1",
  },
  {
    name: "SMG",
    purpose: "Guest feedback reporting",
    url: "https://reporting.smg.com/Index.aspx?caseKey=2B16B9BB-8B0B-4A4F-9F1E-800271EB8305",
  },
  {
    name: "A Closer Look",
    purpose: "Mystery shop results",
    url: "https://clarity.a-closer-look.com/login?returnUrl=%2Fmystery-shopper-dashboard",
  },
];

/** The two Drive folders linked straight from the old Management page. */
export const managementFolders = [
  {
    name: "Blue Book Files",
    body: "Operating standards and store blue book documents.",
    url: "https://drive.google.com/drive/u/5/folders/1fxfJkHiam0A-VrG0zWoB86CnsXW-6jTJ",
  },
  {
    name: "Operations",
    body: "Day-to-day operations files, including the common mistakes guide.",
    url: "https://drive.google.com/drive/u/5/folders/1e_iIu3UGRwA8P0H0Uch9wM8yvh_ynWJT",
  },
];

/** Leadership reading list from the old Management page. */
export const bookRecs = [
  {
    title: "Swim!",
    subtitle:
      "How a Shark, a Suckerfish, and a Parasite Teach You Leadership, Mentoring & Next Level Success",
    author: "Walter Bond",
    url: "https://www.amazon.com/Swim-Suckerfish-Parasite-Leadership-Mentoring/dp/1119573564",
  },
  {
    title: "Cultivate",
    subtitle: "The Six Non-Negotiable Traits of a Winning Team",
    author: "Walter Bond & Antoinette Bond",
    url: "https://www.amazon.com/Cultivate-Non-Negotiable-Traits-Winning-Team/dp/1119909112",
  },
  {
    title: "Multi-Unit Leadership",
    subtitle: "The 7 Stages of Building Profitable Stores Across Multiple Markets",
    author: "Jim Sullivan",
    url: "https://www.amazon.com/Multi-Unit-Leadership-Building-Profitable-Multiple/dp/0971584915",
  },
];
