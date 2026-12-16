// PLACEHOLDER CONTENT — replace with client-approved text before launch

export type ApplyContent = {
  /** Stays true until the client has approved all of the text below. */
  isPlaceholder: boolean;
  hero: { title: string; intro: string };
  form: {
    title: string;
    intro: string;
    confidentialityNote: string;
    consent: string;
  };
  next: { title: string; items: string[] };
};

// TODO: client to confirm everything below, including the consent wording and
// the confidentiality note, which are legal text.
export const apply: ApplyContent = {
  isPlaceholder: true,
  hero: {
    title: "Start a new matter",
    intro:
      "Tell us what has happened, in your own words. You do not need legal language.",
  },
  form: {
    title: "Your enquiry",
    intro: "Fields are required unless marked optional.",
    confidentialityNote:
      "Please do not send confidential information or documents through this form. Sending this form does not make you a client of the firm.",
    consent:
      "Placeholder: I agree to the firm using these details to respond to my enquiry, as described in its privacy policy.",
  },
  next: {
    title: "What happens next",
    items: [
      "Placeholder: the firm reads your enquiry and checks whether it can help.",
      "Placeholder: someone contacts you to arrange a first consultation.",
      "Placeholder: if you decide to go ahead, you review an agreement before any work starts.",
    ],
  },
};
