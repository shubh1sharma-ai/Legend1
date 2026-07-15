export type Client = {
  name: string;
  sector: string;
};

// Placeholder entries — replace with the firm's actual clients (with their
// permission to be named publicly) once confirmed. Kept as sectors-served
// where a client can't be named, since client confidentiality often applies.
export const clients: Client[] = [
  { name: "Add Client Name", sector: "Manufacturing" },
  { name: "Add Client Name", sector: "Financial Services" },
  { name: "Add Client Name", sector: "Technology" },
  { name: "Add Client Name", sector: "Healthcare" },
  { name: "Add Client Name", sector: "Real Estate" },
  { name: "Add Client Name", sector: "Retail & Consumer" },
];

export const sectorsServed: string[] = [
  "Manufacturing",
  "Financial Services",
  "Technology & SaaS",
  "Healthcare & Life Sciences",
  "Real Estate & Infrastructure",
  "Retail & Consumer",
  "Media & Entertainment",
  "Energy & Natural Resources",
];
