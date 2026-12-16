import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The six skills Bebras tasks develop (WP2.1 §5), each with a small line icon.
 * The order is the one of the hero and the benefits section: first what any
 * parent knows, then what is closer to computer science.
 */
export const skills: {
  name: string;
  /** One line for a parent. */
  text: string;
  /** An example task that shows the skill. */
  task: string;
  icon: ReactNode;
}[] = [
  {
    name: "Асуудал шийдвэрлэх",
    text: "Нөхцөлөө ойлгож, хамгийн сайн шийдлийг олох.",
    task: "fast-laundry",
    // Solved: a tick in a circle.
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.7 2.7L16 9.5" />
      </>
    ),
  },
  {
    name: "Логик сэтгэлгээ",
    text: "Өгсөн мэдээллээс үндэслэлтэй дүгнэлт гаргах.",
    task: "water-supply",
    // A decision: one question, two ways on.
    icon: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <path d="M12 7.5V11M12 11l-6 5M12 11l6 5" />
        <rect x="3.5" y="16" width="5" height="5" rx="1" />
        <rect x="15.5" y="16" width="5" height="5" rx="1" />
      </>
    ),
  },
  {
    name: "Бүтээлч сэтгэлгээ",
    text: "Асуудлыг шинэ өнцгөөс харж, өөр арга хайх.",
    task: "beaver-dam",
    // A spark of an idea.
    icon: (
      <>
        <path d="M11 3l1.7 4.8L17.5 9.5l-4.8 1.7L11 16l-1.7-4.8L4.5 9.5l4.8-1.7z" />
        <path d="M18.5 15v5M16 17.5h5" />
      </>
    ),
  },
  {
    name: "Алгоритмын сэтгэлгээ",
    text: "Бодлогыг алхам алхмаар шийдэх арга гаргах.",
    task: "spherical-robot",
    // Steps, one after another.
    icon: (
      <>
        <rect x="6" y="2.5" width="12" height="4.5" rx="1.2" />
        <rect x="6" y="9.75" width="12" height="4.5" rx="1.2" />
        <rect x="6" y="17" width="12" height="4.5" rx="1.2" />
        <path d="M12 7v2.75M12 14.25V17" />
      </>
    ),
  },
  {
    name: "Зүй тогтол таних",
    text: "Ижил төстэй, давтагддаг зүйлийг олох.",
    task: "paper-folding",
    // A repeating pattern of shapes.
    icon: (
      <>
        <circle cx="7" cy="7" r="3" />
        <rect x="14" y="4" width="6" height="6" rx="0.5" />
        <rect x="4" y="14" width="6" height="6" rx="0.5" />
        <circle cx="17" cy="17" r="3" />
      </>
    ),
  },
  {
    name: "Мэдээлэл боловсруулах",
    text: "Мэдээллийг ялгаж, цэгцэлж, ашиглах.",
    task: "animation",
    // Data put in order.
    icon: (
      <path d="M3 20.5h18M6 20.5v-5M10.5 20.5v-8M15 20.5v-11M19.5 20.5V5" />
    ),
  },
];

export function SkillIcon({
  icon,
  className,
}: {
  icon: ReactNode;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("shrink-0 text-sky", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon}
    </svg>
  );
}
