import type { Route } from "next";

/**
 * Sub-pages of each section, shown as tabs on the left (as on kangaroo.mn).
 */
export type SectionLink = { label: string; href: Route };

export type Section = {
  title: string;
  links: SectionLink[];
};

export const sections = {
  about: {
    title: "Бидний тухай",
    links: [
      { label: "Бебрас гэж юу вэ?", href: "/about" },
      { label: "Түүх", href: "/about/history" },
      { label: "Оролцогч орнууд", href: "/about/countries" },
      { label: "Олон улсын хамтын ажиллагаа", href: "/about/community" },
    ],
  },
  contest: {
    title: "Агуулга",
    links: [
      { label: "Ангилал", href: "/contest" },
      { label: "Сорилгын бүтэц", href: "/contest/format" },
      { label: "Дүгнэх аргачлал", href: "/contest/scoring" },
      { label: "Шагнал", href: "/contest/awards" },
      { label: "Сэдвийн агуулга", href: "/contest/topics" },
    ],
  },
  tasks: {
    title: "Бодлого",
    links: [
      { label: "Жишээ бодлого", href: "/tasks" },
      { label: "Бебрас бодлого гэж юу вэ?", href: "/tasks/about" },
    ],
  },
} satisfies Record<string, Section>;

export type SectionId = keyof typeof sections;
