// PLACEHOLDER CONTENT — replace with client-approved text before launch

import type { PracticeFaqItem } from "@/content/practices";

export type HowItWorksContent = {
  /** Stays true until the client has approved all of the text below. */
  isPlaceholder: boolean;
  hero: { title: string; intro: string };
  steps: { title: string; items: { name: string; body: string }[] };
  faq: { title: string; items: PracticeFaqItem[] };
};

// TODO: client to confirm the steps, what happens at each, and every answer.
export const howItWorks: HowItWorksContent = {
  isPlaceholder: true,
  hero: {
    title: "What happens, step by step",
    intro:
      "Placeholder: a short introduction to working with the firm, from the first message to the end of a matter.",
  },
  steps: {
    title: "The five steps",
    items: [
      {
        name: "Enquiry",
        body: "Placeholder: how to get in touch, what to tell the firm, and when to expect a reply.",
      },
      {
        name: "First consultation",
        body: "Placeholder: who you will speak to, what will be discussed and what to bring.",
      },
      {
        name: "Engagement",
        body: "Placeholder: the checks the firm makes before it can act, and the agreement you review.",
      },
      {
        name: "Updates",
        body: "Placeholder: how and how often the firm will keep you informed while it works on your matter.",
      },
      {
        name: "Resolution",
        body: "Placeholder: how the outcome, your final documents and the final account are handled.",
      },
    ],
  },
  faq: {
    title: "Common questions",
    items: [
      {
        question: "Placeholder: how soon will I hear from you?",
        answer: "Placeholder: the firm will confirm its usual response time.",
      },
      {
        question: "Placeholder: can we meet online?",
        answer:
          "Placeholder: the firm will explain the ways it meets clients, in Australia and abroad.",
      },
      {
        question: "Placeholder: what if my matter is urgent?",
        answer:
          "Placeholder: the firm will explain how to reach it for urgent matters.",
      },
    ],
  },
};
