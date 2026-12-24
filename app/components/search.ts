import {
  contact,
  education,
  formatDate,
  formatRange,
  jobs,
  projects,
} from "../data/content";
import { describeUse, toolHash, tools } from "./chart-data";
import type { IconName } from "./Icon";

export interface Item {
  id: string;
  icon: IconName;
  name: string;
  detail: string;
  href: string;
  /** Extra words that should match, such as tools. */
  words: string[];
}

export const items: Item[] = [
  ...projects.map((p) => ({
    id: p.slug,
    icon: "project" as const,
    name: p.name,
    detail: p.kind,
    href: `#${p.slug}`,
    words: [...p.tools, "project"],
  })),
  ...jobs.map((j) => ({
    id: j.id,
    icon: "work" as const,
    name: j.company,
    detail: `${j.role}${j.partTime ? ", part-time" : ""}, ${formatRange(j)}`,
    href: `#${j.id}`,
    words: [...j.tools, "work", "job", "experience"],
  })),
  ...education.map((e) => ({
    id: e.id,
    icon: "school" as const,
    name: e.school,
    detail: `${e.degree}, ${formatDate(e.finished)}`,
    href: "#education",
    words: ["education", "school", "degree"],
  })),
  ...contact.map((c) => ({
    id: c.id,
    icon: "contact" as const,
    name: c.label,
    detail: c.value,
    href: c.href,
    words: ["contact"],
  })),
  ...tools.map((t) => ({
    id: toolHash(t.name),
    icon: "grid" as const,
    name: t.name,
    detail: `Used in ${describeUse(t)}`,
    href: `#${toolHash(t.name)}`,
    words: ["tool"],
  })),
  {
    id: "timeline-link",
    icon: "clock",
    name: "Timeline",
    detail: "Jobs and degrees by year",
    href: "#timeline",
    words: ["work", "experience", "education"],
  },
  {
    id: "tools-link",
    icon: "grid",
    name: "Tools by project",
    detail: "What each project is made with",
    href: "#tools",
    words: ["skills", "stack"],
  },
];

export interface Result extends Item {
  /** The tool that matched, when the name did not. */
  matched?: string;
}

/** Name matches first, then details, then tools. */
export function search(query: string): Result[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const ranked: { score: number; item: Result }[] = [];
  for (const item of items) {
    const name = item.name.toLowerCase();
    const word = item.words.find((w) => w.toLowerCase().startsWith(q));
    if (name.startsWith(q)) ranked.push({ score: 0, item });
    else if (name.includes(q)) ranked.push({ score: 1, item });
    else if (word) ranked.push({ score: 2, item: { ...item, matched: word } });
    else if (item.detail.toLowerCase().includes(q))
      ranked.push({ score: 3, item });
  }
  return ranked.sort((a, b) => a.score - b.score).map((r) => r.item);
}
