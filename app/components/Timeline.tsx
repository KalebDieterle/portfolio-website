"use client";

import { useState, useSyncExternalStore } from "react";
import { formatDate, formatRange } from "../data/content";
import {
  degreeEntries,
  jobEntries,
  hasInexactDates,
  jobsHeldAt,
  years,
  type Entry,
} from "./chart-data";

const HATCH =
  "bg-[repeating-linear-gradient(115deg,currentColor_0_2px,transparent_2px_6px)]";

const WIDE = "(min-width: 64rem)";

/** True where the detail panel sits beside the chart (Tailwind's lg). */
function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(WIDE);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

function entryText(entry: Entry) {
  return entry.type === "job"
    ? {
        title: entry.job.company,
        sub: `${entry.job.role}${entry.job.partTime ? ", part-time" : ""}`,
        when: formatRange(entry.job),
      }
    : {
        title: entry.degree.degree,
        sub: entry.degree.school,
        when: `Finished ${formatDate(entry.degree.finished)}`,
      };
}

function YearLines({ markYear }: { markYear?: number }) {
  return (
    <span
      aria-hidden
      className="absolute inset-0 grid"
      style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}
    >
      {years.map((y) => (
        <span
          key={y}
          className={`border-l border-(--rule) transition-colors duration-[240ms] ${
            y === markYear ? "bg-(--accent-text)/20" : ""
          }`}
        />
      ))}
    </span>
  );
}

function YearLabels() {
  return (
    <div
      aria-hidden
      className="grid text-sm text-(--soft) tabular-nums"
      style={{ gridTemplateColumns: `repeat(${years.length}, 1fr)` }}
    >
      {years.map((y) => (
        <span key={y} className="border-l border-(--rule) pb-2 pl-2">
          {y}
        </span>
      ))}
    </div>
  );
}

function Detail({ entry, heading }: { entry: Entry; heading: boolean }) {
  const text = entryText(entry);
  return (
    <div
      key={entry.id}
      className="transition duration-[240ms] ease-spring starting:translate-y-1.5 starting:opacity-0"
    >
      {heading && (
        <div className="mb-5">
          <h3 className="text-[22px] leading-tight tracking-[-0.02em] font-semibold">{text.title}</h3>
          <p className="mt-1.5 text-(--soft)">
            {text.sub}
          </p>
          <p className="mt-1 text-(--accent-text)">{text.when}</p>
        </div>
      )}
      {entry.type === "job" ? (
        <>
          {entry.job.points.length === 0 && <p>{entry.job.summary}</p>}
          {entry.job.points.length > 0 && (
            <ul className="border-b border-(--rule)">
              {entry.job.points.map((p) => (
                <li key={p} className="border-t border-(--rule) py-2">
                  {p}
                </li>
              ))}
            </ul>
          )}
          {entry.job.tools.length > 0 && (
            <p className="mt-4 text-sm text-(--soft)">
              {entry.job.tools.join(", ")}
            </p>
          )}
        </>
      ) : (
        <>
          <p>Jobs at the time:</p>
          <ul className="mt-3 border-b border-(--rule)">
            {jobsHeldAt(entry.degree.finished).map((j) => (
              <li key={j.id} className="border-t border-(--rule) py-2">
                {j.company}
                <span className="text-(--soft)">, {j.role}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function Row({
  entry,
  wide,
  selected,
  open,
  markYear,
  onSelect,
}: {
  entry: Entry;
  wide: boolean;
  selected: boolean;
  open: boolean;
  markYear?: number;
  onSelect: () => void;
}) {
  const text = entryText(entry);
  const ongoing = entry.type === "job" && entry.ongoing;
  const last = entry.segments.length - 1;
  return (
    <li className="border-t border-(--rule)">
      <button
        type="button"
        aria-pressed={wide ? selected : undefined}
        aria-expanded={wide ? undefined : open}
        onClick={onSelect}
        className={`group -mx-3 grid w-[calc(100%+24px)] cursor-pointer gap-x-4 px-3 md:mx-0 md:w-full md:px-0 text-left transition-colors duration-[240ms] md:grid-cols-[13.5rem_minmax(0,1fr)] ${
          selected ? "bg-(--lift)" : "hover:bg-(--lift)/50"
        }`}
      >
        <span className="flex flex-col justify-center pt-3 md:py-3 md:pl-3">
          <span className="text-[15px] leading-snug font-medium">{text.title}</span>
          <span className="text-sm leading-snug text-(--soft)">
            {text.sub}
            <span className="md:sr-only">
              <span className="sr-only">, </span>
              <span className="block">{text.when}</span>
            </span>
          </span>
        </span>
        <span
          aria-hidden
          className="relative mt-2 block h-12 md:mt-0 md:h-auto md:min-h-16"
        >
          <YearLines markYear={markYear} />
          {entry.segments.map((s, i) =>
            entry.type === "degree" && s.exact ? (
              <span
                key={s.left}
                className={`absolute top-1/2 size-3.5 -translate-1/2 rotate-45 rounded-[3px] transition duration-[240ms] ease-spring ${
                  selected
                    ? "scale-[1.35] bg-(--accent-text)"
                    : "bg-(--bar)"
                }`}
                style={{ left: `${s.left + s.width}%` }}
              />
            ) : (
              <span
                key={s.left}
                className={`absolute top-1/2 -translate-y-1/2 transition-[height,color] duration-[240ms] ease-spring ${
                  selected ? "h-7 text-(--accent-text)" : "h-5 text-(--bar)"
                } ${s.exact ? "bg-current" : `border border-current ${HATCH}`}`}
                style={{
                  left: `${s.left}%`,
                  width: `${s.width}%`,
                  ...(ongoing && i === last
                    ? {
                        clipPath:
                          "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)",
                      }
                    : {}),
                }}
              />
            ),
          )}
        </span>
      </button>
      {open && (
        <div className="pt-4 pb-7 lg:hidden">
          <Detail entry={entry} heading={false} />
        </div>
      )}
    </li>
  );
}

export default function Timeline() {
  const entries = [...jobEntries, ...degreeEntries];
  // Beside the chart, the current job shows until something is picked. On a
  // phone the detail opens inside the chart, so it starts closed.
  const [picked, setPicked] = useState<string | null>(null);
  const wide = useWide();
  const selectedId = picked ?? (wide ? entries[0].id : null);
  const selected = entries.find((e) => e.id === selectedId) ?? entries[0];
  const markYear =
    picked &&
    selected.type === "degree" &&
    !selected.degree.finished.month
      ? selected.degree.finished.year
      : undefined;

  const group = (label: string, items: Entry[]) => (
    <div>
      <h3 className="pt-4 pb-2 text-sm text-(--soft) md:pl-3">{label}</h3>
      <ul>
        {items.map((e) => (
          <Row
            key={e.id}
            wide={wide}
            entry={e}
            selected={e.id === selectedId}
            open={e.id === picked}
            markYear={markYear}
            onSelect={() =>
              setPicked(!wide && e.id === selectedId ? null : e.id)
            }
          />
        ))}
      </ul>
    </div>
  );

  return (
    <div className="grid gap-x-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div>
        <div className="md:grid md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-x-4">
          <span aria-hidden className="hidden md:block" />
          <YearLabels />
        </div>
        <div className="border-b border-(--rule)">
          {group("Work", jobEntries)}
          {group("Degrees finished", degreeEntries)}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-sm text-(--soft)">
          <li className="flex items-center gap-2.5">
            <span aria-hidden className="h-3.5 w-8 bg-(--bar)" />
            Job
          </li>
          {hasInexactDates && (
            <li className="flex items-center gap-2.5">
              <span
                aria-hidden
                className={`h-3.5 w-8 border border-(--bar) text-(--bar) ${HATCH}`}
              />
              Sometime in that year
            </li>
          )}
          <li className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="h-3.5 w-8 bg-(--bar) [clip-path:polygon(0_0,75%_0,100%_50%,75%_100%,0_100%)]"
            />
            Still there
          </li>
          <li className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="mx-1 size-3 rotate-45 rounded-[3px] bg-(--bar)"
            />
            Degree finished
          </li>
        </ul>
      </div>
      <div
        aria-live="polite"
        className="hidden border-l border-(--rule) pl-6 lg:block"
      >
        <Detail entry={selected} heading />
      </div>
    </div>
  );
}
