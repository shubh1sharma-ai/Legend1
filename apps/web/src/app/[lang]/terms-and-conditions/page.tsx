import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { legalPages } from "@/lib/data/legal";

const page = legalPages["terms-and-conditions"];

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
};

export default async function TermsAndConditionsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;
  return <LegalPageLayout page={page} />;
}
