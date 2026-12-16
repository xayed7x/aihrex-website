// PLACEHOLDER CONTENT — replace with client-approved text before launch

export type AboutImage = {
  /** Path under `public/images/`, served from `/images/`. */
  file: string;
  alt: string;
};

export type AboutContent = {
  /** Stays true until the client has approved all of the text below. */
  isPlaceholder: boolean;
  hero: { title: string; intro: string; image: AboutImage };
  story: { title: string; paragraphs: string[] };
  values: { title: string; items: { name: string; body: string }[] };
  people: {
    title: string;
    intro: string;
    profiles: { id: string; name: string; role: string; image: AboutImage }[];
  };
  trust: { title: string; stats: { value: string; label: string }[] };
};

function profile(number: number): AboutContent["people"]["profiles"][number] {
  return {
    id: `person-${number}`,
    name: "Placeholder: name",
    role: "Placeholder: role",
    image: {
      file: `about/people/person-${number}.jpg`,
      alt: "Placeholder: portrait to be supplied by the firm",
    },
  };
}

// TODO: client to confirm everything below. Add no names, figures or claims
// that the firm has not supplied.
export const about: AboutContent = {
  isPlaceholder: true,
  hero: {
    title: "A law firm that keeps you informed",
    intro:
      "Placeholder: one or two sentences on who the firm is and who it works with.",
    image: {
      file: "about/office.jpg",
      alt: "Placeholder: a quiet office interior with a long table and warm window light",
    },
  },
  story: {
    title: "Our story",
    paragraphs: [
      "Placeholder: how and why the firm was founded.",
      "Placeholder: the kind of work the firm does today, in Australia and abroad.",
      "Placeholder: what a client can expect from working with the firm.",
    ],
  },
  values: {
    title: "What we value",
    items: [
      {
        name: "Placeholder: clarity",
        body: "Placeholder: how the firm explains a matter and what comes next.",
      },
      {
        name: "Placeholder: care",
        body: "Placeholder: how the firm treats clients at a difficult time.",
      },
      {
        name: "Placeholder: candour",
        body: "Placeholder: how the firm talks about options, time and cost.",
      },
      {
        name: "Placeholder: discretion",
        body: "Placeholder: how the firm looks after what clients tell it.",
      },
    ],
  },
  people: {
    title: "Our people",
    intro: "Placeholder: a short introduction to the team.",
    profiles: [profile(1), profile(2), profile(3), profile(4)],
  },
  trust: {
    title: "The firm at a glance",
    stats: [
      { value: "Placeholder: figure", label: "Placeholder: years in practice" },
      { value: "Placeholder: figure", label: "Placeholder: people in the team" },
      { value: "Placeholder: figure", label: "Placeholder: languages spoken" },
      { value: "Placeholder: figure", label: "Placeholder: office locations" },
    ],
  },
};
