import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { rootMetadataBase } from "@/lib/seo/metadata";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}
