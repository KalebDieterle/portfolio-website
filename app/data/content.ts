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
  role: string;
  partTime?: boolean;
  start: YearMonth;
  /** Left out for current jobs. */
  end?: YearMonth;
  summary?: string;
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
  /** What it does, one short phrase each. Leave empty rather than repeat the summary. */
  features: string[];
  /** Order data or work moves through it, where that says something. */
  flow?: string[];
  status: string;
  tools: string[];
  /** Public repo. Left out when the code is private. */
  repoUrl?: string;
  /** Download page, when there is one. */
  releaseUrl?: string;
  /** Pages leave the image out when this is empty. */
  screenshots: Screenshot[];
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
  headline: "Data engineer at FielmannUSA. Green Bay, Wisconsin.",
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
    role: "Data Engineer I",
    start: { year: 2026, month: 6 },
    summary: "Payroll data pipelines, reconciliation, failure alerts and system integrations for a retail health company.",
    points: [
      "Payroll data pipelines",
      "Reconciliation between systems",
      "Failure alerts",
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
      "Python automation that prepares client meeting material.",
    points: [
      "Python automation that prepares client meeting material",
      "Moved from browser scraping to an authenticated CRM API",
    ],
    tools: ["Python", "REST APIs"],
  },
  {
    id: "fedex",
    company: "FedEx Freight",
    role: "Team Lead",
    start: { year: 2022, month: 9 },
    end: { year: 2026, month: 5 },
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
      "Launcher and control center for Windows.",
    features: [
      "Search panel, opened with Alt+Space",
      "Live cards",
    ],
    status: "Private code",
    tools: ["Tauri", "Rust", "Svelte"],
    screenshots: [
      {
        src: "/images/glance/panel.webp",
        width: 2000,
        height: 1360,
        alt: "Glance panel: a search box on top, with cards for projects, the next deadline, a laptop, trades and a quick note.",
        caption: "Sample data",
      },
    ],
  },
  {
    slug: "auto-clip-compiler",
    name: "Auto Clip Compiler",
    kind: "Desktop app",
    summary:
      "Uses Gemini to find funny moments in gameplay clips and builds a compilation from them.",
    features: [
      "A score and a one-line reason for each moment",
      "Keep, cut or trim moments from the keyboard",
      "Renders from the original files, with a DaVinci Resolve timeline",
      "Cost estimate before clips are sent, and a budget cap",
      "Saved results, so the same judgment is not paid for twice",
    ],
    flow: ["Clip folder", "Gemini", "Review", "Video"],
    status: "Released for Windows. MIT License.",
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
        caption: "Review screen, demo data",
      },
      {
        src: "/images/auto-clip/judging.webp",
        width: 2160,
        height: 1350,
        alt: "Judging screen: 37 of 60 clips done, next to a list of clips with their scores and reasons.",
        caption: "Judging screen, demo data",
      },
      {
        src: "/images/auto-clip/new-compilation.webp",
        width: 1320,
        height: 860,
        alt: "New compilation screen: folder and output settings, with the number of clips to judge and the estimated cost.",
        caption: "New compilation screen, demo data",
      },
    ],
  },
  {
    slug: "skyblock-pricing",
    name: "SkyBlock pricing engine",
    kind: "Pricing and trade ledger",
    summary:
      "Prices items from a live auction feed and keeps a trade ledger, for the Minecraft game mode SkyBlock.",
    features: [
      "Live auction feed",
      "Trade ledger",
      "Java mod",
      "Pricing changes tested against past sales before release",
    ],
    flow: ["Auction feed", "Pricing engine", "Test on past sales", "Release"],
    status: "Private code",
    tools: ["Python", "DuckDB", "Java"],
    screenshots: [
      {
        src: "/images/skyblock/ledger.webp",
        width: 3000,
        height: 1034,
        alt: "Trade ledger: total profit, a chart of profit over two weeks, and figures for trades closed and best and worst day.",
        caption: "Trade ledger, sample data",
      },
    ],
  },
  {
    slug: "wynncraft-deal-finder",
    name: "Wynncraft deal finder",
    kind: "Trade-market tool",
    summary:
      "Finds deals on the trade market in Wynncraft, an online game built in Minecraft.",
    features: [],
    status: "Private code",
    tools: ["Python", "DuckDB", "Java"],
    screenshots: [
      {
        src: "/images/wynncraft/trades.webp",
        width: 2560,
        height: 1010,
        alt: "Trades page: profit made so far, a chart of profit by sale, and a form to add a trade.",
        caption: "Trades page, sample data",
      },
    ],
  },
  {
    slug: "prl-automation",
    name: "PRL Automation",
    kind: "Client work",
    summary:
      "Prepares client meeting material for a financial advisory firm.",
    features: [
      "Data from an authenticated CRM API, replacing browser scraping",
    ],
    status: "Private code",
    tools: ["Python", "REST APIs"],
    screenshots: [
      {
        src: "/images/prl-automation/app-censored.webp",
        width: 978,
        height: 533,
        alt: "App window with buttons for each step of the workflow, and settings fields whose contents are covered with gray bars.",
        caption: "App window, private details covered",
      },
    ],
  },
  {
    slug: "job-market-analytics",
    name: "Job Market Analytics",
    kind: "Senior capstone",
    summary:
      "Dashboard of skills, salaries, companies and locations, built from job postings.",
    features: [
      "Imports postings from the Adzuna API into Postgres",
      "Pages for roles, skills, companies, locations and trends",
      "Salary predictor with a low, middle and high estimate",
      "Browser tests with Playwright",
    ],
    flow: ["Adzuna API", "Postgres", "Salary model", "Dashboard"],
    status: "Public code. The hosted version was taken down in October 2026.",
    tools: ["TypeScript", "Next.js", "Postgres", "Python", "FastAPI", "LightGBM"],
    repoUrl: "https://github.com/KalebDieterle/job-postings-analysis-app",
    screenshots: [
      {
        src: "/images/job-market/overview-crop.webp",
        width: 1904,
        height: 722,
        alt: "Dashboard home page: a menu on the left, and totals for job postings, median salary, companies and skills.",
        caption: "Home page, earlier version",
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
