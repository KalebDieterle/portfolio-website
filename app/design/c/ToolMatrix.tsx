"use client";

import { useState } from "react";
import { projects } from "../../data/content";
import { describeUse, jobsWithTools, tools } from "./chart-data";
import ProjectDetail from "./ProjectDetail";

const defaultProject =
  projects.find((p) => p.screenshots.length > 0) ?? projects[0];

function Cell({
  used,
  tool,
  on,
}: {
  used: boolean;
  tool: string;
  on: boolean;
}) {
  return (
    <td
      className={`border-l border-(--rule) p-0 text-center transition-colors duration-[240ms] ${
        on ? "bg-(--lift)" : ""
      }`}
    >
      {used && (
        <>
          <span className="sr-only">{tool}</span>
          <span
            aria-hidden
            className={`inline-block size-3.5 align-middle transition duration-[240ms] ease-spring ${
              on ? "scale-[1.6] bg-(--accent)" : "bg-(--bar)"
            }`}
          />
        </>
      )}
    </td>
  );
}

/** Wide screens: every project against every tool. */
function Matrix() {
  const [tool, setTool] = useState<string | null>(tools[0].name);
  const [slug, setSlug] = useState(defaultProject.slug);
  const project = projects.find((p) => p.slug === slug) ?? defaultProject;
  const chosen = tools.find((t) => t.name === tool);

  const cells = (used: string[]) =>
    tools.map((t) => (
      <Cell
        key={t.name}
        tool={t.name}
        used={used.includes(t.name)}
        on={t.name === tool}
      />
    ));
  const dim = (used: string[]) =>
    tool && !used.includes(tool) ? "text-(--soft)" : "";

  return (
    <div className="hidden xl:block">
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">
          Which tools each project and job used
        </caption>
        <colgroup>
          <col className="w-64" />
          {tools.map((t) => (
            <col key={t.name} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              className="pr-4 pb-3 pl-3 text-left align-bottom text-[15px] font-normal"
            >
              <span aria-live="polite">
                {chosen ? (
                  <>
                    <span className="block text-xl font-semibold text-(--accent)">
                      {chosen.name}
                    </span>
                    {describeUse(chosen)}
                  </>
                ) : (
                  "Choose a tool"
                )}
              </span>
            </th>
            {tools.map((t) => (
              <th
                key={t.name}
                scope="col"
                className="h-44 border-l border-(--rule) p-0 align-bottom font-normal"
              >
                <button
                  type="button"
                  aria-pressed={t.name === tool}
                  onClick={() => setTool(t.name === tool ? null : t.name)}
                  className={`flex h-44 w-full cursor-pointer items-center justify-center pt-3 pb-3 text-[15px] transition-colors duration-[240ms] ${
                    t.name === tool
                      ? "bg-(--lift) font-semibold text-(--accent)"
                      : "hover:bg-(--lift)/50"
                  }`}
                >
                  <span className="h-full w-6 rotate-180 text-left leading-6 whitespace-nowrap [writing-mode:vertical-rl]">
                    {t.name}
                  </span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => {
            const open = p.slug === slug;
            return (
              <tr key={p.slug} className="border-t border-(--rule)">
                <th scope="row" className="p-0 text-left font-normal">
                  <button
                    type="button"
                    aria-pressed={open}
                    onClick={() => {
                      setSlug(p.slug);
                      const calm = window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                      ).matches;
                      document
                        .getElementById("project-detail")
                        ?.scrollIntoView({
                          block: "nearest",
                          behavior: calm ? "auto" : "smooth",
                        });
                    }}
                    className={`flex h-11 w-full cursor-pointer items-center justify-between pr-3 pl-3 text-left transition-colors duration-[240ms] ${
                      open
                        ? "bg-(--ink) font-semibold text-(--ground)"
                        : `hover:bg-(--lift) ${dim(p.tools)}`
                    }`}
                  >
                    {p.name}
                  </button>
                </th>
                {cells(p.tools)}
              </tr>
            );
          })}
        </tbody>
        <tbody>
          {jobsWithTools.map((j, i) => (
            <tr
              key={j.id}
              className={
                i === 0
                  ? "border-t-2 border-(--soft)"
                  : "border-t border-(--rule)"
              }
            >
              <th
                scope="row"
                className={`h-11 pl-3 text-left font-normal ${dim(j.tools)}`}
              >
                {j.company} <span className="text-(--soft)">(job)</span>
              </th>
              {cells(j.tools)}
            </tr>
          ))}
        </tbody>
      </table>
      <div
        id="project-detail"
        aria-live="polite"
        className="min-h-[34rem] border-t border-(--rule) pt-10"
      >
        <ProjectDetail project={project} />
      </div>
    </div>
  );
}

/** Phones and tablets: pick a tool, get the list it was used in. */
function ToolFilter() {
  const [tool, setTool] = useState("");
  const [slug, setSlug] = useState<string | null>(defaultProject.slug);
  const matches = (used: string[]) => !tool || used.includes(tool);
  const chosen = tools.find((t) => t.name === tool);

  const toolLine = (used: string[]) => (
    <span className="mt-0.5 block text-[15px] leading-snug text-(--soft)">
      {used.map((t, i) => (
        <span key={t}>
          <span className={t === tool ? "font-semibold text-(--accent)" : ""}>
            {t}
          </span>
          {i < used.length - 1 && ", "}
        </span>
      ))}
    </span>
  );

  return (
    <div className="xl:hidden">
      <label htmlFor="c-tool" className="block text-[15px] text-(--soft)">
        Show work that used
      </label>
      <div className="relative mt-2">
        <select
          id="c-tool"
          value={tool}
          onChange={(e) => setTool(e.target.value)}
          className="h-13 w-full cursor-pointer appearance-none rounded-none border border-(--soft) bg-(--lift) pr-10 pl-4 text-lg font-semibold"
        >
          <option value="">Any tool</option>
          {tools.map((t) => (
            <option key={t.name} value={t.name}>
              {t.name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 fill-none stroke-current stroke-[1.5]"
        >
          <path d="M5 8l5 5 5-5" />
        </svg>
      </div>
      <p aria-live="polite" className="mt-2 min-h-6 text-[15px] text-(--soft)">
        {chosen ? `Used in ${describeUse(chosen)}` : ""}
      </p>
      <ul className="mt-4 border-b border-(--rule)">
        {projects
          .filter((p) => matches(p.tools))
          .map((p) => {
            const open = p.slug === slug;
            return (
              <li key={p.slug} className="border-t border-(--rule)">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setSlug(open ? null : p.slug)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left"
                >
                  <span>
                    <span className="block text-lg leading-snug font-semibold">
                      {p.name}
                    </span>
                    {toolLine(p.tools)}
                  </span>
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    className={`size-5 flex-none fill-none stroke-(--soft) stroke-[1.5] transition-transform duration-[240ms] ease-spring ${
                      open ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M5 8l5 5 5-5" />
                  </svg>
                </button>
                {open && (
                  <div className="pb-8">
                    <ProjectDetail project={p} heading={false} />
                  </div>
                )}
              </li>
            );
          })}
        {jobsWithTools
          .filter((j) => matches(j.tools))
          .map((j) => (
            <li key={j.id} className="border-t border-(--rule) py-3.5">
              <span className="block text-lg leading-snug font-semibold">
                {j.company}{" "}
                <span className="font-normal text-(--soft)">(job)</span>
              </span>
              {toolLine(j.tools)}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default function ToolMatrix() {
  return (
    <>
      <Matrix />
      <ToolFilter />
    </>
  );
}
