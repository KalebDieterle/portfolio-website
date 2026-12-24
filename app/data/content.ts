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
    summary: "Data engineering for a retail health company: payroll data pipelines, reconciliation between systems, failure alerts and system integrations.",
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
    summary:
      "Python automation that prepares client meeting material, moved from browser scraping to an authenticated CRM API.",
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
    start: { year: 2022, month: 9 },
    end: { year: 2026, month: 5 },
    summary: "Worked here while finishing two degrees.",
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
    finished: { year: 2026, month: 5 },
  },
  {
    id: "john-wood",
    school: "John Wood Community College",
    degree: "A.A., Computer Science focus",
    finished: { year: 2024, month: 5 },
  },
];

export const projects: Project[] = [
  {
    slug: "glance",
    name: "Glance",
    kind: "Windows launcher",
    summary:
      "A launcher and control center for Windows. Alt+Space opens search and live cards.",
    problem:
      "Opening something and checking on something usually means going to two different places. Glance puts both in one panel, a key press away.",
    built: [
      "A search panel that opens with Alt+Space",
      "Live cards in the same panel",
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
      "Gemini watches and listens to each clip, and every moment gets a score and a one-line reason",
      "A review screen to keep, cut or trim each moment from the keyboard",
      "Rendering from the original files, plus a DaVinci Resolve timeline for further editing",
      "A cost estimate before anything is sent, a budget cap, and saved results so the same judgment is never paid for twice",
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
      "A new pricing rule can look right and still be wrong. Testing it on past sales shows that before it goes live.",
    built: [
      "A reader for the live auction feed",
      "A pricing engine",
      "A trade ledger",
      "All of it in Python, DuckDB and a Java mod",
    ],
    result:
      "Every pricing change is tested against replayed historical sales before release. The code is private.",
    flow: ["Live auctions", "Pricing engine", "Replay past sales", "Release"],
    tools: ["Python", "DuckDB", "Java"],
    screenshots: [],
    missingScreenshot: "Trade ledger",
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
      "A finder for good deals on the trade market",
      "Python, DuckDB and a Java mod",
    ],
    result:
      "A working deal finder. The code is private.",
    flow: ["Trade market", "Python and DuckDB", "Deals"],
    tools: ["Python", "DuckDB", "Java"],
    screenshots: [],
    missingScreenshot: "Deal finder",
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
      "CRM data now comes from the API instead of a web page. The code is private.",
    flow: ["CRM API", "Python", "Meeting material"],
    tools: ["Python", "REST APIs"],
    screenshots: [
      {
        src: "/images/prl-automation/app-censored.webp",
        width: 978,
        height: 533,
        alt: "App window with buttons for each step of the workflow, and settings fields whose contents are covered with gray bars.",
        caption: "The app window. File paths and other private details are covered.",
      },
    ],
  },
  {
    slug: "job-market-analytics",
    name: "Job Market Analytics",
    kind: "Senior capstone",
    summary:
      "Collected real job postings and showed what they said about skills, salaries, companies and places.",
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
        src: "/images/job-market/overview-crop.webp",
        width: 1904,
        height: 722,
        alt: "Dashboard home page: a menu on the left, and totals for job postings, median salary, companies and skills.",
        caption: "An earlier version of the dashboard home page.",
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
