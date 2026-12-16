// PLACEHOLDER CONTENT — replace with client-approved text before launch

import { practiceAreas } from "@/lib/practiceAreas";

export type PracticeGroup = "individuals" | "businesses";

export type PracticeFaqItem = { question: string; answer: string };

export type Practice = {
  slug: string;
  title: string;
  group: PracticeGroup;
  summary: string;
  howWeHelp:
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string];
  faqs: [PracticeFaqItem, PracticeFaqItem, PracticeFaqItem];
  image: string;
  imageAlt: string;
  /** Set on every item until the client has approved all of its text. */
  isPlaceholder: boolean;
};

// TODO: client to confirm the grouping. Civil and Property serve both groups.
export const practiceGroups: { id: PracticeGroup; title: string }[] = [
  { id: "individuals", title: "For individuals" },
  { id: "businesses", title: "For businesses" },
];

/** Names live in `practiceAreas`, so Home and these pages cannot drift apart. */
function nameOf(slug: string): string {
  const area = practiceAreas.find((item) => item.slug === slug);
  if (!area) throw new Error(`Unknown practice area: ${slug}`);
  return area.name;
}

type PracticeText = Pick<
  Practice,
  "slug" | "group" | "summary" | "howWeHelp" | "faqs" | "imageAlt"
>;

function placeholderPractice(text: PracticeText): Practice {
  return {
    ...text,
    title: nameOf(text.slug),
    image: `/images/practices/${text.slug}.jpg`,
    isPlaceholder: true,
  };
}

// TODO: client to confirm all service descriptions and answers below.
export const practices: Practice[] = [
  placeholderPractice({
    slug: "criminal-traffic",
    group: "individuals",
    summary:
      "Placeholder: a short description of how the firm supports people who have been charged with an offence or received a traffic notice.",
    howWeHelp: [
      "Placeholder: explaining the paperwork you have received",
      "Placeholder: preparing you for a court date",
      "Placeholder: representing you in court",
      "Placeholder: help with licence matters",
    ],
    faqs: [
      {
        question: "Placeholder: what should I bring to a first conversation?",
        answer:
          "Placeholder: the firm will list the notices, letters and dates that help it understand your situation.",
      },
      {
        question: "Placeholder: what if my court date is very soon?",
        answer:
          "Placeholder: the firm will explain how to reach it for urgent matters.",
      },
      {
        question: "Placeholder: will I have to go to court?",
        answer:
          "Placeholder: the firm will explain how this is assessed for each matter.",
      },
    ],
    imageAlt:
      "Placeholder: stone columns of a building entrance in warm afternoon light",
  }),
  placeholderPractice({
    slug: "family",
    group: "individuals",
    summary:
      "Placeholder: a short description of how the firm supports people through separation, parenting arrangements and other family changes.",
    howWeHelp: [
      "Placeholder: talking through your options after a separation",
      "Placeholder: arrangements for children",
      "Placeholder: dividing property and finances",
      "Placeholder: putting an agreement in writing",
    ],
    faqs: [
      {
        question: "Placeholder: is our first conversation private?",
        answer:
          "Placeholder: the firm will explain how confidentiality applies.",
      },
      {
        question: "Placeholder: can we settle things without going to court?",
        answer:
          "Placeholder: the firm will describe the other ways a matter can be resolved.",
      },
      {
        question: "Placeholder: can I bring someone with me?",
        answer:
          "Placeholder: the firm will explain who can join you at appointments.",
      },
    ],
    imageAlt:
      "Placeholder: two cups on a wooden table beside a window in soft light",
  }),
  placeholderPractice({
    slug: "immigration",
    group: "individuals",
    summary:
      "Placeholder: a short description of how the firm supports people with visas, residency and citizenship, in Australia or from abroad.",
    howWeHelp: [
      "Placeholder: identifying which applications may be relevant",
      "Placeholder: preparing and checking your documents",
      "Placeholder: responding to requests for information",
      "Placeholder: help after a refusal or cancellation",
    ],
    faqs: [
      {
        question: "Placeholder: can you help if I am outside Australia?",
        answer:
          "Placeholder: the firm will explain how it works with clients abroad.",
      },
      {
        question: "Placeholder: my application was refused. What now?",
        answer:
          "Placeholder: the firm will explain what to send and why dates matter.",
      },
      {
        question: "Placeholder: do my documents need to be translated?",
        answer:
          "Placeholder: the firm will explain what is needed for documents in other languages.",
      },
    ],
    imageAlt:
      "Placeholder: a closed travel document and folded papers on an ivory desk",
  }),
  placeholderPractice({
    slug: "civil",
    group: "businesses",
    summary:
      "Placeholder: a short description of how the firm helps companies and people resolve disputes over contracts, money owed and other civil claims.",
    howWeHelp: [
      "Placeholder: assessing where you stand",
      "Placeholder: writing to the other side",
      "Placeholder: negotiation and mediation",
      "Placeholder: court and tribunal proceedings",
    ],
    faqs: [
      {
        question: "Placeholder: I have received a letter of demand. What now?",
        answer:
          "Placeholder: the firm will explain what to send it and how quickly it can respond.",
      },
      {
        question: "Placeholder: do you act for individuals as well?",
        answer: "Placeholder: the firm will confirm who this service is for.",
      },
      {
        question: "Placeholder: how long does a dispute take?",
        answer:
          "Placeholder: the firm will describe what affects the timeframe.",
      },
    ],
    imageAlt:
      "Placeholder: an empty meeting table with two chairs facing each other",
  }),
  placeholderPractice({
    slug: "property",
    group: "businesses",
    summary:
      "Placeholder: a short description of how the firm helps with buying, selling and leasing commercial or residential property.",
    howWeHelp: [
      "Placeholder: reviewing contracts before you sign",
      "Placeholder: negotiating terms",
      "Placeholder: leases for landlords and tenants",
      "Placeholder: managing the steps up to settlement",
    ],
    faqs: [
      {
        question: "Placeholder: when should I contact you?",
        answer:
          "Placeholder: the firm will explain at which point in a transaction to get in touch.",
      },
      {
        question: "Placeholder: can you help with a residential purchase?",
        answer: "Placeholder: the firm will confirm who this service is for.",
      },
      {
        question: "Placeholder: can you act if I live overseas?",
        answer:
          "Placeholder: the firm will explain how it works with clients abroad.",
      },
    ],
    imageAlt:
      "Placeholder: architectural detail of a sandstone facade with deep shadows",
  }),
  placeholderPractice({
    slug: "international-corporate-commercial",
    group: "businesses",
    summary:
      "Placeholder: a short description of how the firm advises Australian companies working abroad and international companies working in Australia.",
    howWeHelp: [
      "Placeholder: setting up or expanding a business",
      "Placeholder: drafting and reviewing commercial agreements",
      "Placeholder: shareholder and partnership arrangements",
      "Placeholder: cross-border transactions",
      "Placeholder: working alongside your advisers in other countries",
    ],
    faqs: [
      {
        question: "Placeholder: do you work with overseas companies?",
        answer:
          "Placeholder: the firm will describe the clients and regions it works with.",
      },
      {
        question: "Placeholder: can you work with our existing lawyers?",
        answer:
          "Placeholder: the firm will explain how it coordinates with other advisers.",
      },
      {
        question: "Placeholder: what do you need from us to begin?",
        answer:
          "Placeholder: the firm will list the company details and documents it needs.",
      },
    ],
    imageAlt:
      "Placeholder: a harbour horizon seen through tall office windows at dusk",
  }),
];

export function getPractice(slug: string): Practice | undefined {
  return practices.find((practice) => practice.slug === slug);
}

/** The other practices in the same group. */
export function relatedPractices(practice: Practice): Practice[] {
  return practices.filter(
    (other) => other.group === practice.group && other.slug !== practice.slug,
  );
}
