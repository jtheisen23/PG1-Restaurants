/**
 * Shapes for a brand's crew & management content. Each intranet (one per set
 * of brands that share pages and forms) is a single `Intranet` object.
 *
 * Links inside intranet content can point at other intranet pages without
 * knowing which brand is viewing them: write `@crew/forms#w2` or
 * `@manage/hr#new-hire`, and `resolveHref` turns it into /crew/<brand>/forms#w2
 * for whichever brand the page is showing.
 */

export type Link = { label: string; href: string };

export type ListItem = { text: string; href?: string };

export type FormSection = "crew" | "hr" | "requests";

/**
 * A form as the site lists it. The questions themselves live in Google Forms,
 * built by scripts/create-google-forms.gs; `env` names the variable holding
 * the published form URL, and must match the script.
 */
export type IntranetForm = {
  id: string;
  title: string;
  description: string;
  env: string;
  section: FormSection;
  sensitive?: string;
  fallbackUrl?: string;
  link?: Link;
};

export type Store = { number: string; name: string; phone: string };

export type Vendor = { name: string; phone?: string; email?: string; note?: string };

export type Resource = { name: string; url: string; body?: string };

export type GlossaryEntry = { term: string; href?: string };

export type FaqCategory = {
  title: string;
  items: { q: string; a: string; links?: Link[] }[];
};

export type ChainOfCommand = {
  intro: string;
  escalation: { issue: string; who: string }[];
  routes: { title: string; items: string[]; note?: string }[];
};

export type NewHire = {
  uniform: {
    provided: string;
    bringYourOwn: string;
    buy: Link[];
    guideline: Link;
    rules: string[];
    note: string;
  };
  payroll: { provider: string; url: string; body: string };
  benefits: { body: string; url: string };
  apps: { name: string; purpose: string; url: string }[];
  underage: { state: string; url: string; body: string }[];
  menuTest: string;
  expectations: string[];
};

export type System = { name: string; purpose: string; url: string };

/**
 * Only the forms, maintenance and an HR contact are required: brands differ in
 * how much they have, and each optional section is a page or a block that
 * simply isn't shown when it's missing (its URL returns 404).
 */
export type Intranet = {
  id: string;
  /** Which brands' teams this serves, for headings. */
  servedBy: string;

  /** Where a form card sends people while its Google Form isn't set up. */
  hrEmail: string;

  /** Wording for the management home page. */
  home: {
    /** What the management area holds, in a phrase, for links to it. */
    summary: string;
    lede: string;
    /** One line under the HR Center tile. */
    hr: string;
    /** One line under the Requests tile. */
    requests: string;
  };

  forms: IntranetForm[];

  /** One line shown above the HR Center forms. */
  hrNote?: { text: string; email: string };

  maintenance: {
    note: string;
    /** A request portal, if the brand uses one; without one, maintenance goes straight to `contact`. */
    portal?: string;
    contact: { name: string; phone: string };
  };

  /**
   * The crew area. A brand without one has management pages only, and the
   * crew picker says so.
   */
  crew?: {
    chainOfCommand: ChainOfCommand;
    newHire: NewHire;
  };

  /** The Management "Who to Contact" page. */
  managementContacts?: {
    formTopics: ListItem[];
    emailRouting: { to: string; items: string[] }[];
    emergency: string;
  };

  stores?: Store[];
  vendors?: Vendor[];

  priorities?: { title: string; body: string }[];
  quickLinks?: System[];
  managementFolders?: Resource[];
  bookRecs?: { title: string; subtitle: string; author: string; url: string }[];

  miscFiles?: Resource[];
  driveResources?: Resource[];
  systems?: System[];

  glossary?: GlossaryEntry[];
  faq?: FaqCategory[];
};
