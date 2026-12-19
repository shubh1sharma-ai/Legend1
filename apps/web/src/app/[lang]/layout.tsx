import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealRoot } from "@/components/motion/RevealRoot";
import { JsonLd } from "@/components/seo/JsonLd";
import { practiceAreas } from "@/lib/data/practice-areas";
import { getSite } from "@/lib/data/site";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { localizePracticeAreas } from "@/lib/i18n/localize-practice";
import { getFooterNav, getLegalNav, getPrimaryNav } from "@/lib/i18n/nav";
import { getNavMenuLinks } from "@/lib/i18n/nav-menus";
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
  // The masthead disclosure and the footer colophon both index the full set —
  // a firm's practice list is its primary navigation, not a teaser.
  const areas = localizePracticeAreas(practiceAreas, lang, dict);

  return (
    <div lang={lang} className="flex min-h-dvh flex-col bg-paper">
      <JsonLd data={organizationJsonLd(site)} />
      <Header
        lang={lang}
        phone={site.phone}
        phoneHref={site.phoneHref}
        email={site.email}
        city={site.address.city}
        nav={getPrimaryNav(lang, dict)}
        navMenus={{
          about: getNavMenuLinks(lang, dict, "about"),
          insights: getNavMenuLinks(lang, dict, "insights"),
        }}
        wordmark={dict.meta.siteName}
        practiceAreas={areas.map((area) => ({
          slug: area.slug,
          name: area.name,
          category: area.category,
        }))}
        labels={{
          getInTouch: dict.common.getInTouch,
          english: dict.common.english,
          hindi: dict.common.hindi,
          menu: dict.common.menu,
          close: dict.common.close,
          practiceAreas: dict.nav.practiceAreas,
          viewAllPracticeAreas: dict.common.browsePracticeAreas,
          corporate: dict.practiceAreas.corporate,
          disputes: dict.practiceAreas.disputes,
          established: dict.common.established.replace("{founded}", String(site.founded)),
          pagesInSection: "Pages in this section",
        }}
      />
      <main className="flex-1">
        {children}
        <Footer
          lang={lang}
          site={{
            ...site,
            positioning: lang === "hi" ? dict.meta.defaultDescription : site.positioning,
          }}
          wordmark={dict.meta.siteName}
          areas={areas}
          footerNav={getFooterNav(lang, dict)}
          legalNav={getLegalNav(lang, dict)}
          labels={{
            practiceAreas: dict.nav.practiceAreas,
            firm: dict.common.firm,
            office: dict.common.office,
            officeHours: dict.common.officeHours,
            viewAllPracticeAreas: dict.common.browsePracticeAreas,
            copyright: dict.common.copyright,
            disclaimerBlurb: dict.common.disclaimerBlurb,
            readDisclaimer: dict.common.readDisclaimer,
            colophonLead: dict.common.colophonLead,
          }}
        />
      </main>
      <RevealRoot />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(lang)};`,
        }}
      />
    </div>
  );
}
