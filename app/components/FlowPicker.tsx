"use client";

import Link from "next/link";
import { useState } from "react";
import type { Flow } from "../data/content";
import FlowDiagram from "./FlowDiagram";
import Icon from "./Icon";

/** One project's flow, with a switch between projects. */
export default function FlowPicker({
  flows,
  mono,
}: {
  flows: { slug: string; name: string; shortName: string; flow: Flow }[];
  mono: boolean;
}) {
  const [slug, setSlug] = useState(flows[0].slug);
  // Switching projects plays the new one straight away.
  const [switched, setSwitched] = useState(false);
  const current = flows.find((f) => f.slug === slug) ?? flows[0];
  return (
    <>
      <div className="mb-4 md:mb-5">
        <div
          role="group"
          aria-label="Project"
          className="-ml-2 flex gap-1 md:-ml-1"
        >
          {flows.map((f) => (
            <button
              key={f.slug}
              type="button"
              aria-pressed={f.slug === slug}
              onClick={() => {
                setSlug(f.slug);
                setSwitched(true);
              }}
              className="min-h-11 cursor-pointer rounded-lg px-3 text-left text-sm leading-tight text-(--soft) transition-colors duration-150 hover:text-white aria-pressed:bg-(--lift) aria-pressed:text-white"
            >
              <span className="md:hidden">{f.shortName}</span>
              <span className="hidden md:inline">{f.name}</span>
            </button>
          ))}
        </div>
      </div>
      <FlowDiagram key={current.slug} flow={current.flow} mono={mono} playNow={switched} />
      <Link
        href={`/projects/${current.slug}`}
        className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm text-(--accent-text) hover:underline"
      >
        Project page
        <span className="sr-only"> for {current.name}</span>
        <Icon name="next" size={13} />
      </Link>
    </>
  );
}
