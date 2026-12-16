// PLACEHOLDER CONTENT — replace with client-approved text before launch

export type FeesContent = {
  /** Stays true until the client has approved all of the text below. */
  isPlaceholder: boolean;
  hero: { title: string; intro: string };
  approaches: {
    title: string;
    items: { name: string; body: string; amount: string }[];
  };
  disclosure: { title: string; paragraphs: string[] };
};

const toBeConfirmed = "Placeholder: fees to be confirmed";

// TODO: client to confirm all of this, including the description of costs
// disclosure, which is legal text. No figures until the firm supplies them.
export const fees: FeesContent = {
  isPlaceholder: true,
  hero: {
    title: "How our fees work",
    intro:
      "Placeholder: a short introduction to how the firm charges and when it talks to clients about cost.",
  },
  approaches: {
    title: "Ways a matter can be charged",
    items: [
      {
        name: "Fixed fee",
        body: "Placeholder: one agreed price for a defined piece of work. The firm will explain what is included and what is not.",
        amount: toBeConfirmed,
      },
      {
        name: "Hourly rate",
        body: "Placeholder: charging for the time spent on a matter. The firm will explain whose time is charged and how it is recorded.",
        amount: toBeConfirmed,
      },
      {
        name: "Estimates",
        body: "Placeholder: an informed view of the likely total where the work cannot be fixed in advance. The firm will explain what could change it.",
        amount: toBeConfirmed,
      },
    ],
  },
  disclosure: {
    title: "Costs disclosure",
    paragraphs: [
      "Placeholder: law practices in Australia generally have to give clients information about legal costs, subject to exceptions. The rules depend on the state or territory.",
      "Placeholder: the firm will confirm which rules apply to it, what it will give you in writing, when you will receive it and what your rights are if you disagree with a bill.",
      "Placeholder: the firm will explain how expenses paid to others, such as court fees, are handled.",
    ],
  },
};
