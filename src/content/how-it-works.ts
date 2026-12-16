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
        name: "Application",
        body: "Placeholder: how to get in touch, what to tell the firm, and when to expect a reply.",
      },
      {
        name: "Engagement",
        body: "Placeholder: the checks the firm makes before it can act, and the agreement you review.",
      },
      {
        name: "Matter management",
        body: "Placeholder: how the firm works on your matter, and how and how often it will keep you informed.",
      },
      {
        name: "Final consultation",
        body: "Placeholder: how the firm goes through the outcome and your final documents with you.",
      },
      {
        name: "Completion",
        body: "Placeholder: how you receive your documents and final account, and how the matter is closed.",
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
