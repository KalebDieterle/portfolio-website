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

export type FlowKind = "source" | "step" | "table" | "output";

export interface FlowNode {
  id: string;
  label: string;
  kind: FlowKind;
  /** One plain line. General names only for private projects. */
  note: string;
  /** Position: how far along the flow, then which lane. Lanes can be fractions. */
  at: [stage: number, lane: number];
}

export interface Flow {
  nodes: FlowNode[];
  /** Pairs of node ids, in the direction the data moves. */
  edges: [from: string, to: string][];
}

export interface Column {
  name: string;
  type: string;
  /** The primary key, or the table this column points to. */
  key?: "primary" | string;
}

export interface Table {
  name: string;
  columns: Column[];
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
  /** How data moves through it. Left out when there is none to speak of. */
  flow?: Flow;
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
    flow: {
      nodes: [
        { id: "auctions", label: "Auction house", kind: "source", at: [0, 0], note: "Live auction data from the game’s public API." },
        { id: "bazaar", label: "Bazaar", kind: "source", at: [0, 1], note: "Current buy and sell offers for bulk goods." },
        { id: "mod", label: "Java mod", kind: "source", at: [0, 2], note: "Sends each completed trade from the game." },
        { id: "recorder", label: "Recorder", kind: "step", at: [1, 0.5], note: "Python service that polls the feeds and writes them in batches." },
        { id: "history", label: "Market history", kind: "table", at: [2, 0.5], note: "Parquet files split by date, read through DuckDB." },
        { id: "ledger", label: "Trade ledger", kind: "table", at: [2, 2], note: "Every buy and sale, with fees and profit worked out from it." },
        { id: "replay", label: "Replay test", kind: "step", at: [3, 0], note: "A pricing change is run against past sales before release." },
        { id: "pricing", label: "Pricing engine", kind: "step", at: [3, 1], note: "Works out what an item is worth from the recorded market." },
        { id: "panel", label: "In-game panel", kind: "output", at: [4, 0.5], note: "The mod shows prices beside the trade window." },
        { id: "dashboard", label: "Dashboard", kind: "output", at: [4, 1.5], note: "Prices, trades and profit in the browser." },
      ],
      edges: [
        ["auctions", "recorder"],
        ["bazaar", "recorder"],
        ["recorder", "history"],
        ["mod", "ledger"],
        ["history", "pricing"],
        ["history", "replay"],
        ["pricing", "panel"],
        ["pricing", "dashboard"],
        ["ledger", "dashboard"],
      ],
    },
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
    flow: {
      nodes: [
        { id: "adzuna", label: "Adzuna API", kind: "source", at: [0, 1], note: "Job postings, requested by role." },
        { id: "import", label: "Daily import", kind: "step", at: [1, 1], note: "A scheduled TypeScript job that removes duplicates and pulls out skills." },
        { id: "postings", label: "postings", kind: "table", at: [2, 0], note: "One row per job posting." },
        { id: "companies", label: "companies", kind: "table", at: [2, 1], note: "One row per company, with its location." },
        { id: "job_skills", label: "job_skills", kind: "table", at: [2, 2], note: "Links each posting to the skills it asks for." },
        { id: "train", label: "Weekly training", kind: "step", at: [3, 1.5], note: "Retrains the LightGBM salary models from the database." },
        { id: "dashboard", label: "Dashboard", kind: "output", at: [4, 0.5], note: "Next.js pages for roles, skills, companies, locations and trends." },
        { id: "predictor", label: "Salary predictor", kind: "output", at: [4, 1.5], note: "FastAPI service that returns a low, middle and high estimate." },
      ],
      edges: [
        ["adzuna", "import"],
        ["import", "postings"],
        ["import", "companies"],
        ["import", "job_skills"],
        ["postings", "train"],
        ["companies", "train"],
        ["job_skills", "train"],
        ["postings", "dashboard"],
        ["companies", "dashboard"],
        ["job_skills", "dashboard"],
        ["train", "predictor"],
      ],
    },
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
  {
    slug: "wynncraft-deal-finder",
    name: "Wynncraft deal finder",
    kind: "Trade-market tool",
    summary:
      "Finds deals on the trade market in Wynncraft, an online game built in Minecraft.",
    features: [],
    flow: {
      nodes: [
        { id: "api", label: "Market API", kind: "source", at: [0, 0.5], note: "Trade-market listings from a public API." },
        { id: "mod", label: "Java mod", kind: "source", at: [0, 2], note: "Reads the market pages and trades seen in game." },
        { id: "collector", label: "Collector", kind: "step", at: [1, 0.5], note: "Pulls new listings on a schedule and backs off after errors." },
        { id: "listings", label: "Listings", kind: "table", at: [2, 0.5], note: "Every listing seen, stored in DuckDB." },
        { id: "trades", label: "Trades", kind: "table", at: [2, 2], note: "Buys, listings and sales." },
        { id: "model", label: "Price model", kind: "step", at: [3, 0.5], note: "Estimates what each listed item would resell for." },
        { id: "panel", label: "In-game panel", kind: "output", at: [4, 0], note: "Marks deals on the trade-market page." },
        { id: "dashboard", label: "Dashboard", kind: "output", at: [4, 1.5], note: "Deals, trades and market pages in the browser." },
      ],
      edges: [
        ["api", "collector"],
        ["collector", "listings"],
        ["mod", "listings"],
        ["mod", "trades"],
        ["listings", "model"],
        ["model", "panel"],
        ["model", "dashboard"],
        ["trades", "dashboard"],
      ],
    },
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
    flow: {
      nodes: [
        { id: "clips", label: "Clip folder", kind: "source", at: [0, 1], note: "Replays saved while playing. The originals are never changed." },
        { id: "copy", label: "480p copy", kind: "step", at: [1, 1], note: "A small copy of each clip is made for judging." },
        { id: "gemini", label: "Gemini", kind: "step", at: [2, 1], note: "Watches and listens to each clip and scores the moments in it." },
        { id: "saved", label: "Saved judgments", kind: "table", at: [3, 1], note: "Results are kept on the PC, so a rerun does not pay for them again." },
        { id: "review", label: "Review", kind: "step", at: [4, 1], note: "Each moment is kept, cut or trimmed by hand." },
        { id: "video", label: "Video", kind: "output", at: [5, 0.5], note: "Rendered from the original, full-quality clips." },
        { id: "timeline", label: "Resolve timeline", kind: "output", at: [5, 1.5], note: "A DaVinci Resolve timeline for further editing." },
      ],
      edges: [
        ["clips", "copy"],
        ["copy", "gemini"],
        ["gemini", "saved"],
        ["saved", "review"],
        ["review", "video"],
        ["review", "timeline"],
      ],
    },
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
    slug: "prl-automation",
    name: "PRL Automation",
    kind: "Client work",
    summary:
      "Prepares client meeting material for a financial advisory firm.",
    features: [
      "Data from an authenticated CRM API, replacing browser scraping",
    ],
    flow: {
      nodes: [
        { id: "crm", label: "CRM API", kind: "source", at: [0, 1], note: "Read through an authenticated API." },
        { id: "python", label: "Python", kind: "step", at: [1, 1], note: "Collects the data and prepares the files." },
        { id: "material", label: "Meeting material", kind: "output", at: [2, 1], note: "Ready for the client meeting." },
      ],
      edges: [
        ["crm", "python"],
        ["python", "material"],
      ],
    },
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
];

/** Selected columns from the public schema of Job Market Analytics. */
export const jobMarketTables: Table[] = [
  {
    name: "postings",
    columns: [
      { name: "job_id", type: "text", key: "primary" },
      { name: "company_id", type: "text", key: "companies" },
      { name: "title", type: "text" },
      { name: "location", type: "text" },
      { name: "yearly_med_salary", type: "integer" },
      { name: "listed_time", type: "timestamp" },
    ],
  },
  {
    name: "companies",
    columns: [
      { name: "company_id", type: "text", key: "primary" },
      { name: "name", type: "text" },
      { name: "city", type: "text" },
      { name: "country", type: "text" },
    ],
  },
  {
    name: "job_skills",
    columns: [
      { name: "job_id", type: "text", key: "postings" },
      { name: "skill_abr", type: "text", key: "skills" },
    ],
  },
  {
    name: "skills",
    columns: [
      { name: "skill_abr", type: "text", key: "primary" },
      { name: "skill_name", type: "text" },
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
