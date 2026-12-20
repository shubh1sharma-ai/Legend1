import { apiGetOrNull } from "@/lib/api";
import { normalizeInlineCopy } from "@/lib/normalize-copy";

export type SiteHour = { days: string; time: string };
export type SiteSocial = {
  linkedin?: string;
  instagram?: string;
  facebook?: string;
};

export type Site = {
  name: string;
  shortName: string;
  tagline: string;
  positioning: string;
  founded: number;
  phone: string;
  phoneHref: string;
  email: string;
  address: {
    line1: string;
    line2?: string | null;
    city: string;
    postalCode: string;
    country: string;
  };
  hours: SiteHour[];
  social: SiteSocial;
  sectorsServed: string[];
};

/** Static fallbacks used when the API is unreachable or not yet seeded. */
export const siteDefaults: Site = {
  name: "Indo Legal Services",
  shortName: "ILS",
  tagline: "Redefining Legal Assistance.",
  positioning:
    "Indo Legal Services is a New Delhi–based corporate law firm. We advise Indian and international businesses on transactions, regulatory compliance, and commercial disputes.",
  founded: 2013,
  phone: "+91 98714 33339",
  phoneHref: "+919871433339",
  email: "info@indolegalservices.com",
  address: {
    line1: "121, Tower 11, Pocket 4, Supreme Enclave",
    line2: "Mayur Vihar Phase 1",
    city: "Delhi",
    postalCode: "110091",
    country: "India",
  },
  hours: [
    { days: "Monday – Friday", time: "10:00 AM – 7:00 PM" },
    { days: "Saturday", time: "10:00 AM – 6:00 PM" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/indo-legal-services",
    instagram: "https://www.instagram.com/indolegalservices",
    facebook: "https://www.facebook.com/indolegalservices",
  },
  sectorsServed: [
    "Manufacturing",
    "Financial Services",
    "Technology & SaaS",
    "Healthcare & Life Sciences",
    "Real Estate & Infrastructure",
    "Retail & Consumer",
    "Media & Entertainment",
    "Energy & Natural Resources",
  ],
};

/** @deprecated Prefer getSite() for live CMS values. Kept for client components. */
export const site = siteDefaults;

type SettingsApi = {
  phone: string;
  phoneHref: string;
  email: string;
  address: Site["address"];
  hours: SiteHour[];
  social: SiteSocial;
  sectorsServed: string[];
};

type HomepageApi = {
  heroTagline: string;
  heroSubheading: string;
};

export async function getSite(): Promise<Site> {
  const [settings, homepage] = await Promise.all([
    apiGetOrNull<SettingsApi>("/api/settings"),
    apiGetOrNull<HomepageApi>("/api/homepage"),
  ]);

  return {
    ...siteDefaults,
    ...(settings
      ? {
          phone: settings.phone,
          phoneHref: settings.phoneHref,
          email: settings.email,
          address: {
            line1: settings.address.line1,
            line2: settings.address.line2,
            city: settings.address.city,
            postalCode: settings.address.postalCode,
            country: settings.address.country,
          },
          hours: Array.isArray(settings.hours) ? settings.hours : siteDefaults.hours,
          social: settings.social ?? siteDefaults.social,
          sectorsServed: Array.isArray(settings.sectorsServed)
            ? settings.sectorsServed
            : siteDefaults.sectorsServed,
        }
      : {}),
    ...(homepage
      ? {
          tagline: normalizeInlineCopy(homepage.heroTagline),
          positioning: normalizeInlineCopy(homepage.heroSubheading),
        }
      : {}),
  };
}
