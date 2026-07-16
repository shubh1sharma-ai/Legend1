import type { Site } from "@/lib/data/site";
import { absoluteUrl } from "./site-url";

export function organizationJsonLd(site: Site) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LegalService"],
    name: site.name,
    alternateName: site.shortName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo.png"),
    description: site.positioning,
    foundingDate: String(site.founded),
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: [site.address.line1, site.address.line2].filter(Boolean).join(", "),
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: [
      site.social.linkedin,
      site.social.instagram,
      site.social.facebook,
    ].filter(Boolean),
    areaServed: "IN",
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  url: string;
  datePublished?: string | null;
  image?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: input.url,
    datePublished: input.datePublished ?? undefined,
    image: input.image ?? absoluteUrl("/logo-on-dark.png"),
    publisher: {
      "@type": "Organization",
      name: "Indo Legal Services",
      logo: absoluteUrl("/logo.png"),
    },
  };
}

export function jobPostingJsonLd(input: {
  title: string;
  description: string;
  datePosted: string;
  employmentType?: string;
  jobLocation: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: input.title,
    description: input.description,
    datePosted: input.datePosted,
    employmentType: input.employmentType ?? "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "Indo Legal Services",
      sameAs: absoluteUrl("/"),
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: input.jobLocation,
        addressCountry: "IN",
      },
    },
    url: input.url,
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
