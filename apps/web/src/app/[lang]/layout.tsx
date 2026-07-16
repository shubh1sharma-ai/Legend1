import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getSite } from "@/lib/data/site";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePracticeAreas } from "@/lib/i18n/localize-practice";
import { getFooterNav, getLegalNav, getPrimaryNav } from "@/lib/i18n/nav";
import { organizationJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = await getDictionary(raw);

  const page = buildPageMetadata({
    lang: raw,
    path: "/",
    title: dict.meta.defaultTitle,
    description: dict.meta.defaultDescription,
  });

  return {
    ...page,
    title: {
      default: dict.meta.defaultTitle,
      template: `%s | ${dict.meta.siteName}`,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = raw as Locale;

  const [dict, site] = await Promise.all([getDictionary(lang), getSite()]);
  const areas = localizePracticeAreas(practiceAreas, lang, dict).slice(0, 6);

  return (
    <div lang={lang} className="flex min-h-full flex-col">
      <JsonLd data={organizationJsonLd(site)} />
      <Header
        lang={lang}
        phone={site.phone}
        phoneHref={site.phoneHref}
        nav={getPrimaryNav(lang, dict)}
        wordmark={dict.meta.siteName}
        labels={{
          getInTouch: dict.common.getInTouch,
          english: dict.common.english,
          hindi: dict.common.hindi,
        }}
      />
      <main className="flex-1">{children}</main>
      <Footer
        lang={lang}
        site={{
          ...site,
          positioning: lang === "hi" ? dict.meta.defaultDescription : site.positioning,
        }}
        wordmark={dict.meta.siteName}
        featuredAreas={areas}
        footerNav={getFooterNav(lang, dict)}
        legalNav={getLegalNav(lang, dict)}
        labels={{
          practiceAreas: dict.nav.practiceAreas,
          firm: lang === "hi" ? "फर्म" : "Firm",
          office: dict.common.office,
          viewAllPracticeAreas: dict.common.viewAllPracticeAreas,
          copyright: dict.common.copyright,
          disclaimerBlurb: dict.common.disclaimerBlurb,
          readDisclaimer: dict.common.readDisclaimer,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(lang)};`,
        }}
      />
    </div>
  );
}
