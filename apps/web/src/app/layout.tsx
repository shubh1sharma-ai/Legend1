import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Devanagari, Playfair_Display } from "next/font/google";
import { rootMetadataBase } from "@/lib/seo/metadata";
import "./globals.css";

/**
 * 2 + 1, plus a script sibling — see design.md § Typography.
 *
 * Playfair Display — premium editorial serif with bold, authoritative stems
 * and high legibility at display and section heading sizes.
 * Roman only — italic headers are banned (design.md § Typography).
 */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/**
 * Devanagari coverage for /hi. Neither Inter (the previous body face) nor
 * Fraunces carries Devanagari, so every Hindi glyph was falling back to whatever
 * the OS happened to supply. Scoped to :lang(hi) in globals.css.
 */
const plexDevanagari = IBM_Plex_Sans_Devanagari({
  variable: "--font-plex-deva",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  ...rootMetadataBase(),
  title: {
    default: "Indo Legal Services | Corporate Law Firm, Delhi",
    template: "%s | Indo Legal Services",
  },
  description:
    "Indo Legal Services is a Delhi-headquartered corporate law firm advising Indian and international businesses on transactions, regulation, and disputes.",
  openGraph: {
    type: "website",
    siteName: "Indo Legal Services",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Sets `html.js` before first paint. The reveal primitive keys its hidden state
 * off that class, so content is visible by default and only becomes animatable
 * once we know scripting is available — no blank page if hydration never runs.
 */
const BOOT = `document.documentElement.classList.add("js")`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${plexSans.variable} ${plexMono.variable} ${plexDevanagari.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body className="flex min-h-full flex-col bg-paper text-ink-2">{children}</body>
    </html>
  );
}
