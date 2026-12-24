"use client";

import Link from "next/link";
import { useState } from "react";
import type { Flow } from "../data/content";
import FlowDiagram from "./FlowDiagram";
import Icon from "./Icon";

/** One project's flow, with a switch between projects when there are several. */
export default function FlowPicker({
  flows,
  mono,
}: {
  flows: { slug: string; name: string; flow: Flow }[];
  mono: boolean;
}) {
  const [slug, setSlug] = useState(flows[0].slug);
  const current = flows.find((f) => f.slug === slug) ?? flows[0];
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {flows.length > 1 ? (
          <div
            role="group"
            aria-label="Project"
            className="grid w-full grid-cols-2 gap-1 md:-ml-1 md:flex md:w-auto"
          >
            {flows.map((f) => (
              <button
                key={f.slug}
                type="button"
                aria-pressed={f.slug === slug}
                onClick={() => setSlug(f.slug)}
                className="min-h-11 cursor-pointer rounded-lg px-3 text-left text-sm leading-tight text-(--soft) transition-colors duration-150 hover:text-white aria-pressed:bg-(--lift) aria-pressed:text-white"
              >
                {f.name}
              </button>
            ))}
          </div>
        ) : (
          <h3 className="text-[17px] font-medium">{current.name}</h3>
        )}
        <Link
          href={`/projects/${current.slug}`}
          className="inline-flex min-h-11 items-center gap-1 text-sm text-(--accent-text) hover:underline"
        >
          Project page
          <span className="sr-only"> for {current.name}</span>
          <Icon name="next" size={13} />
        </Link>
      </div>
      <FlowDiagram key={current.slug} flow={current.flow} mono={mono} />
    </>
  );
}
