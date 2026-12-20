import { apiGetOrNull } from "@/lib/api";
import { normalizeInlineCopy } from "@/lib/normalize-copy";

export type Differentiator = { title: string; body: string };

export type HomepageContent = {
  heroTagline: string;
  heroSubheading: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaHref: string;
  differentiators: Differentiator[];
};

const defaults: HomepageContent = {
  heroTagline: "Redefining Legal Assistance.",
  heroSubheading:
    "Indo Legal Services is a New Delhi–based corporate law firm. We advise Indian and international businesses on transactions, regulatory compliance, and commercial disputes.",
  heroPrimaryCtaLabel: "Explore Practice Areas",
  heroPrimaryCtaHref: "/practice-areas",
  heroSecondaryCtaLabel: "Speak to Our Team",
  heroSecondaryCtaHref: "/contact",
  differentiators: [
    {
      title: "Direct partner access",
      body: "Matters are led by partners, not handed off — you work directly with the lawyer accountable for the outcome.",
    },
    {
      title: "Structured client updates",
      body: "Hearing-based and milestone-based updates by email or WhatsApp, so you always know where a matter stands.",
    },
    {
      title: "Secure case access",
      body: "Password-protected access to your case files and documents, available whenever you need them.",
    },
  ],
};

export async function getHomepage(): Promise<HomepageContent> {
  const data = await apiGetOrNull<{
    heroTagline: string;
    heroSubheading: string;
    heroPrimaryCtaLabel: string;
    heroPrimaryCtaHref: string;
    heroSecondaryCtaLabel: string;
    heroSecondaryCtaHref: string;
    differentiators: Differentiator[] | null;
  }>("/api/homepage");

  if (!data) return defaults;

  return {
    heroTagline: normalizeInlineCopy(data.heroTagline),
    heroSubheading: normalizeInlineCopy(data.heroSubheading),
    heroPrimaryCtaLabel: data.heroPrimaryCtaLabel,
    heroPrimaryCtaHref: data.heroPrimaryCtaHref,
    heroSecondaryCtaLabel: data.heroSecondaryCtaLabel,
    heroSecondaryCtaHref: data.heroSecondaryCtaHref,
    differentiators: Array.isArray(data.differentiators)
      ? data.differentiators
      : defaults.differentiators,
  };
}
