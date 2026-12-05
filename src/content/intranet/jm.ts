import type { Intranet } from "./types";

/**
 * Crew & management content for Jersey Mike’s — and for MÓGŪ, which runs on
 * exactly the same pages, forms and processes (see src/intranet-access.ts).
 *
 * Taken from the Jersey Mike’s Crew and Management menus on the live Wix site
 * (pg1restaurants.com/jm, Dec 2026). Where the old site contradicted itself the
 * Contacts page wins, and the fix is noted beside the entry.
 *
 * Sensitive intake — SSN digits, bank details — is deliberately NOT modelled
 * as native forms here; see `forms` below and the README.
 */

/**
 * Files still hosted by the old Wix site. They resolve today, but these paths
 * live on pg1restaurants.com, so they will 404 once the domain points at this
 * site: move them into Drive (or point this at Wix’s own file host) before
 * cutting the domain over.
 */
const WIX_FILES = "https://www.pg1restaurants.com/_files/ugd/";
const wixFile = (name: string) => WIX_FILES + name;

/** Blog archives on the old site. Not rebuilt; same domain caveat as above. */
const OLD_BLOG = "https://www.pg1restaurants.com/jm/categories/";

const PAYCHEX = "https://login.flex.paychex.com/login_static/UsernameOnly.html";
const QUIZLET = "https://quizlet.com/87133042/jersey-mikes-subs-menu-test-flash-cards/";
const MAINTAINX_PORTAL =
  "https://app.getmaintainx.com/request-portal/e67667d5-018b-4491-a22f-6d9a4ecee0f4";

const drive = (id: string) => `https://drive.google.com/drive/u/5/folders/${id}`;

const DRIVE = {
  managerGuides: drive("1_WZtF8BSTk_2G456-tU9FAkVQvjUUlg-"),
  policyGuide: drive("1y710ydexMYfYrDVJLIp1u2ccNIdGEy1W"),
  orientation: drive("1vAsvAUd1xJwkR5LXP-gn0IQ9sCYkhOCh"),
  blast: drive("1zeSOg9qibR4-DxML9TdPSLNySFnqFNAU"),
  blueBook: drive("1fxfJkHiam0A-VrG0zWoB86CnsXW-6jTJ"),
  operations: drive("1e_iIu3UGRwA8P0H0Uch9wM8yvh_ynWJT"),
  leadershipRoles: drive("14TkVq64Acylw1TiwkL8FJNAYT1Ytj1qn"),
  benefits: drive("1O61fISzLUGl6FSFUE4RuKpko8aJglShV"),
  slicing: drive("13hY7Qw8RAyNR855WaRq2sYgaBxCy9y9W"),
  doorSigns: drive("1KWHLCtpCYKqRV2aWhSVRNPuJUNlPqqxC"),
  charityLogos: drive("1PXxxq4T0QTE897u2NHofnC9An5z0klMt"),
  dayOfGiving: drive("1F0Nk0yiIebWZ-8QUcEjukUuU7ZOSfbOa"),
  grassrooting: drive("1W7FR_edWKPrZiRuy__pl4sYHbHPCER6Z"),
  reviews: drive("1HxgY24vUR-mHcM30CzECZ4-qV2zH0uzF"),
  rapidPay: drive("1EKT329gHvJMcTWBGUFC67LWSrkSeTscn"),
};

const STABILITY_CHART =
  "https://docs.google.com/spreadsheets/d/1faj2aZrruT6YbrhgDaG4JZqwEluzM-V7/edit";

const FILES = {
  uniformGuideline: wixFile("ab065d_b6372160d5c041b6bae3a6a268f4629c.pdf"),
  openEnrollment: wixFile(
    "92dd6b_03691ecd793f48fca20256dd37e2eb0b.pptx?dn=Open%20Enrollment%20Guide%20-%20Jersey%20Mike%27s%206.1.23.pptx",
  ),
  customerComplaint: wixFile("92dd6b_953d618aa2fc4d3f9e7965ee624da25f.pdf"),
  trainingFull: wixFile("92dd6b_138c6a81a259471b9d351f3697a04829.pdf"),
  trainingShort: wixFile("92dd6b_18c601b9cf6243958d7d5d4d2e75d3db.pdf"),
  weeklyPerformance: wixFile(
    "92dd6b_484d0a34bad946fa9ebec52a52968edd.xlsx?dn=Weekly%20Performance%20%23%27s%20Spreadsheet.xlsx",
  ),
  benefitsFlyer: wixFile("ab065d_ce30f2a7d92c4c77a86c9c0c6c30d790.pdf"),
  coreValues: wixFile("ab065d_b751fcda9325420cb049a6232aca06b8.pdf"),
  storeEvals: wixFile("ab065d_dcd24a6e05074d64bf2a0b5b0fb559f9.pdf"),
  extraMeat: wixFile("ab065d_84e4864b64244521bd0c2a47ef53ba31.pdf"),
  ezCater: wixFile("ab065d_75d2c9e766914f14bc0fb84522fceae5.pdf"),
};

const PROMOTION_QUALIFICATIONS =
  "https://docs.google.com/document/d/1Cra2bQBXF1OAr-oHPtjBMKysXP2bV2jBfTwzONZt9t8/edit";

const SYSTEM_URLS = {
  flexepos: "https://fms.flexepos.com/FlexeposWeb/login.seam?cid=43127&clr=true",
  harri: "https://harri.com/user/login",
  teamworx: "https://www.ct-teamworx.com/",
  crunchtime: "https://jerseymikes.net-chef.com/ncext/index.ct#dashboardMenu",
  lms: "http://jerseymikes.discoverlink.com",
  behindTheCounter: "https://franchisee.jerseymikes.com/home.php",
  steritech: "https://jerseymikessubs.steritech.com/#/sign-in?logged_out=1",
  smg: "https://reporting.smg.com/Index.aspx?caseKey=2B16B9BB-8B0B-4A4F-9F1E-800271EB8305",
  aCloserLook: "https://clarity.a-closer-look.com/login?returnUrl=%2Fmystery-shopper-dashboard",
  maintainx: "https://app.getmaintainx.com/auth/login",
  teamLive: "https://play.google.com/store/apps/details?id=com.harri.team&hl=en_US",
};

export const jm: Intranet = {
  id: "jm",
  servedBy: "Jersey Mike’s and MÓGŪ",
  hrEmail: "hr@pg1restaurants.com",

  home: {
    summary: "HR Center, requests, contacts, files, the glossary and FAQ.",
    lede: "Priorities, the systems we run on, the HR Center, requests and shared files — everything a manager needs in one place.",
    hr: "New hires, raises and promotions, terminations, leave, shared employees, background checks, retropay, incidents and write-ups.",
    requests: "Store needs, credits, marketing, training, PTO, spirit nights and fundraisers, tax exempt forms and hiring needs.",
  },

  crew: {
    chainOfCommand: {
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
    },

    newHire: {
      uniform: {
        provided: "A blue button down and a visor or hat.",
        bringYourOwn:
          "Blue pants, all black non-slip shoes, and a black belt. You can get these from your local Walmart for under $30, or order them online.",
        buy: [
          { label: "Blue pants (men’s)", href: "https://www.amazon.com/dp/B06XW42ZBG" },
          { label: "Blue pants (women’s)", href: "https://www.amazon.com/dp/B0029O00JG" },
          { label: "Non-slip shoes (men’s)", href: "https://www.amazon.com/dp/B07B4KD6RM" },
          { label: "Non-slip shoes (women’s)", href: "https://www.amazon.com/dp/B07MFTSM64" },
          { label: "Black belt", href: "https://www.amazon.com/dp/B09DYTG4TL" },
        ],
        guideline: { label: "Corporate uniform guideline (PDF)", href: FILES.uniformGuideline },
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
        url: PAYCHEX,
        body: "We run payroll through Paychex Flex. Once onboarded you can sign up to view paystubs or change your tax information.",
      },
      benefits: {
        body: "Full-time employees: this PowerPoint highlights our benefits program.",
        url: FILES.openEnrollment,
      },
      apps: [
        { name: "TeamLive", purpose: "Scheduling and shift management", url: SYSTEM_URLS.teamLive },
        { name: "MaintainX", purpose: "Maintenance requests", url: SYSTEM_URLS.maintainx },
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
      menuTest: QUIZLET,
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
    },
  },

  /**
   * Forms are Google Forms, not native forms.
   *
   * Several of these collect SSN digits or bank routing/account numbers.
   * Routing that through a custom app would mean PII in our logs, our error
   * tracking and our inbox. Workspace-restricted Google Forms give PG1 access
   * control, responses in Sheets and an audit trail for free.
   *
   * The questions — including every dropdown, with the same options as the
   * old site — are defined in scripts/create-google-forms.gs. The `env` names
   * here must match it. The first thirteen keep the names they already have in
   * Vercel, so the current forms keep working until the new ones are swapped in.
   */
  forms: [
    // Crew — the old Crew menu
    {
      id: "w2",
      section: "crew",
      title: "W2 request",
      description: "Do you need a copy of your W2? Request it here.",
      env: "GOOGLE_FORM_W2",
      sensitive: "Collects the last 4 digits of your SSN.",
    },
    {
      id: "direct-deposit",
      section: "crew",
      title: "Direct deposit change",
      description:
        "Change the bank account your pay goes to. You can also do this yourself in Paychex Flex, which is faster and keeps your bank details inside the payroll system.",
      env: "GOOGLE_FORM_DIRECT_DEPOSIT",
      sensitive: "Collects bank routing and account numbers.",
      fallbackUrl: PAYCHEX,
    },
    {
      id: "resignation",
      section: "crew",
      title: "Resignation form",
      description:
        "Must be submitted by the employee wishing to resign. If you have questions before or after resigning, contact HR on (820) 587-1126 or hr@pg1restaurants.com.",
      env: "GOOGLE_FORM_RESIGNATION",
    },

    // HR Center
    {
      id: "new-hire",
      section: "hr",
      title: "New hire",
      description:
        "Add them to Harri and Flex first, then submit them here. The employee must be in the hiring swim lane and added to Flex POS before you submit.",
      env: "GOOGLE_FORM_NEW_HIRE",
      sensitive: "Collects the employee’s legal name, pay rate and underage status.",
    },
    {
      id: "promotion",
      section: "hr",
      title: "Raises, promotions & changes",
      description:
        "Submitted by a Director of Operations. Covers part-time to full-time moves and back. Team members must meet the required training, performance and leadership standards for each role.",
      env: "GOOGLE_FORM_PROMOTION",
      link: { label: "Review the role qualifications", href: PROMOTION_QUALIFICATIONS },
    },
    {
      id: "termination-involuntary",
      section: "hr",
      title: "Involuntary termination",
      description: "Terminate them in Harri and Flex first, then submit this form.",
      env: "GOOGLE_FORM_TERMINATION_INVOLUNTARY",
    },
    {
      id: "termination-voluntary",
      section: "hr",
      title: "Voluntary termination",
      description:
        "The employee chooses to end their own employment. Terminate them in Harri and Flex first, then submit this form.",
      env: "GOOGLE_FORM_TERMINATION_VOLUNTARY",
    },
    {
      id: "leave-of-absence",
      section: "hr",
      title: "Leave of absence",
      description:
        "For employees who have requested a leave of 8 or more days. HR will connect with the employee to arrange the leave and ask for any documentation needed.",
      env: "GOOGLE_FORM_LEAVE_OF_ABSENCE",
    },
    {
      id: "shared-employee",
      section: "hr",
      title: "Shared employees",
      description: "An employee picking up shifts at another store. Minor employees are not permitted to be shared.",
      env: "GOOGLE_FORM_SHARED_EMPLOYEE",
    },
    {
      id: "background-check",
      section: "hr",
      title: "Background check",
      description: "Request a background check for an employee.",
      env: "GOOGLE_FORM_BACKGROUND_CHECK",
    },
    {
      id: "employment-verification",
      section: "hr",
      title: "Employment verification",
      description: "Someone outside PG1 needs an employee’s employment verified.",
      env: "GOOGLE_FORM_EMPLOYMENT_VERIFICATION",
    },
    {
      id: "personal-changes",
      section: "hr",
      title: "Employee personal changes",
      description:
        "Address, tax exemption or direct deposit changes. If a photo is needed to process the change, also email it to hr@pg1restaurants.com.",
      env: "GOOGLE_FORM_PERSONAL_CHANGES",
    },
    {
      id: "retropay",
      section: "hr",
      title: "Retropay",
      description:
        "Payroll issues that need back pay. Missed paychecks need to be texted or called in to Mookie immediately.",
      env: "GOOGLE_FORM_RETROPAY",
    },
    {
      id: "incident-report",
      section: "hr",
      title: "Incident / injury report",
      description: "Report an injury at work, including any medical attention the employee needed.",
      env: "GOOGLE_FORM_INCIDENT_REPORT",
      sensitive: "Collects injury and medical provider details.",
    },
    {
      id: "write-up",
      section: "hr",
      title: "Write-up",
      description:
        "Large or small incidents can be submitted here so HR can track them. Attach the incident form.",
      env: "GOOGLE_FORM_WRITE_UP",
    },

    // Requests
    {
      id: "store-needs",
      section: "requests",
      title: "Store needs",
      description: "Uniforms, deposit slips, store extras and marketing materials.",
      env: "GOOGLE_FORM_STORE_NEEDS",
    },
    {
      id: "credits",
      section: "requests",
      title: "Credits",
      description:
        "Sysco, US Foods and PFG credits. Send all images and videos to credits@pg1restaurants.com — full box, defect, distributor label and product label. Missing an item? Send a copy of the invoice showing it missing. Send the remaining pictures to your VP too.",
      env: "GOOGLE_FORM_CREDITS",
    },
    {
      id: "marketing",
      section: "requests",
      title: "Marketing opportunities",
      description:
        "Community opportunities and donation requests. Email any supporting paperwork to catering@pg1restaurants.com.",
      env: "GOOGLE_FORM_MARKETING",
    },
    {
      id: "culture-training",
      section: "requests",
      title: "Culture & training needs",
      description: "14' sessions or classroom sessions, manager training and ServSafe certs.",
      env: "GOOGLE_FORM_CULTURE",
    },
    {
      id: "pto",
      section: "requests",
      title: "PTO request",
      description:
        "Multi-units, managers and lead assists. Must be submitted by the multi-unit, and already approved by your manager and/or DO.",
      env: "GOOGLE_FORM_PTO",
    },
    {
      id: "spirit-night",
      section: "requests",
      title: "Spirit night poster",
      description: "Request a poster for an upcoming spirit night.",
      env: "GOOGLE_FORM_SPIRIT_NIGHT",
    },
    {
      id: "fundraiser",
      section: "requests",
      title: "Fundraiser",
      description: "Request a fundraiser, with coupons and the organization’s logo.",
      env: "GOOGLE_FORM_FUNDRAISER",
    },
    {
      id: "fundraiser-check",
      section: "requests",
      title: "Spirit night / fundraiser check",
      description:
        "Request the check for money earned. Only add the organization’s address if you have verified it with them.",
      env: "GOOGLE_FORM_FUNDRAISER_CHECK",
    },
    {
      id: "tax-exempt",
      section: "requests",
      title: "Catering tax exempt forms",
      description: "More than 2 pages? Email it to andrea@pg1restaurants.com instead.",
      env: "GOOGLE_FORM_TAX_EXEMPT",
    },
    {
      id: "hiring-needs",
      section: "requests",
      title: "Hiring needs",
      description:
        "Directors of Operations and VPs only. Operators who need new hires should make their DO aware, and they will assist.",
      env: "GOOGLE_FORM_HIRING",
    },
  ],

  hrNote: {
    text: "Further questions about taxes, W2s and paychecks:",
    email: "mookie@pg1restaurants.com",
  },

  maintenance: {
    portal: MAINTAINX_PORTAL,
    note: "Use the store manager’s PG1 email when submitting. If you are an assistant, don’t use your own — list your DO if there is no store manager.",
    contact: { name: "Terry", phone: "(540) 836-6926" },
  },

  managementContacts: {
    formTopics: [
      { text: "W2 requests", href: "@crew/forms#w2" },
      { text: "New hires and onboarding", href: "@manage/hr#new-hire" },
      { text: "Raises and promotions", href: "@manage/hr#promotion" },
      { text: "Terminations", href: "@manage/hr#termination-involuntary" },
      { text: "Background checks", href: "@manage/hr#background-check" },
      {
        text: "Employee personal changes (direct deposit, address, tax exemption, etc.)",
        href: "@manage/hr#personal-changes",
      },
      { text: "Retropay", href: "@manage/hr#retropay" },
      {
        text: "Store needs (uniforms, deposit slips, store extras, marketing materials)",
        href: "@manage/requests#store-needs",
      },
      { text: "Sysco credits", href: "@manage/requests#credits" },
      {
        text: "Culture needs (manager training, 14' sessions, classroom sessions, ServSafe certs, new hires — aka opening Indeed)",
        href: "@manage/requests#culture-training",
      },
      { text: "Spirit night posters", href: "@manage/requests#spirit-night" },
      { text: "Spirit night checks", href: "@manage/requests#fundraiser-check" },
      { text: "PTO requests (multi-units, managers, lead assists)", href: "@manage/requests#pto" },
      { text: "Incident reports", href: "@manage/hr#incident-report" },
    ],
    emailRouting: [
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
        to: "mookie@pg1restaurants.com",
        items: ["Issues with payroll that need to be handled immediately — or call/text Mookie"],
      },
      {
        to: "credits@pg1restaurants.com",
        items: ["Photos of everything needed in order to receive a credit"],
      },
      {
        to: "Your Director of Operations",
        items: ["Issues with vendors", "To take an item off in Behind the Counter"],
      },
    ],
    emergency:
      "Text Terry at (540) 836-6926 for any emergency maintenance. Use the MaintainX app for everything else.",
  },

  /** Store directory, verbatim from the live Contacts page. */
  stores: [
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
  ],

  /** Third-party and internal support contacts, verbatim from the live site. */
  vendors: [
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
  ],

  /**
   * The three operating priorities, carried over verbatim from the Management
   * page on the old site (where they lived inside a flattened image).
   */
  priorities: [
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
  ],

  /** The "Quick Links" logo row from the old Management page, as named links. */
  quickLinks: [
    { name: "FLEXEPOS", purpose: "Point of sale and store reporting", url: SYSTEM_URLS.flexepos },
    { name: "Harri", purpose: "Hiring, onboarding and employee records", url: SYSTEM_URLS.harri },
    { name: "Teamworx", purpose: "Scheduling and labour", url: SYSTEM_URLS.teamworx },
    { name: "CrunchTime", purpose: "Inventory, ordering and food cost", url: SYSTEM_URLS.crunchtime },
    { name: "Jersey Mike’s LMS", purpose: "Training and certifications", url: SYSTEM_URLS.lms },
    { name: "Behind the Counter", purpose: "Jersey Mike’s franchisee portal", url: SYSTEM_URLS.behindTheCounter },
    { name: "Steritech", purpose: "Food safety audits and pest control", url: SYSTEM_URLS.steritech },
    { name: "SMG", purpose: "Guest feedback reporting", url: SYSTEM_URLS.smg },
    { name: "A Closer Look", purpose: "Mystery shop results", url: SYSTEM_URLS.aCloserLook },
  ],

  /** The two Drive folders linked straight from the old Management page. */
  managementFolders: [
    { name: "Blue Book Files", body: "Operating standards and store blue book documents.", url: DRIVE.blueBook },
    { name: "Operations", body: "Day-to-day operations files, including the common mistakes guide.", url: DRIVE.operations },
  ],

  /** Leadership reading list from the old Management page. */
  bookRecs: [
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
  ],

  /** The old Misc. Files page, in its order. */
  miscFiles: [
    { name: "Customer Complaint Files", body: "PDF", url: FILES.customerComplaint },
    { name: "Door Signs", body: "Google Drive", url: DRIVE.doorSigns },
    { name: "Leadership Roles", body: "Google Drive", url: DRIVE.leadershipRoles },
    { name: "Training Guide (Full)", body: "PDF", url: FILES.trainingFull },
    { name: "Training Guide (Shortened)", body: "PDF", url: FILES.trainingShort },
    { name: "Classroom Session Sheets", body: "Google Drive", url: DRIVE.blast },
    { name: "Weekly Performance Worksheet", body: "Excel spreadsheet", url: FILES.weeklyPerformance },
    { name: "Benefits Powerpoint", body: "Google Drive", url: DRIVE.benefits },
    { name: "Benefits Flyer", body: "PDF", url: FILES.benefitsFlyer },
  ],

  /**
   * The rest of the shared Drive, as linked from the old Glossary. These are
   * already restricted by Drive’s own permissions — the site only indexes them.
   */
  driveResources: [
    { name: "Manager Guides", url: DRIVE.managerGuides },
    { name: "Policy Guide", url: DRIVE.policyGuide },
    { name: "Employee Orientation", url: DRIVE.orientation },
    { name: "BLAST Method Sheet", url: DRIVE.blast },
    { name: "Blue Book Files", url: DRIVE.blueBook },
    { name: "Common Mistake PDF", url: DRIVE.operations },
    { name: "Slicing Guide Weights", url: DRIVE.slicing },
    { name: "Charity Logos", url: DRIVE.charityLogos },
    { name: "Day of Giving Files", url: DRIVE.dayOfGiving },
    { name: "Grassrooting Efforts", url: DRIVE.grassrooting },
    { name: "Reviews / Comment Cards", url: DRIVE.reviews },
    { name: "Rapid! Pay Card Info", url: DRIVE.rapidPay },
    { name: "Stability Chart", url: STABILITY_CHART },
  ],

  systems: [
    { name: "Paychex Flex", purpose: "Payroll, paystubs, tax info", url: PAYCHEX },
    { name: "MaintainX", purpose: "Maintenance requests", url: SYSTEM_URLS.maintainx },
    { name: "Jersey Mike’s LMS", purpose: "Training and certifications", url: SYSTEM_URLS.lms },
    { name: "Menu Test (Quizlet)", purpose: "Study the menu", url: QUIZLET },
  ],

  /**
   * The old Glossary page: every term, pointed at where it now lives. Fixes
   * against the live page: "JM POS Support Phone Number" dialled Comcast;
   * "Payroll Issue" and "Graphic Design Needs" mailed the retired
   * valleysubsva.com domain; the Vantage address is the Contacts page’s
   * spelling (the Glossary had vpanalytics.com). Six entries on the live page
   * just linked to the homepage — the ones with no real destination have none.
   */
  glossary: [
    { term: "3rd Party Contacts", href: "@manage/contacts#vendors" },
    { term: "14 Ft Session Request", href: "@manage/requests#culture-training" },
    { term: "Apps Needed for Crew", href: "@crew/new-hire#apps" },
    { term: "Apps Needed for MITs", href: "@crew/new-hire#apps" },
    { term: "Background Check", href: "@manage/hr#background-check" },
    { term: "Behind The Counter Link", href: SYSTEM_URLS.behindTheCounter },
    { term: "Benefit Package Flyer", href: FILES.benefitsFlyer },
    { term: "BLAST Method Sheet", href: DRIVE.blast },
    { term: "Blue Book Files", href: DRIVE.blueBook },
    { term: "Book Recommendation", href: "@manage#book-recs" },
    { term: "Chain of Command", href: "@manage/who-to-contact" },
    { term: "Charity Contacts", href: "@manage/contacts" },
    { term: "Charity Logos", href: DRIVE.charityLogos },
    { term: "Comcast Phone Number", href: "tel:+18777617401" },
    { term: "Common Mistake PDF", href: DRIVE.operations },
    { term: "Core Value Printout", href: FILES.coreValues },
    { term: "Crew Member Training Guide", href: "@manage/files" },
    { term: "Crunchtime Link", href: SYSTEM_URLS.crunchtime },
    { term: "Culture Needs Request", href: "@manage/requests#culture-training" },
    { term: "Customer Complaint Form", href: FILES.customerComplaint },
    { term: "Day of Giving Files", href: DRIVE.dayOfGiving },
    { term: "Door Signs", href: DRIVE.doorSigns },
    { term: "DoorDash Phone Number", href: "tel:+18552228111" },
    { term: "Earring Requirement", href: "@crew/new-hire#uniform" },
    { term: "Easy Ice (Ice Machine)", href: "tel:+18663279423" },
    { term: "Email Templates" },
    { term: "Employee Orientation", href: DRIVE.orientation },
    { term: "Employee Personal Changes Form", href: "@manage/hr#personal-changes" },
    { term: "Evals (Stores)", href: FILES.storeEvals },
    { term: "Extra Meat Guide", href: FILES.extraMeat },
    { term: "Fire Departments", href: "@manage/contacts" },
    { term: "Flexepos Link", href: SYSTEM_URLS.flexepos },
    { term: "Full-time to Part-time Employee", href: "@manage/hr#promotion" },
    {
      term: "Graphic Design Needs",
      href: "mailto:mason@pg1restaurants.com?subject=I%20need%20a%20graphic%20made!",
    },
    { term: "Grassrooting Efforts", href: DRIVE.grassrooting },
    { term: "Harri Link", href: SYSTEM_URLS.harri },
    { term: "How to Page", href: DRIVE.operations },
    { term: "HR Phone Number", href: "tel:+18205871126" },
    { term: "Incident Report Form", href: "@manage/hr#incident-report" },
    {
      term: "Indeed Needs",
      href: "mailto:hiring@pg1restaurants.com?subject=Indeed/Hiring%20Needs",
    },
    { term: "Jersey Mike’s Help Desk #", href: "tel:+18775895667" },
    { term: "Jersey Mike’s Support Email", href: "mailto:support@jerseymikes.com" },
    { term: "JM POS Support Phone Number", href: "tel:+18775895667" },
    { term: "Leadership Roles Sheet", href: DRIVE.leadershipRoles },
    { term: "LMS Link", href: SYSTEM_URLS.lms },
    { term: "Maintenance Needs Requests", href: "@manage/requests#maintenance" },
    { term: "Manager Guides", href: DRIVE.managerGuides },
    { term: "Managers Email", href: "/brands/jersey-mikes" },
    { term: "Managers Phone Number", href: "@manage/contacts" },
    { term: "Marketing Requests", href: "@manage/requests#marketing" },
    { term: "Marketing Review Archives", href: `${OLD_BLOG}marketing-reviews` },
    { term: "Meet the Team", href: "/leadership" },
    { term: "Menu Test Link", href: QUIZLET },
    { term: "New Hire Info", href: "@crew/new-hire" },
    { term: "Onboard a New Hire", href: "@manage/hr#new-hire" },
    { term: "Part-time to Full-time Employee", href: "@manage/hr#promotion" },
    { term: "Pay Stub Link", href: PAYCHEX },
    {
      term: "Payroll Issue",
      href: "mailto:mookie@pg1restaurants.com?subject=Payroll%20Issue",
    },
    { term: "Pepsi Tech Phone Number", href: "tel:+18773864567" },
    { term: "Policy Guide", href: DRIVE.policyGuide },
    { term: "POS Support Phone Number", href: "tel:+18775895667" },
    { term: "Promotion to Assistant", href: "@manage/hr#promotion" },
    { term: "Promotion to MIT", href: "@manage/hr#promotion" },
    { term: "PTO Request", href: "@manage/requests#pto" },
    { term: "Raises/Promotion Form", href: "@manage/hr#promotion" },
    { term: "Rapid! Pay Card Info", href: DRIVE.rapidPay },
    { term: "Referral Flyer" },
    { term: "Retropay Form", href: "@manage/hr#retropay" },
    { term: "Reviews/Comment Cards", href: DRIVE.reviews },
    { term: "Roanoke Produce Phone Number", href: "tel:+15403435501" },
    { term: "Slicing Guide Weights", href: DRIVE.slicing },
    { term: "Spirit Night Checks Request", href: "@manage/requests#fundraiser-check" },
    { term: "Spirit Night Poster Request", href: "@manage/requests#spirit-night" },
    { term: "Stability Chart", href: STABILITY_CHART },
    { term: "Standard Produce Phone Number", href: "tel:+14342955171" },
    { term: "Store Needs Requests", href: "@manage/requests#store-needs" },
    { term: "Store Phone Numbers", href: "@manage/contacts" },
    { term: "Sub Valley Sub Text Archive", href: `${OLD_BLOG}sub-valley-sub-text` },
    { term: "Sysco Credits Form", href: "@manage/requests#credits" },
    { term: "Sysco Phone Number", href: "tel:+14348822532" },
    { term: "Terminate Employee", href: "@manage/hr#termination-involuntary" },
    { term: "Terry (Maintenance) Phone #", href: "tel:+15408366926" },
    { term: "Training Guides", href: "@manage/files" },
    { term: "UberEats Email", href: "mailto:eats-prioritysupport@uber.com" },
    { term: "UberEats Phone Number", href: "tel:+18332753287" },
    { term: "Underage Website, Worker Permit", href: "@crew/new-hire#underage" },
    { term: "Uniform Request", href: "@manage/requests#store-needs" },
    { term: "Uniform, Where to Buy?", href: "@crew/new-hire#uniform" },
    {
      term: "Vantage Tech Support Email",
      href: "mailto:subvalleysupport@vp-analytics.com?subject=Vantage%20Support",
    },
    { term: "W2 Copy Request", href: "@crew/forms#w2" },
    { term: "Weekly Performance Worksheet", href: FILES.weeklyPerformance },
  ],

  /**
   * The old Management FAQ. It had nine tabs; Technology & Systems,
   * Operations and Training were empty, so they are left out.
   */
  faq: [
    {
      title: "Catering",
      items: [
        {
          q: "How do I enter an ezCater order into the POS?",
          a: "Follow the step-by-step instructions.",
          links: [{ label: "ezCater POS instructions (PDF)", href: FILES.ezCater }],
        },
      ],
    },
    {
      title: "What do I do if…",
      items: [
        {
          q: "What do I do if there is a grill fire?",
          a: "Clear the store, call 911, then call Terry and Cliff.",
        },
      ],
    },
    {
      title: "Development & facilities",
      items: [
        {
          q: "What counts as an emergency that needs Terry immediately?",
          a: "A walk-in cooler or freezer completely stops working, there is a gas leak, or there is a grill fire (in that case also call 911 and clear everyone out of the store). In these cases, submit a maintenance request and then call Terry on (540) 836-6926.",
          links: [{ label: "Maintenance requests", href: "@manage/requests#maintenance" }],
        },
      ],
    },
    {
      title: "People & HR",
      items: [
        {
          q: "How do I submit a new hire?",
          a: "First add them to Harri and Flex, then fill out the New Hire form in the HR Center.",
          links: [{ label: "New hire form", href: "@manage/hr#new-hire" }],
        },
        {
          q: "How do I submit a termination?",
          a: "Terminate them through Harri and Flex, then submit the Voluntary or Involuntary Termination form in the HR Center, depending on whether they quit or were terminated.",
          links: [
            { label: "Voluntary termination", href: "@manage/hr#termination-voluntary" },
            { label: "Involuntary termination", href: "@manage/hr#termination-involuntary" },
          ],
        },
        {
          q: "Who do I contact about an employee issue?",
          a: "Submit a Write-up in the HR Center.",
          links: [{ label: "Write-up form", href: "@manage/hr#write-up" }],
        },
        {
          q: "Who handles benefits questions?",
          a: "Crystal — you can contact her at hr@pg1restaurants.com.",
          links: [{ label: "hr@pg1restaurants.com", href: "mailto:hr@pg1restaurants.com" }],
        },
        {
          q: "What do I do when I receive a medical bill?",
          a: "Forward it, or take a photo and send it, to Crystal at hr@pg1restaurants.com.",
          links: [{ label: "hr@pg1restaurants.com", href: "mailto:hr@pg1restaurants.com" }],
        },
      ],
    },
    {
      title: "Payroll & accounting",
      items: [
        {
          q: "What do I do if I find an error in payroll?",
          a: "Notify Andrea and Mookie.",
          links: [
            { label: "andrea@pg1restaurants.com", href: "mailto:andrea@pg1restaurants.com" },
            { label: "mookie@pg1restaurants.com", href: "mailto:mookie@pg1restaurants.com" },
          ],
        },
      ],
    },
    {
      title: "Marketing",
      items: [
        {
          q: "Who do I contact if I have a marketing opportunity — for example, someone comes into the store with a handout for sponsoring an upcoming event?",
          a: "Fill out the Marketing Opportunities request and Carol will be in touch if it’s an opportunity we will follow through with.",
          links: [{ label: "Marketing opportunities", href: "@manage/requests#marketing" }],
        },
      ],
    },
  ],
};
