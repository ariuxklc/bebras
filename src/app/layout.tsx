import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Andika, Rubik } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";

import "./globals.css";

// Both fonts need cyrillic-ext: Mongolian Ө and Ү live outside basic Cyrillic.
const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["500", "600", "700"],
});

// Andika was designed by SIL for beginning readers.
const andika = Andika({
  variable: "--font-andika",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.fullName,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "mn_MN",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    url: "/",
    images: ["/brand/bebras-mongolia.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${rubik.variable} ${andika.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-xl bg-ink px-4 py-3 font-display text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Үндсэн агуулга руу шилжих
        </a>
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        {/* Vercel Web Analytics: page views without cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
