// PLACEHOLDER CONTENT — replace with client-approved text before launch

export type ContactContent = {
  /** Stays true until the client has approved all of the text below. */
  isPlaceholder: boolean;
  hero: { title: string; intro: string };
  image: { file: string; alt: string };
  office: { label: string; value: string }[];
  hours: { days: string; time: string }[];
  form: {
    title: string;
    intro: string;
    confidentialityNote: string;
    consent: string;
  };
};

// TODO: client to confirm everything below, including the consent wording and
// the confidentiality note, which are legal text.
export const contact: ContactContent = {
  isPlaceholder: true,
  hero: {
    title: "Get in touch",
    intro: "Choose the option closest to your situation, or send us an enquiry.",
  },
  image: {
    file: "contact/office.jpg",
    alt: "Placeholder: an office entrance with a timber door and warm light",
  },
  office: [
    { label: "Address", value: "Placeholder: office address" },
    { label: "Phone", value: "Placeholder: phone number" },
    { label: "Email", value: "Placeholder: email address" },
  ],
  hours: [
    { days: "Monday to Friday", time: "Placeholder: opening hours" },
    { days: "Saturday and Sunday", time: "Placeholder: opening hours" },
    { days: "Public holidays", time: "Placeholder: opening hours" },
  ],
  form: {
    title: "Send an enquiry",
    intro: "Fields are required unless marked optional.",
    confidentialityNote:
      "Please do not send confidential information or documents through this form. Sending an enquiry does not make you a client of the firm.",
    consent:
      "Placeholder: I agree to the firm using these details to respond to my enquiry, as described in its privacy policy.",
  },
};
