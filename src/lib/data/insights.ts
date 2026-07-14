export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
};

// Placeholder entries — replace with the firm's published insights.
export const insights: Insight[] = [
  {
    slug: "data-protection-compliance-checklist",
    title: "Building a Data Protection Compliance Programme in India",
    category: "Data Privacy & Technology",
    date: "2026-06-02",
    summary:
      "A practical overview of the governance steps businesses are prioritising as India's data protection framework comes into force.",
  },
  {
    slug: "ibc-resolution-timelines",
    title: "IBC Resolution Timelines: What Creditors Should Track",
    category: "Insolvency & Restructuring",
    date: "2026-05-18",
    summary:
      "Key procedural milestones creditors and resolution applicants should monitor through the corporate insolvency resolution process.",
  },
  {
    slug: "merger-control-thresholds",
    title: "Merger Control in India: Assessing Notification Thresholds",
    category: "Competition Law & Antitrust",
    date: "2026-04-27",
    summary:
      "How transaction parties should approach early-stage assessment of combination notification requirements before the CCI.",
  },
  {
    slug: "cross-border-investment-structuring",
    title: "Structuring Cross-Border Investment into Indian Companies",
    category: "Private Equity & Venture Capital",
    date: "2026-03-11",
    summary:
      "Considerations for foreign investors and portfolio companies when structuring inbound investment under current FEMA rules.",
  },
  {
    slug: "arbitration-clause-drafting",
    title: "Drafting Arbitration Clauses That Anticipate Disputes",
    category: "Arbitration & Mediation",
    date: "2026-02-09",
    summary:
      "Common drafting gaps in commercial contracts that complicate enforcement once a dispute has already arisen.",
  },
  {
    slug: "employer-obligations-termination",
    title: "Employer Obligations in Termination and Restructuring",
    category: "Employment & Labour",
    date: "2026-01-14",
    summary:
      "A compliance-first framework for employers navigating workforce restructuring under Indian labour law.",
  },
];
