"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import {
  contact,
  education,
  formatDate,
  formatRange,
  jobs,
  projects,
  type FlowKind,
  type Job,
  type Project,
} from "../data/content";
import Icon, { type IconName } from "./Icon";
import { search } from "./search";
import { readHash, useHash } from "./useHash";

const FOCUS =
  "focus-visible:outline-offset-1";
const ROW = `flex min-h-11 items-center gap-3 rounded-lg px-2.5 py-1.5 transition-colors duration-150 hover:bg-white/8 ${FOCUS}`;

function subscribeToClock(onChange: () => void) {
  const timer = setInterval(onChange, 5_000);
  return () => clearInterval(timer);
}
const readClock = () =>
  new Date().toLocaleTimeString("en-US", {
    timeZone: "America/Chicago",
    hour: "numeric",
    minute: "2-digit",
  });

export default function Launcher({ bold = false }: { bold?: boolean }) {
  // The open item lives in the address, so Back works and views can be linked.
  const hash = useHash();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const previous = useRef("");

  const results = search(query);
  const project = projects.find((p) => p.slug === hash);
  const job = jobs.find((j) => j.id === hash && j.points.length > 0);
  const open = project ?? job;
  const openId = project?.slug ?? job?.id ?? "";

  // Move focus with the view: into the item when it opens, back to its row when it closes.
  useEffect(() => {
    if (openId) {
      view.current?.querySelector<HTMLElement>("h2")?.focus({
        preventScroll: true,
      });
      // Opened from a row further down: bring the top of the item into view.
      if ((view.current?.getBoundingClientRect().top ?? 0) < 0)
        view.current?.scrollIntoView();
    } else if (hash === "education") {
      document.getElementById("education")?.focus();
    } else if (!hash && previous.current) {
      view.current
        ?.querySelector<HTMLElement>(`a[href="#${previous.current}"]`)
        ?.focus();
    }
    previous.current = openId;
  }, [openId, hash]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing =
        e.target instanceof HTMLElement && e.target.matches("input, textarea");
      const isShortcut =
        (e.code === "Space" && e.altKey) ||
        (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey));
      if (isShortcut) {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
      } else if (e.key === "Escape" && !typing && readHash()) {
        window.location.hash = "";
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function changeQuery(next: string) {
    setQuery(next);
    setSelected(0);
  }

  function onInputKey(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      if (query) changeQuery("");
      else if (open) window.location.hash = "";
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      const next = (selected + step + results.length) % results.length;
      setSelected(next);
      document
        .getElementById(`result-${next}`)
        ?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById(`result-${selected}`)?.click();
    }
  }

  const searching = query.trim() !== "";

  return (
    <div className="a-open rounded-2xl border border-white/12 bg-[rgb(32_32_36/0.93)] p-2.5 shadow-[0_24px_60px_rgb(0_0_0/0.5)] backdrop-blur-[30px] sm:p-3.5">
      <div
        role="search"
        className="flex h-13 items-center gap-3 rounded-xl border border-white/10 bg-white/6 pr-3 pl-4 focus-within:border-(--accent-text)"
      >
        <Icon name="search" size={19} className="text-(--soft)" />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-label="Search projects, jobs and tools"
          aria-expanded={searching}
          aria-controls="results"
          aria-autocomplete="list"
          aria-activedescendant={
            searching && results.length ? `result-${selected}` : undefined
          }
          placeholder="Search projects, jobs, tools"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => changeQuery(e.target.value)}
          onKeyDown={onInputKey}
          className="h-full min-w-0 flex-1 bg-transparent text-[17px] tracking-[-0.01em] outline-none placeholder:text-(--soft) sm:text-[19px]"
        />
        <span className="hidden items-center gap-1.5 text-xs text-(--soft) sm:flex">
          <Key>Ctrl K</Key>
        </span>
      </div>

      <p className="sr-only" role="status">
        {searching
          ? `${results.length} ${results.length === 1 ? "result" : "results"}`
          : ""}
      </p>

      <div ref={view} className="mt-2.5 scroll-mt-4 sm:mt-3">
        {searching ? (
          <div className="min-h-56">
            <div id="results" role="listbox" aria-label="Results">
              {results.map((r, i) => (
                <a
                  key={r.id}
                  id={`result-${i}`}
                  role="option"
                  aria-selected={i === selected}
                  tabIndex={-1}
                  href={r.href}
                  {...externalProps(r.href)}
                  onMouseMove={() => setSelected(i)}
                  onClick={() => {
                    changeQuery("");
                    // Already open: the hash won't change, so move focus here.
                    if (r.href === `#${openId}`)
                      requestAnimationFrame(() =>
                        view.current?.querySelector("h2")?.focus(),
                      );
                  }}
                  className="group flex min-h-12 items-center gap-3 rounded-lg px-3 py-2 aria-selected:bg-(--accent)"
                >
                  <Icon
                    name={r.icon}
                    size={18}
                    className="text-(--soft) group-aria-selected:text-white"
                  />
                  <span className="min-w-0 flex-1 truncate text-[15px] font-medium">
                    {r.name}
                  </span>
                  <span className="max-w-[55%] truncate text-[13px] text-(--soft) group-aria-selected:text-white">
                    {r.matched && isTool(r.matched) ? r.matched : r.detail}
                  </span>
                </a>
              ))}
            </div>
            {results.length === 0 && (
              <p className="px-3 py-3 text-[15px] text-(--soft)">
                No results for &ldquo;{query.trim()}&rdquo;
              </p>
            )}
          </div>
        ) : open ? (
          <div key={openId} className="a-open">
            <a
              href="#"
              className={`mb-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg pr-3 pl-1.5 text-sm text-(--soft) hover:text-white ${FOCUS}`}
            >
              <Icon name="back" size={18} /> Back
              <span className="ml-1 hidden sm:inline">
                <Key>Esc</Key>
              </span>
            </a>
            {project ? <ProjectView project={project} /> : null}
            {job ? <JobView job={job} /> : null}
          </div>
        ) : (
          <Cards bold={bold} />
        )}
      </div>
    </div>
  );
}

function Cards({ bold }: { bold: boolean }) {
  const time = useSyncExternalStore(subscribeToClock, readClock, () => "");
  const [current, ...others] = jobs;
  return (
    <div className="grid gap-2.5 sm:gap-3 lg:grid-cols-[1.25fr_1fr]">
      {bold && <ProjectTable />}
      <Card icon="project" title="Projects" hidden={bold}>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <a href={`#${p.slug}`} className={`${ROW} lg:min-h-[66px]`}>
                <Thumb project={p} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-medium">
                    {p.name}
                  </span>
                  <span className="block text-[13px] text-(--soft)">
                    {p.kind}
                  </span>
                </span>
                <span className="hidden text-[13px] text-(--soft) sm:block">
                  {p.tools.slice(0, 2).join(", ")}
                </span>
                <Icon name="next" size={14} className="text-(--soft)" />
              </a>
            </li>
          ))}
        </ul>
      </Card>

      <div
        className={
          bold
            ? "grid gap-2.5 sm:gap-3 lg:col-span-2 lg:grid-cols-[1.4fr_1fr]"
            : "flex flex-col gap-2.5 sm:gap-3"
        }
      >
        <Card icon="work" title="Work">
          <a href={`#${current.id}`} className={`${ROW} items-start py-2`}>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-medium">
                {current.role}, {current.company}
              </span>
              <span className="block text-[13px] text-(--soft)">
                {formatRange(current)}
              </span>
              <span className="mt-1.5 block text-sm text-white/80">
                {current.summary}
              </span>
            </span>
            <Icon name="next" size={14} className="mt-1 text-(--soft)" />
          </a>
          <ul>
            {others.map((j) => (
              <li key={j.id}>
                <JobRow job={j}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium">
                      {j.company}
                    </span>
                    <span className="block text-[13px] text-(--soft)">
                      {j.role}
                      {j.partTime ? ", part-time" : ""}, {formatRange(j)}
                    </span>
                  </span>
                </JobRow>
              </li>
            ))}
          </ul>
        </Card>

        <Card icon="school" title="Education" id="education">
          <ul className="grid gap-1.5 px-2.5 pb-1.5">
            {education.map((e) => (
              <li key={e.id} className="text-sm">
                {e.degree}
                <span className="block text-[13px] text-(--soft)">
                  {e.school}, {formatDate(e.finished)}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 rounded-xl bg-(--card) px-1.5 py-1 lg:col-span-2">
        {contact.map((c) => (
          <a
            key={c.id}
            href={c.href}
            {...externalProps(c.href)}
            className={`${ROW} gap-2 text-sm`}
          >
            {c.id === "email" ? c.value : c.label}
            {c.id !== "email" && (
              <Icon name="out" size={13} className="text-(--soft)" />
            )}
          </a>
        ))}
        <span className="ml-auto hidden min-h-11 items-center gap-2 px-2.5 text-[13px] text-(--soft) tabular-nums sm:flex">
          {time && (
            <>
              <Icon name="clock" size={14} /> {time} in Green Bay
            </>
          )}
        </span>
      </div>
    </div>
  );
}

/** Projects as rows: what each one reads, keeps and produces, taken from its flow. */
function ProjectTable() {
  const labels = (p: Project, kind: FlowKind) =>
    p.flow?.nodes.filter((n) => n.kind === kind).map((n) => n.label) ?? [];
  const cell = "font-mono text-[12.5px] leading-snug text-white/75";
  const columns = "lg:grid-cols-[1.25fr_1fr_1fr_1.15fr_14px] lg:gap-x-4";
  return (
    <section className="rounded-xl bg-(--card) px-1.5 pt-2.5 pb-2 lg:col-span-2">
      <div
        className={`px-2.5 pb-1.5 text-[13px] text-(--soft) lg:grid ${columns}`}
      >
        <h2 className="flex items-center gap-1.5 font-semibold">
          <Icon name="project" size={14} /> Projects
        </h2>
        {["Reads", "Stores", "Output"].map((h) => (
          <span key={h} aria-hidden className="hidden lg:block">
            {h}
          </span>
        ))}
      </div>
      <ul className="divide-y divide-(--rule) border-t border-(--rule)">
        {projects.map((p) => (
          <li key={p.slug}>
            <a
              href={`#${p.slug}`}
              className={`grid min-h-13 grid-cols-[minmax(0,1fr)_14px] items-center gap-x-3 px-2.5 py-2 transition-colors duration-150 hover:bg-white/8 ${columns} ${FOCUS}`}
            >
              <span>
                <span className="block text-[15px] font-medium">{p.name}</span>
                <span className="block text-[13px] text-(--soft)">
                  {p.kind}
                </span>
              </span>
              {(["source", "table", "output"] as const).map((kind) => (
                <span key={kind} className={`${cell} hidden lg:block`}>
                  <span className="sr-only">
                    {{ source: "Reads", table: "Stores", output: "Output" }[kind]}:{" "}
                  </span>
                  {labels(p, kind).join(", ") || "-"}
                </span>
              ))}
              <Icon name="next" size={14} className="text-(--soft)" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Jobs with nothing more to show are plain text, not links. */
function JobRow({ job, children }: { job: Job; children: ReactNode }) {
  if (job.points.length === 0)
    return <div className="flex min-h-11 px-2.5 py-1.5">{children}</div>;
  return (
    <a href={`#${job.id}`} className={ROW}>
      {children}
      <Icon name="next" size={14} className="text-(--soft)" />
    </a>
  );
}

function ProjectView({ project: p }: { project: Project }) {
  const [shot, setShot] = useState(0);
  const current = p.screenshots[shot];
  return (
    <article className="grid gap-6 px-2 pb-3 lg:grid-cols-[1fr_1.35fr] lg:gap-8">
      <div>
        <h2
          tabIndex={-1}
          className="text-[28px] leading-tight font-semibold tracking-[-0.02em] outline-none"
        >
          {p.name}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-white/85">
          {p.summary}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-(--soft)">
          {p.status}
        </p>
        <p className="mt-4 text-sm text-(--soft)">
          {p.tools.join(", ")}
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {p.screenshots.length > 0 && (
            <Button href={`/projects/${p.slug}`} primary>
              Read more<span className="sr-only"> about {p.name}</span>
            </Button>
          )}
          {p.releaseUrl && <Button href={p.releaseUrl}>Download</Button>}
          {p.repoUrl && <Button href={p.repoUrl}>Code</Button>}
        </div>
      </div>
      {current ? (
        <figure>
          <Image
            src={current.src}
            width={current.width}
            height={current.height}
            alt={current.alt}
            sizes="(min-width: 1024px) 560px, 92vw"
            className="w-full rounded-xl border border-white/10"
          />
          <figcaption className="mt-2 text-[13px] text-(--soft)">
            {current.caption}
          </figcaption>
          {p.screenshots.length > 1 && (
            <div className="mt-3 flex gap-2.5">
              {p.screenshots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show: ${s.caption}`}
                  aria-pressed={i === shot}
                  onClick={() => setShot(i)}
                  className={`h-14 w-22 cursor-pointer overflow-hidden rounded-lg border border-white/15 aria-pressed:border-(--accent-text) ${FOCUS}`}
                >
                  <Image
                    src={s.src}
                    width={s.width}
                    height={s.height}
                    alt=""
                    sizes="88px"
                    className="h-full w-full object-cover object-top-left"
                  />
                </button>
              ))}
            </div>
          )}
        </figure>
      ) : (
        p.features.length > 0 && (
          <ul className="divide-y divide-(--rule) self-start border-y border-(--rule) text-[15px]">
            {p.features.map((f) => (
              <li key={f} className="py-2.5">
                {f}
              </li>
            ))}
          </ul>
        )
      )}
    </article>
  );
}

function JobView({ job: j }: { job: Job }) {
  return (
    <article className="max-w-2xl px-2 pb-3">
      <h2
        tabIndex={-1}
        className="text-[28px] leading-tight font-semibold tracking-[-0.02em] outline-none"
      >
        {j.company}
      </h2>
      <p className="mt-1 text-base text-(--soft)">
        {j.role}
        {j.partTime ? ", part-time" : ""}, {formatRange(j)}
      </p>
      <ul className="mt-4 divide-y divide-white/10 border-y border-white/10 text-[15px]">
        {j.points.map((point) => (
          <li key={point} className="py-2.5">
            {point}
          </li>
        ))}
      </ul>
      {j.tools.length > 0 && (
        <p className="mt-4 text-sm leading-relaxed text-(--soft)">
          {j.tools.join(", ")}
        </p>
      )}
    </article>
  );
}

const projectIcons: Record<string, IconName> = {
  glance: "search",
  "skyblock-pricing": "price",
  "wynncraft-deal-finder": "tag",
  "prl-automation": "page",
};

function Thumb({ project }: { project: Project }) {
  const shot = project.screenshots[0];
  return (
    <span className="grid h-9 w-14 flex-none place-items-center overflow-hidden rounded-md border border-white/10 bg-white/5 text-(--soft)">
      {shot ? (
        <Image
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt=""
          sizes="56px"
          className="h-full w-full object-cover object-top-left"
        />
      ) : (
        <Icon name={projectIcons[project.slug] ?? "project"} size={17} />
      )}
    </span>
  );
}

function Card({
  icon,
  title,
  id,
  hidden = false,
  children,
}: {
  icon: IconName;
  title: string;
  id?: string;
  hidden?: boolean;
  children: ReactNode;
}) {
  if (hidden) return null;
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      className="rounded-xl outline-none focus:bg-white/10 bg-(--card) px-1.5 pt-2.5 pb-2 last:flex-1"
    >
      <h2 className="flex items-center gap-1.5 px-2.5 pb-1.5 text-[13px] font-semibold text-(--soft)">
        <Icon name={icon} size={14} /> {title}
      </h2>
      {children}
    </section>
  );
}

function Button({
  href,
  primary = false,
  children,
}: {
  href: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...externalProps(href)}
      className={`inline-flex min-h-11 items-center rounded-lg px-4 text-[15px] font-medium transition-colors duration-150 ${FOCUS} ${
        primary
          ? "bg-(--accent) text-white hover:bg-[#1a7fe8]"
          : "bg-white/10 hover:bg-white/16"
      }`}
    >
      {children}
    </a>
  );
}

function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-white/15 px-1.5 py-0.5 font-sans text-xs">
      {children}
    </kbd>
  );
}

function externalProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

const allTools = new Set([
  ...projects.flatMap((p) => p.tools),
  ...jobs.flatMap((j) => j.tools),
]);
const isTool = (word: string) => allTools.has(word);
