import type { ReactNode } from "react";

import type { Picture } from "@/components/ui/figure";
import type { GroupId } from "@/content/groups";

export type Difficulty = "easy" | "medium" | "hard";

/** Topic codes printed on the official examples (bebras.org/task-examples). */
export type TopicCode = "ALG" | "STRUC" | "INF" | "USE" | "SOC";

export type TaskOption = { key: string; content: ReactNode };

export type Task = {
  slug: string;
  title: string;
  /** English title on bebras.org. */
  original: string;
  group: GroupId;
  difficulty: Difficulty;
  topics?: TopicCode[];
  /** Small picture for task lists. */
  icon: Picture;
  /** The story and pictures. */
  body: ReactNode;
  /** The question itself, shown above the options. */
  question: ReactNode;
  options?: TaskOption[];
  /**
   * When the answer choices are pictures, one per choice (the letter is drawn
   * in each). Shown 2 × 2 on phones so details stay large enough to compare.
   */
  optionPictures?: { key: string; image: Picture }[];
  answer: { key?: string; text: ReactNode };
  solution: ReactNode;
  informatics: ReactNode;
  /** The explanation was written by us: bebras.org publishes none. */
  ownSolution?: boolean;
};

export const difficultyLabel: Record<Difficulty, string> = {
  easy: "Хөнгөн",
  medium: "Дунд",
  hard: "Хүнд",
};

export const topicLabel: Record<TopicCode, string> = {
  ALG: "Алгоритм",
  STRUC: "Бүтэц ба зүй тогтол",
  INF: "Мэдээлэл",
  USE: "Компьютер ашиглах",
  SOC: "Технологи ба нийгэм",
};

/** What each topic covers, for the topics page. */
export const topicAbout: Record<TopicCode, string> = {
  ALG: "алгоритмын сэтгэлгээ, програмчлал",
  STRUC: "бүтэц, загвар, байрлал: мод, граф, хослол",
  INF: "мэдээллийг ойлгох, дүрслэх: тэмдэгт, тоо, зураг, кодлох",
  USE: "компьютерийн систем, үйлчилгээг ашиглах",
  SOC: "мэдээллийн технологи ба нийгэм: хувийн нууц, ёс зүй, хууль",
};
