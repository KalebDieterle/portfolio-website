"use client";

import { useState } from "react";
import { getProject, jobMarketTables } from "../data/content";
import Icon from "./Icon";

const project = getProject("job-market-analytics")!;
/** Columns found in more than one table: the ones that join them. */
const joins = new Set(
  jobMarketTables
    .flatMap((t) => t.columns.map((c) => c.name))
    .filter((name, i, all) => all.indexOf(name) !== i),
);

/** The project's real tables. Picking a key shows where else it appears. */
export default function TableCards() {
  const [key, setKey] = useState("job_id");
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4">
        <h3 className="text-[17px] font-medium">
          {project.name}
          <span className="font-normal text-(--soft)">, selected columns</span>
        </h3>
        <a
          href={project.repoUrl}
          className="inline-flex min-h-11 items-center gap-1 text-sm text-(--accent-text) hover:underline"
        >
          Code on GitHub <Icon name="out" size={13} />
        </a>
      </div>
      <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr]">
        {jobMarketTables.map((table) => (
          <table
            key={table.name}
            className="w-full border-separate border-spacing-0 overflow-hidden rounded-lg border border-(--rule) bg-[#26272c] font-mono text-[12.5px]"
          >
            <caption className="sr-only">{table.name}</caption>
            <thead>
              <tr>
                <th
                  colSpan={2}
                  scope="colgroup"
                  className="bg-(--lift) px-3 py-2 text-left text-[13px] font-medium"
                >
                  {table.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {table.columns.map((c) => {
                const on = c.name === key;
                return (
                  <tr key={c.name} className={on ? "bg-[#1d2f45]" : ""}>
                    <th
                      scope="row"
                      className="border-t border-(--rule) p-0 text-left font-normal"
                    >
                      {joins.has(c.name) ? (
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setKey(c.name)}
                          className={`h-9 w-full cursor-pointer px-3 text-left ${on ? "text-(--accent-text)" : "underline decoration-white/35 underline-offset-4"}`}
                        >
                          {c.name}
                        </button>
                      ) : (
                        <span className="flex h-9 items-center px-3">
                          {c.name}
                        </span>
                      )}
                    </th>
                    <td className="border-t border-(--rule) pr-3 text-right text-(--soft)">
                      {c.type}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ))}
      </div>
    </>
  );
}
