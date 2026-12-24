"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "../data/content";
import { describeUse, jobsWithTools, toolHash, tools } from "./chart-data";
import Icon from "./Icon";
import { useHash } from "./useHash";

/** Which tools each project and job used. Pick a tool to see where. */
export default function ToolGrid() {
  const hash = useHash();
  const linked = tools.find((t) => toolHash(t.name) === hash)?.name;
  // A pick made here wins until the address changes.
  const [pick, setPick] = useState({ tool: tools[0].name, hash: "" });
  const tool = pick.hash === hash ? pick.tool : (linked ?? pick.tool);
  const choose = (name: string) => setPick({ tool: name, hash });

  useEffect(() => {
    if (!linked) return;
    const section = document.getElementById("tools");
    section?.scrollIntoView();
    section?.focus({ preventScroll: true });
  }, [linked]);

  return (
    <>
      <Grid tool={tool} choose={choose} />
      <Picker tool={tool} choose={choose} />
    </>
  );
}

interface Props {
  tool: string;
  choose: (name: string) => void;
}

function usedIn(name: string) {
  const tool = tools.find((t) => t.name === name);
  return tool ? describeUse(tool) : "";
}

/** Wide screens: everything against every tool. */
function Grid({ tool, choose }: Props) {
  const cells = (used: string[]) =>
    tools.map((t) => {
      const on = t.name === tool;
      return (
        <td
          key={t.name}
          className={`border-l border-(--rule) p-0 text-center ${on ? "bg-(--lift)" : ""}`}
        >
          {used.includes(t.name) && (
            <>
              <span className="sr-only">{t.name}</span>
              <span
                aria-hidden
                className={`inline-block size-3 rounded-[3px] align-middle transition duration-[240ms] ease-spring ${
                  on ? "scale-[1.5] bg-(--accent-text)" : "bg-(--bar)"
                }`}
              />
            </>
          )}
        </td>
      );
    });
  const dim = (used: string[]) => (used.includes(tool) ? "" : "text-(--soft)");

  return (
    <div className="hidden lg:block">
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">
          Which tools each project and job used
        </caption>
        <colgroup>
          <col className="w-58" />
          {tools.map((t) => (
            <col key={t.name} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <td className="pr-3 pb-3 pl-2 align-bottom text-sm text-(--soft)">
              <span aria-live="polite">
                <span className="block text-lg font-semibold text-(--accent-text)">
                  {tool}
                </span>
                {usedIn(tool)}
              </span>
            </td>
            {tools.map((t) => (
              <th
                key={t.name}
                scope="col"
                className="h-36 border-l border-(--rule) p-0 align-bottom font-normal"
              >
                <button
                  type="button"
                  aria-pressed={t.name === tool}
                  onClick={() => choose(t.name)}
                  className={`flex h-36 w-full cursor-pointer items-center justify-center rounded-t-md py-3 text-sm transition-colors duration-150 ${
                    t.name === tool
                      ? "bg-(--lift) font-semibold text-(--accent-text)"
                      : "hover:bg-(--lift)"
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
          {projects.map((p) => (
            <tr key={p.slug} className="border-t border-(--rule)">
              <th scope="row" className="p-0 text-left font-normal">
                <Link
                  href={`/projects/${p.slug}`}
                  className={`flex h-11 items-center justify-between rounded-md px-2 text-[15px] transition-colors duration-150 hover:bg-(--lift) ${dim(p.tools)}`}
                >
                  {p.name}
                  <Icon name="next" size={13} className="text-(--soft)" />
                </Link>
              </th>
              {cells(p.tools)}
            </tr>
          ))}
          {jobsWithTools.map((j) => (
            <tr key={j.id} className="border-t border-(--rule)">
              <th
                scope="row"
                className={`h-11 pl-2 text-left text-[15px] font-normal ${dim(j.tools)}`}
              >
                {j.company} <span className="text-(--soft)">(job)</span>
              </th>
              {cells(j.tools)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Phones and tablets: pick a tool, see where it was used. */
function Picker({ tool, choose }: Props) {
  return (
    <div className="lg:hidden">
      <label htmlFor="tool" className="block text-sm text-(--soft)">
        Tool
      </label>
      <div className="relative mt-1.5">
        <select
          id="tool"
          value={tool}
          onChange={(e) => choose(e.target.value)}
          className="h-12 w-full cursor-pointer appearance-none rounded-lg border border-(--rule) bg-[#2a2b30] pr-10 pl-3.5 text-[17px] font-medium"
        >
          {tools.map((t) => (
            <option key={t.name}>{t.name}</option>
          ))}
        </select>
        <Icon
          name="next"
          size={16}
          className="pointer-events-none absolute top-4 right-3.5 rotate-90 text-(--soft)"
        />
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-(--soft)">
        Used in {usedIn(tool)}
      </p>
      <ul className="mt-2 divide-y divide-(--rule) border-t border-(--rule)">
        {projects
          .filter((p) => p.tools.includes(tool))
          .map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="flex min-h-14 items-center justify-between gap-3 py-2"
              >
                <span>
                  <span className="block text-[15px] font-medium">
                    {p.name}
                  </span>
                  <span className="block text-[13px] text-(--soft)">
                    {p.kind}
                  </span>
                </span>
                <Icon name="next" size={14} className="text-(--soft)" />
              </Link>
            </li>
          ))}
        {jobsWithTools
          .filter((j) => j.tools.includes(tool))
          .map((j) => (
            <li key={j.id} className="flex min-h-14 flex-col justify-center py-2">
              <span className="text-[15px] font-medium">{j.company}</span>
              <span className="text-[13px] text-(--soft)">{j.role}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
