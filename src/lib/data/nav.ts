export type NavItem = {
  label: string;
  href: string;
};

// Kept short deliberately — this renders in the header on one line.
export const primaryNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "Our People", href: "/people" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

// Everything in primaryNav, plus the pages that don't need top-level
// header space but still need to be easy to find — rendered in the footer.
export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: "Notable Matters", href: "/notable-matters" },
  { label: "Clients", href: "/clients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Gallery", href: "/gallery" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];
