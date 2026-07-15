import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { legalPages } from "@/lib/data/legal";

const page = legalPages["privacy-policy"];

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
};

export default function PrivacyPolicyPage() {
  return <LegalPageLayout page={page} />;
}
