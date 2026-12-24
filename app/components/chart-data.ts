import {
  education,
  jobs,
  projects,
  type Education,
  type Job,
  type YearMonth,
} from "../data/content";

/** One stretch of a bar. Percentages of the whole time axis. */
export interface Segment {
  left: number;
  width: number;
  /** False where the year is known but the month is not. */
  exact: boolean;
}

export type Entry =
  | { type: "job"; id: string; job: Job; segments: Segment[]; ongoing: boolean }
  | { type: "degree"; id: string; degree: Education; segments: Segment[] };

const allDates: YearMonth[] = [
  ...jobs.flatMap((j) => (j.end ? [j.start, j.end] : [j.start])),
  ...education.map((e) => e.finished),
];
const firstYear = Math.min(...allDates.map((d) => d.year));
const lastYear = Math.max(...allDates.map((d) => d.year));

export const years = Array.from(
  { length: lastYear - firstYear + 1 },
  (_, i) => firstYear + i,
);

const totalMonths = years.length * 12;
const yearStart = (year: number) => (year - firstYear) * 12;

function segment(from: number, to: number, exact: boolean): Segment {
  return {
    left: (from / totalMonths) * 100,
    width: ((to - from) / totalMonths) * 100,
    exact,
  };
}

function jobSegments(job: Job): Segment[] {
  const out: Segment[] = [];
  let solidFrom: number;
  if (job.start.month) {
    solidFrom = yearStart(job.start.year) + job.start.month - 1;
  } else {
    solidFrom = yearStart(job.start.year) + 12;
    out.push(segment(yearStart(job.start.year), solidFrom, false));
  }
  let solidTo = totalMonths;
  let tail: Segment | undefined;
  if (job.end?.month) {
    solidTo = yearStart(job.end.year) + job.end.month;
  } else if (job.end) {
    solidTo = yearStart(job.end.year);
    tail = segment(solidTo, solidTo + 12, false);
  }
  if (solidTo > solidFrom) out.push(segment(solidFrom, solidTo, true));
  if (tail) out.push(tail);
  return out;
}

export const jobEntries: Entry[] = jobs.map((job) => ({
  type: "job",
  id: job.id,
  job,
  segments: jobSegments(job),
  ongoing: !job.end,
}));

export const degreeEntries: Entry[] = education.map((degree) => {
  const start = yearStart(degree.finished.year);
  const { month } = degree.finished;
  return {
    type: "degree",
    id: degree.id,
    degree,
    segments: [
      month
        ? segment(start + month - 1, start + month, true)
        : segment(start, start + 12, false),
    ],
  };
});

/** Jobs held at a date. Where a month is unknown, the whole year counts. */
export function jobsHeldAt(date: YearMonth): Job[] {
  const first = (d: YearMonth) => d.year * 12 + (d.month ?? 1);
  const last = (d: YearMonth) => d.year * 12 + (d.month ?? 12);
  return jobs.filter(
    (j) =>
      first(j.start) <= last(date) && (!j.end || last(j.end) >= first(date)),
  );
}

/** Whether any date lacks its month, so the chart needs to explain hatching. */
export const hasInexactDates = allDates.some((d) => !d.month);

export const jobsWithTools = jobs.filter((j) => j.tools.length > 0);

export interface ToolUse {
  name: string;
  projects: number;
  jobs: number;
}

/** Every tool, most used first; ties keep the order they appear in. */
export const tools: ToolUse[] = [
  ...new Set([...projects, ...jobsWithTools].flatMap((x) => x.tools)),
]
  .map((name) => ({
    name,
    projects: projects.filter((p) => p.tools.includes(name)).length,
    jobs: jobsWithTools.filter((j) => j.tools.includes(name)).length,
  }))
  .sort((a, b) => b.projects + b.jobs - (a.projects + a.jobs));

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Address of a tool in the grid, e.g. #tool-sql-server. */
export const toolHash = (name: string) =>
  `tool-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export function describeUse(tool: ToolUse): string {
  const parts = [];
  if (tool.projects) parts.push(count(tool.projects, "project"));
  if (tool.jobs) parts.push(count(tool.jobs, "job"));
  return parts.join(" and ");
}
