export type PracticeArea = {
  slug: string;
  name: string;
  /** The visitor's problem, in their own words. */
  problem: string;
  /** Extra words a visitor might type. Used only for filtering. */
  keywords: string;
};

// TODO: client to confirm the services list, problem phrases and search words.
export const practiceAreas: PracticeArea[] = [
  {
    slug: "criminal-traffic",
    name: "Criminal & Traffic",
    problem: "I’ve been charged or fined",
    keywords:
      "police arrest arrested court bail offence charge fine speeding driving drink licence suspended assault",
  },
  {
    slug: "civil",
    name: "Civil",
    problem: "I’m in a dispute with someone",
    keywords:
      "disagreement debt owed money contract claim neighbour consumer compensation sued suing tribunal",
  },
  {
    slug: "family",
    name: "Family",
    problem: "My family is going through a change",
    keywords:
      "divorce separation separated children child custody parenting partner marriage relationship",
  },
  {
    slug: "immigration",
    name: "Immigration",
    problem: "I need help with a visa",
    keywords:
      "visa migration citizenship residency resident sponsor sponsorship refused refusal cancelled student work partner",
  },
  {
    slug: "property",
    name: "Property",
    problem: "I’m buying, selling or leasing",
    keywords:
      "house home apartment land buy sell lease rent tenant landlord conveyancing settlement mortgage",
  },
  {
    slug: "international-corporate-commercial",
    name: "International Corporate & Commercial",
    problem: "My business needs advice across borders",
    keywords:
      "company contract agreement shareholder partnership trade investment overseas import export acquisition",
  },
];

// Words that say nothing about the kind of problem.
const fillerWords = new Set(
  "a about advice am an and are at be been can do for from get got has have help i im in is it ive law lawyer legal me my need of on or our someone the to want we with".split(
    " ",
  ),
);

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 1 && !fillerWords.has(word));
}

const searchIndex = practiceAreas.map((area) => ({
  area,
  terms: words(`${area.name} ${area.problem} ${area.keywords}`),
}));

/**
 * Areas where any meaningful word in the query starts a known word, in their
 * original order. A query with no meaningful words returns every area.
 */
export function filterAreas(query: string): PracticeArea[] {
  const wanted = words(query);
  if (wanted.length === 0) return practiceAreas;

  return searchIndex
    .filter(({ terms }) =>
      wanted.some((word) => terms.some((term) => term.startsWith(word))),
    )
    .map(({ area }) => area);
}
