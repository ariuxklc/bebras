import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";

import { SiteBanner, SitePhoneBar } from "@/components/layout/site-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";

import "./globals.css";

// The brand font (BR03). cyrillic-ext carries Mongolian Ө and Ү.
const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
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
    title: siteConfig.fullName,
    description: siteConfig.description,
    url: "/",
    images: [
      {
        url: "/share.png",
        width: 1200,
        height: 630,
        alt: siteConfig.fullName,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${notoSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-xl bg-sky px-4 py-3 font-display text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Үндсэн агуулга руу шилжих
        </a>
        <SiteBanner />
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <SitePhoneBar />
        {/* Vercel Web Analytics: page views without cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
