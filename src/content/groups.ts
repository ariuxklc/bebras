import { ordinalRange } from "@/lib/mn";

/**
 * The six categories (ангилал) of the Mongolian Bebras challenge, by school
 * grade. The ids follow the international Bebras age groups and stay in the
 * code: pages and links use `anchor()`, so no English name reaches the site
 * (A-01). Each category has its pale brand colour (BR03 «Ангийн зургаан
 * ангилал») and every card or chip also prints the grades, so colour is never
 * the only cue.
 */
export type GroupId =
  "pre-primary" | "primary" | "benjamins" | "cadets" | "juniors" | "seniors";

export type AgeGroup = {
  id: GroupId;
  /** Category numeral, «I ангилал» … «VI ангилал». */
  numeral: string;
  /** First and last school grade. */
  from: number;
  to: number;
  /** Example topics for this category. */
  about: string;
  /** Tailwind classes for the category fill, with blue text on it. */
  tone: string;
  /** Border in the category's darker edge colour. */
  edge: string;
  /** Ring in the category's darker edge colour. */
  ring: string;
};

export const ageGroups: AgeGroup[] = [
  {
    id: "pre-primary",
    numeral: "I",
    from: 1,
    to: 2,
    about: "Зураг, өнгө, хэлбэрийг харьцуулах.",
    tone: "bg-grade-1 text-sky",
    edge: "border-grade-1-edge",
    ring: "ring-grade-1-edge",
  },
  {
    id: "primary",
    numeral: "II",
    from: 3,
    to: 4,
    about: "Дүрэм, дараалал, үйлдлийн заавар.",
    tone: "bg-grade-2 text-sky",
    edge: "border-grade-2-edge",
    ring: "ring-grade-2-edge",
  },
  {
    id: "benjamins",
    numeral: "III",
    from: 5,
    to: 6,
    about: "Шийдвэрийн мод, программ, өгөгдлийн загвар.",
    tone: "bg-grade-3 text-sky",
    edge: "border-grade-3-edge",
    ring: "ring-grade-3-edge",
  },
  {
    id: "cadets",
    numeral: "IV",
    from: 7,
    to: 8,
    about: "Олон алхамт бодлого, хамгийн богино зам, зэрэгцээ үйлдэл.",
    tone: "bg-grade-4 text-sky",
    edge: "border-grade-4-edge",
    ring: "ring-grade-4-edge",
  },
  {
    id: "juniors",
    numeral: "V",
    from: 9,
    to: 10,
    about: "Граф, автомат, стратеги, мэдээллийн аюулгүй байдал.",
    tone: "bg-grade-5 text-sky",
    edge: "border-grade-5-edge",
    ring: "ring-grade-5-edge",
  },
  {
    id: "seniors",
    numeral: "VI",
    from: 11,
    to: 12,
    about: "Функц, программчлал, хийсвэр загвар.",
    tone: "bg-grade-6 text-sky",
    edge: "border-grade-6-edge",
    ring: "ring-grade-6-edge",
  },
];

export function getGroup(id: GroupId): AgeGroup {
  const group = ageGroups.find((g) => g.id === id);
  if (!group) throw new Error(`Unknown age group: ${id}`);
  return group;
}

/** «5–6 дугаар анги», «3–4 дүгээр анги» */
export function gradeLabel(group: AgeGroup) {
  return `${ordinalRange(group.from, group.to)} анги`;
}

/** The category's place on a page, «angi-5-6», for ids and #links. */
export function anchor(group: AgeGroup) {
  return `angi-${group.from}-${group.to}`;
}

/** «III ангилал» */
export function categoryLabel(group: AgeGroup) {
  return `${group.numeral} ангилал`;
}
