import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getPublishedWork, getSiteMeta } from "@/lib/data-loader";
import { SITE_META } from "@/data/site-content";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_META.title,
    template: `%s | ${SITE_META.brand}`,
  },
  description: SITE_META.description,
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    type: "website",
    locale: "en_IN",
    siteName: SITE_META.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [publishedWork, siteMeta] = await Promise.all([
    getPublishedWork(),
    getSiteMeta(),
  ]);
  const hasPublishedWork = publishedWork.length > 0;

  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-surface font-sans text-navy antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar
          hasPublishedWork={hasPublishedWork}
          brandName={siteMeta.brand}
        />
        <main id="main-content">{children}</main>
        <Footer
          hasPublishedWork={hasPublishedWork}
          brandName={siteMeta.brand}
          ownerName={siteMeta.owner}
          location={siteMeta.location}
        />
      </body>
    </html>
  );
}
