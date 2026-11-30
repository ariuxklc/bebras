/**
 * Site-wide configuration. It feeds metadata, the main menu, the sitemap and
 * robots.txt.
 */
export const siteConfig = {
  name: "Бебрас",
  shortName: "Бебрас",
  /** The competition name used in Mongolia. */
  fullName: "Бебрас олон улсын компьютерийн ухааны сорилго",
  tagline: "Олон улсын компьютерийн ухааны сорилго",
  description:
    "Бебрас бол 1–12-р ангийн сурагчдад информатик, тооцооллын сэтгэлгээг сонирхолтой бодлогоор таниулдаг олон улсын сорилго. Түүх, ангилал, дүрэм болон монгол хэлээр орчуулсан жишээ бодлогууд.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "mn",
  nav: [
    { label: "Нүүр", href: "/" },
    { label: "Бидний тухай", href: "/about" },
    { label: "Агуулга", href: "/contest" },
    { label: "Бодлого", href: "/tasks" },
    { label: "Бүртгэл", href: "/register" },
    { label: "Асуулт хариулт", href: "/faq" },
    { label: "Холбоо барих", href: "/contact" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
