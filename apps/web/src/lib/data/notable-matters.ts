export type NotableMatter = {
  slug: string;
  title: string;
  practiceArea: string;
  summary: string;
  year: number;
};

// Placeholder entries — the Bar Council of India's rules on advertising and
// solicitation are strict about how firms describe past matters and
// results. Do not publish specific matter names, party names, or outcomes
// without review. These entries are intentionally generic until reviewed.
export const notableMatters: NotableMatter[] = [
  {
    slug: "sample-matter-one",
    title: "Add matter title (post-review)",
    practiceArea: "Mergers & Acquisitions",
    summary:
      "A short, generic description of the matter type and the firm's role — add specifics only after compliance review.",
    year: 2025,
  },
  {
    slug: "sample-matter-two",
    title: "Add matter title (post-review)",
    practiceArea: "Insolvency & Restructuring",
    summary:
      "A short, generic description of the matter type and the firm's role — add specifics only after compliance review.",
    year: 2025,
  },
  {
    slug: "sample-matter-three",
    title: "Add matter title (post-review)",
    practiceArea: "Commercial Litigation",
    summary:
      "A short, generic description of the matter type and the firm's role — add specifics only after compliance review.",
    year: 2024,
  },
];
