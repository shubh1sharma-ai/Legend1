export type Opening = {
  slug: string;
  title: string;
  type: string;
  location: string;
  summary: string;
};

export const openings: Opening[] = [
  {
    slug: "associate",
    title: "Associate",
    type: "Full-time",
    location: "Delhi",
    summary:
      "We're looking for associates to work across our corporate advisory and litigation teams, with direct exposure to client matters from an early stage.",
  },
  {
    slug: "paralegal",
    title: "Paralegal",
    type: "Full-time",
    location: "Delhi",
    summary:
      "Support our partners and associates with research, documentation, and case preparation across active matters.",
  },
];
