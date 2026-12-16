export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Practices", href: "/practices" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Fees", href: "/fees" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const primaryAction: NavLink = {
  label: "Start a new matter",
  href: "/apply",
};
