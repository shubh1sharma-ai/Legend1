/**
 * Curated stock photography for marketing surfaces when CMS media is absent.
 * Sources: Unsplash (https://unsplash.com/license) — free for commercial use, no attribution required.
 */

export type SitePhoto = {
  src: string;
  alt: string;
  /** Unsplash photo page for license traceability */
  creditUrl: string;
};

export const homeHeroPhoto: SitePhoto = {
  src: "/images/hero-corporate-office.jpg",
  alt: "Modern corporate office workspace with natural light",
  creditUrl: "https://unsplash.com/photos/person-using-laptop-computer-on-black-table-37526070297c",
};

export const homeAboutPanelPhoto: SitePhoto = {
  src: "/images/courthouse-columns.jpg",
  alt: "Classical courthouse columns and legal architecture",
  creditUrl: "https://unsplash.com/photos/gavel-on-brown-wooden-table-4507592333",
};

export const consultationBandPhoto: SitePhoto = {
  src: "/images/conference-room.jpg",
  alt: "Professional conference room prepared for a business meeting",
  creditUrl: "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-5973dc0f32e7",
};

/** Home — “How we work” band (decorative, behind scrim). */
export const howWeWorkSectionPhoto: SitePhoto = {
  src: "/images/modern-office-interior.jpg",
  alt: "Bright professional office interior",
  creditUrl: "https://unsplash.com/photos/photo-of-lobby-f200968a6e72",
};

/** Home — feature tile icon circles (index 0–2). */
export const featureTilePhotos: SitePhoto[] = [
  {
    src: "/images/conference-room.jpg",
    alt: "Meeting room for partner-led client discussions",
    creditUrl: "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-5973dc0f32e7",
  },
  {
    src: "/images/legal-documents-desk.jpg",
    alt: "Legal documents and structured client correspondence",
    creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-3d57bc86b40",
  },
  {
    src: "/images/law-books.jpg",
    alt: "Law library volumes representing secure document handling",
    creditUrl: "https://unsplash.com/photos/books-on-brown-wooden-shelf-583bb7270b66",
  },
];

export const pageHeaderPhotos: Record<string, SitePhoto> = {
  about: {
    src: "/images/law-books.jpg",
    alt: "Law library shelves with legal volumes",
    creditUrl: "https://unsplash.com/photos/books-on-brown-wooden-shelf-583bb7270b66",
  },
  contact: {
    src: "/images/office-building.jpg",
    alt: "Contemporary office building exterior",
    creditUrl: "https://unsplash.com/photos/low-angle-photo-of-city-high-rise-buildings-f14e90ef3623",
  },
  "practice-areas": {
    src: "/images/legal-documents-desk.jpg",
    alt: "Legal documents and desk workspace",
    creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-3d57bc86b40",
  },
  gallery: {
    src: "/images/modern-office-interior.jpg",
    alt: "Bright modern office interior",
    creditUrl: "https://unsplash.com/photos/photo-of-lobby-f200968a6e72",
  },
  insights: {
    src: "/images/city-architecture.jpg",
    alt: "Urban skyline and corporate architecture",
    creditUrl: "https://unsplash.com/photos/city-buildings-under-white-sky-during-daytime-59a10b8d2000",
  },
  default: {
    src: "/images/corporate-skyline.jpg",
    alt: "Corporate city skyline at dusk",
    creditUrl: "https://unsplash.com/photos/low-angle-photo-of-city-high-rise-buildings-during-daytime-c627a92ad1ab",
  },
};

/** Decorative gallery plates when the CMS returns no uploads (no people portrayed as firm lawyers). */
export const galleryFallbackPhotos: SitePhoto[] = [
  {
    src: "/images/modern-office-interior.jpg",
    alt: "Modern office reception and workspace",
    creditUrl: "https://unsplash.com/photos/photo-of-lobby-f200968a6e72",
  },
  {
    src: "/images/conference-room.jpg",
    alt: "Conference room with presentation screen",
    creditUrl: "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-5973dc0f32e7",
  },
  {
    src: "/images/law-books.jpg",
    alt: "Law library bookshelves",
    creditUrl: "https://unsplash.com/photos/books-on-brown-wooden-shelf-583bb7270b66",
  },
  {
    src: "/images/legal-documents-desk.jpg",
    alt: "Desk with legal paperwork and laptop",
    creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-3d57bc86b40",
  },
  {
    src: "/images/corporate-skyline.jpg",
    alt: "City skyline representing corporate practice",
    creditUrl: "https://unsplash.com/photos/low-angle-photo-of-city-high-rise-buildings-during-daytime-c627a92ad1ab",
  },
  {
    src: "/images/courthouse-columns.jpg",
    alt: "Courthouse architecture and columns",
    creditUrl: "https://unsplash.com/photos/gavel-on-brown-wooden-table-4507592333",
  },
];

const practiceAreaPhotoBySlug: Record<string, SitePhoto> = {
  "mergers-and-acquisitions": {
    src: "/images/contract-signing.jpg",
    alt: "Contract documents on a meeting table",
    creditUrl: "https://unsplash.com/photos/person-holding-pencil-near-document-c8848c66ca85",
  },
  "private-equity-and-venture-capital": {
    src: "/images/financial-charts.jpg",
    alt: "Financial analytics on a display",
    creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-bebda4e38f71",
  },
  "banking-and-finance": {
    src: "/images/trading-floor.jpg",
    alt: "Financial market data visualization",
    creditUrl: "https://unsplash.com/photos/stock-market-chart-17ffb3a7f29f",
  },
  "capital-markets": {
    src: "/images/trading-floor.jpg",
    alt: "Capital markets trading screens",
    creditUrl: "https://unsplash.com/photos/stock-market-chart-17ffb3a7f29f",
  },
  "competition-law-and-antitrust": {
    src: "/images/city-architecture.jpg",
    alt: "Corporate towers representing regulated markets",
    creditUrl: "https://unsplash.com/photos/city-buildings-under-white-sky-during-daytime-59a10b8d2000",
  },
  "intellectual-property": {
    src: "/images/law-books.jpg",
    alt: "Legal reference volumes in a library",
    creditUrl: "https://unsplash.com/photos/books-on-brown-wooden-shelf-583bb7270b66",
  },
  "data-privacy-and-technology": {
    src: "/images/modern-office-interior.jpg",
    alt: "Technology-forward office environment",
    creditUrl: "https://unsplash.com/photos/photo-of-lobby-f200968a6e72",
  },
  "employment-and-labour": {
    src: "/images/conference-room.jpg",
    alt: "Workplace meeting space",
    creditUrl: "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-5973dc0f32e7",
  },
  "commercial-litigation": {
    src: "/images/courthouse-columns.jpg",
    alt: "Courthouse and litigation architecture",
    creditUrl: "https://unsplash.com/photos/gavel-on-brown-wooden-table-4507592333",
  },
  "arbitration-and-mediation": {
    src: "/images/conference-room.jpg",
    alt: "Neutral venue for dispute resolution meetings",
    creditUrl: "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-5973dc0f32e7",
  },
  "insolvency-and-restructuring": {
    src: "/images/financial-charts.jpg",
    alt: "Financial restructuring analytics",
    creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-bebda4e38f71",
  },
  "white-collar-crime-and-regulatory-enforcement": {
    src: "/images/legal-documents-desk.jpg",
    alt: "Regulatory compliance documents",
    creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-3d57bc86b40",
  },
};

export function practiceAreaPhoto(slug: string): SitePhoto {
  return (
    practiceAreaPhotoBySlug[slug] ?? {
      src: "/images/legal-documents-desk.jpg",
      alt: "Professional legal workspace",
      creditUrl: "https://unsplash.com/photos/person-using-macbook-pro-on-brown-wooden-table-3d57bc86b40",
    }
  );
}
