/**
 * Everything the site says, in one place. No styling in here.
 *
 * Rules for editing:
 * - This repo is public. Nothing internal to an employer or client goes in.
 * - Only facts that can be backed up. If something is unknown, leave the
 *   optional field out; pages skip what is missing.
 */

export interface YearMonth {
  year: number;
  /** 1 to 12. Left out when only the year is known. */
  month?: number;
}

export interface Job {
  id: string;
  company: string;
  /** What the company does, when the name does not say it. */
  companyNote?: string;
  role: string;
  partTime?: boolean;
  start: YearMonth;
  /** Left out for current jobs. */
  end?: YearMonth;
  summary: string;
  points: string[];
  tools: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  finished: YearMonth;
}

export interface Screenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Two to four words: what kind of thing it is. */
  kind: string;
  /** One sentence for cards and link previews. */
  summary: string;
  problem: string;
  built: string[];
  result: string;
  /** How data or work moves through it, in order. Short labels. */
  flow: string[];
  tools: string[];
  /** Public repo. Left out when the code is private. */
  repoUrl?: string;
  /** Download page, when there is one. */
  releaseUrl?: string;
  screenshots: Screenshot[];
  /** What the marked empty frame says when there is no screenshot yet. */
  missingScreenshot?: string;
}

export interface ContactLink {
  id: "email" | "github" | "linkedin";
  label: string;
  value: string;
  href: string;
}

export const profile = {
  name: "Kaleb Dieterle",
  role: "Data Engineer",
  employer: "FielmannUSA",
  location: "Green Bay, Wisconsin",
  headline: "Data engineer in Green Bay, Wisconsin.",
  intro:
    "I build data pipelines at FielmannUSA. Outside work I build desktop apps and pricing tools.",
} as const;

export const contact: ContactLink[] = [
  {
    id: "email",
    label: "Email",
    value: "kalebdieterle@gmail.com",
    href: "mailto:kalebdieterle@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "KalebDieterle",
    href: "https://github.com/KalebDieterle",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "kaleb-dieterle",
    href: "https://www.linkedin.com/in/kaleb-dieterle-010341268/",
  },
];

/** Newest first. */
export const jobs: Job[] = [
  {
    id: "fielmann",
    company: "FielmannUSA",
    companyNote: "Retail health",
    role: "Data Engineer I",
    start: { year: 2026, month: 6 },
    summary: "Payroll data pipelines and system integrations, with checks that catch problems early.",
    points: [
      "Payroll data pipelines",
      "Reconciliation between systems",
      "Alerts when a pipeline fails",
      "System integrations",
    ],
    tools: [
      "Azure Databricks",
      "SQL Server",
      "Microsoft Fabric",
      "Power BI",
      "Python",
      "PySpark",
      "SQL",
    ],
  },
  {
    id: "ipi",
    company: "IPI Wealth Management",
    role: "Software Engineering Contractor",
    partTime: true,
    start: { year: 2025, month: 9 },
    summary: "Python automation that prepares client meeting material.",
    points: [
      "Automated the preparation of client meeting material",
      "Moved it from browser scraping to an authenticated CRM API",
    ],
    tools: ["Python", "REST APIs"],
  },
  {
    id: "fedex",
    company: "FedEx Freight",
    role: "Team Lead",
    start: { year: 2022 },
    end: { year: 2026 },
    summary: "Led a dock team while finishing two degrees.",
    points: [],
    tools: [],
  },
];

/** Newest first. */
export const education: Education[] = [
  {
    id: "culver-stockton",
    school: "Culver-Stockton College",
    degree: "B.S. Computer and Data Science",
    finished: { year: 2026 },
  },
  {
    id: "john-wood",
    school: "John Wood Community College",
    degree: "A.A., Computer Science focus",
    finished: { year: 2024 },
  },
];

export const projects: Project[] = [
  {
    slug: "glance",
    name: "Glance",
    kind: "Windows launcher",
    summary:
      "Press Alt+Space to search, with live cards underneath. A launcher and control center for Windows.",
    problem:
      "Opening something and checking on something usually means going to two different places. I wanted one panel for both, a key press away.",
    built: [
      "A search panel that opens with Alt+Space",
      "Live cards under the search box",
      "A desktop app in Tauri: Rust underneath, Svelte for the interface",
    ],
    result: "A working Windows app. The code is private.",
    flow: ["Alt+Space", "Search", "Live cards"],
    tools: ["Tauri", "Rust", "Svelte"],
    screenshots: [],
    missingScreenshot: "Glance open on the desktop",
  },
  {
    slug: "auto-clip-compiler",
    name: "Auto Clip Compiler",
    kind: "Desktop app",
    summary:
      "Turns a folder of gameplay clips into a compilation of the funny moments. Gemini watches the clips; you decide what stays.",
    problem:
      "Saving replays is easy. Going back through a folder full of them to find the few worth keeping is not.",
    built: [
      "Gemini watches and listens to each clip, then gives every moment a score and a one-line reason",
      "A review screen to keep, cut or trim each moment from the keyboard",
      "Rendering from the original files, plus a DaVinci Resolve timeline for further editing",
      "A cost estimate before anything is sent, a budget cap, and saved results so no clip is paid for twice",
    ],
    result:
      "Released for Windows with an installer. The code is public under the MIT License.",
    flow: ["Clip folder", "Gemini scores", "You review", "Finished video"],
    tools: ["Python", "Gemini API", "FFmpeg"],
    repoUrl: "https://github.com/KalebDieterle/auto-clip-compiler",
    releaseUrl:
      "https://github.com/KalebDieterle/auto-clip-compiler/releases/latest",
    screenshots: [
      {
        src: "/images/auto-clip/review.webp",
        width: 2160,
        height: 1350,
        alt: "Review screen: a grid of scored moments on the left, a player with trim handles and Keep and Cut buttons on the right.",
        caption: "Reviewing moments. Demo data.",
      },
      {
        src: "/images/auto-clip/judging.webp",
        width: 2160,
        height: 1350,
        alt: "Judging screen: 37 of 60 clips done, next to a list of clips with their scores and reasons.",
        caption: "Judging in progress. Demo data.",
      },
      {
        src: "/images/auto-clip/new-compilation.webp",
        width: 1320,
        height: 860,
        alt: "New compilation screen: folder and output settings, with the number of clips to judge and the estimated cost.",
        caption: "The cost shows before anything is sent. Demo data.",
      },
    ],
  },
  {
    slug: "skyblock-pricing",
    name: "SkyBlock pricing engine",
    kind: "Pricing engine and trade ledger",
    summary:
      "Prices items from a live auction feed and keeps a ledger of trades. SkyBlock is a Minecraft game mode with its own economy.",
    problem:
      "A new pricing rule can look right and still be wrong. I wanted to know before it was running, not after.",
    built: [
      "A reader for the live auction feed",
      "A pricing engine in Python, with DuckDB for storage",
      "A trade ledger",
      "A Java mod for the game side",
    ],
    result:
      "Every pricing change is tested against replayed historical sales before release. The code is private.",
    flow: ["Live auctions", "Pricing engine", "Replay past sales", "Release"],
    tools: ["Python", "DuckDB", "Java"],
    screenshots: [],
    missingScreenshot: "Pricing dashboard or trade ledger",
  },
  {
    slug: "wynncraft-deal-finder",
    name: "Wynncraft deal finder",
    kind: "Trade-market tool",
    summary:
      "Finds good deals on the Wynncraft trade market. Wynncraft is an online role-playing game built in Minecraft.",
    problem:
      "Good deals sit in among everything else on the trade market. Finding them by hand means checking listing after listing.",
    built: [
      "A Java mod for the game side",
      "Analysis in Python",
      "DuckDB for storage",
    ],
    result:
      "It points out the deals so I don't have to look for them. The code is private.",
    flow: ["Trade market", "Python and DuckDB", "Deals"],
    tools: ["Python", "DuckDB", "Java"],
    screenshots: [],
    missingScreenshot: "Deal list",
  },
  {
    slug: "prl-automation",
    name: "PRL Automation",
    kind: "Client work",
    summary:
      "Prepares client meeting material for a financial advisory firm.",
    problem:
      "Getting material ready for client meetings is repetitive work. The first version read it from web pages, which breaks when a page changes.",
    built: [
      "Python automation that prepares the meeting material",
      "A move from browser scraping to an authenticated CRM API",
    ],
    result:
      "CRM data now comes from the API instead of a web page. The code is private because it belongs to client work.",
    flow: ["CRM API", "Python", "Meeting material"],
    tools: ["Python", "REST APIs"],
    screenshots: [],
    missingScreenshot: "App window with no client or staff details",
  },
  {
    slug: "job-market-analytics",
    name: "Job Market Analytics",
    kind: "Senior capstone",
    summary:
      "Collects real job postings and shows what they say about skills, salaries, companies and places.",
    problem:
      "One job posting tells you little. Thousands of them, cleaned up and stored the same way, can show which skills are asked for and what they pay.",
    built: [
      "An import from the Adzuna API into a Postgres database",
      "A Next.js dashboard for roles, skills, companies, locations and trends",
      "A salary predictor that gives a low, middle and high estimate (LightGBM behind FastAPI)",
      "Browser tests with Playwright",
    ],
    result:
      "Finished as my senior capstone. The hosted version was taken down in October 2026; the code is public.",
    flow: ["Adzuna API", "Postgres", "Salary model", "Dashboard"],
    tools: ["TypeScript", "Next.js", "Postgres", "Python", "FastAPI", "LightGBM"],
    repoUrl: "https://github.com/KalebDieterle/job-postings-analysis-app",
    screenshots: [
      {
        src: "/images/job-market/overview.webp",
        width: 1904,
        height: 1080,
        alt: "Dashboard home page with totals for job postings, median salary, companies and skills.",
        caption: "The dashboard home page, before it was taken down.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function formatDate(d: YearMonth): string {
  return d.month ? `${MONTHS[d.month - 1]} ${d.year}` : String(d.year);
}

export function formatRange(job: Pick<Job, "start" | "end">): string {
  return `${formatDate(job.start)} to ${job.end ? formatDate(job.end) : "present"}`;
}
