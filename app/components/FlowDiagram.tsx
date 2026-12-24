"use client";

import { useEffect, useRef, useState } from "react";
import type { Flow, FlowKind, FlowNode } from "../data/content";
import Icon, { type IconName } from "./Icon";
import { TRAVEL_MS, useFlowPlayer, type Progress } from "./useFlowPlayer";

const ICONS: Record<FlowKind, IconName> = {
  source: "source",
  step: "step",
  table: "grid",
  output: "output",
};
const NAMES: Record<FlowKind, string> = {
  source: "Source",
  step: "Step",
  table: "Storage",
  output: "Output",
};

const edgeKey = (from: string, to: string) => `${from}-${to}`;

/** Everything a node's data comes from or goes to, itself included. */
function connected(flow: Flow, id: string): Set<string> {
  const found = new Set([id]);
  for (const [near, far] of [
    [0, 1],
    [1, 0],
  ] as const) {
    const queue = [id];
    while (queue.length) {
      const at = queue.pop();
      for (const edge of flow.edges) {
        if (edge[near] === at && !found.has(edge[far])) {
          found.add(edge[far]);
          queue.push(edge[far]);
        }
      }
    }
  }
  return found;
}

/** What to light up: the edges and nodes the item has passed, or a picked node's path. */
interface Lit {
  nodes: Set<string>;
  edges: Set<string>;
}

function litRoute(route: string[], until: number): Lit {
  const passed = route.slice(0, until + 1);
  return {
    nodes: new Set(passed),
    edges: new Set(passed.slice(1).map((id, i) => edgeKey(passed[i], id))),
  };
}

function litAround(flow: Flow, id: string): Lit {
  const nodes = connected(flow, id);
  return {
    nodes,
    edges: new Set(
      flow.edges
        .filter(([a, b]) => nodes.has(a) && nodes.has(b))
        .map(([a, b]) => edgeKey(a, b)),
    ),
  };
}

/**
 * A project's data flow. Left to right on wide screens, top to bottom on phones.
 * With an example, one item travels the route once and each stop shows what it
 * looks like there.
 */
export default function FlowDiagram({
  flow,
  mono = false,
  playNow = false,
}: {
  flow: Flow;
  mono?: boolean;
  playNow?: boolean;
}) {
  const route = flow.example?.route ?? [];
  const { frame, progress, play, stop } = useFlowPlayer(flow, playNow);
  // Null while the finished route is showing.
  const [picked, setPicked] = useState<string | null>(null);

  const resting =
    route.at(-1) ??
    (flow.nodes.find((n) => n.kind === "table") ?? flow.nodes[0]).id;
  const activeId = progress ? route[progress.stop] : (picked ?? resting);
  const active = flow.nodes.find((n) => n.id === activeId)!;

  const lit = progress
    ? litRoute(route, progress.stop)
    : picked === null && route.length
      ? litRoute(route, route.length - 1)
      : litAround(flow, activeId);

  const drawing = {
    flow,
    mono,
    activeId,
    lit,
    progress,
    onPick: (id: string) => {
      stop();
      setPicked(id);
    },
  };

  return (
    <div ref={frame} className="flex flex-col gap-4 md:flex-col-reverse md:gap-5">
      <div className="grid gap-x-8 gap-y-1 md:grid-cols-[1fr_1.3fr] md:border-t md:border-(--rule) md:pt-4">
        <div className="min-h-[4.5rem] text-[15px]">
          <p aria-live={progress ? "off" : "polite"}>
            <span className="block font-medium">{active.label}</span>
            <span className="text-(--soft)">{active.note}</span>
          </p>
        </div>
        {flow.example && (
          <Sample
            flow={flow}
            active={active}
            playing={progress !== null}
            onToggle={() => {
              if (progress) return stop();
              setPicked(null);
              play();
            }}
          />
        )}
      </div>
      <div className="hidden md:block">
        <Drawing {...drawing} />
      </div>
      <div className="md:hidden">
        <Drawing {...drawing} vertical />
      </div>
    </div>
  );
}

/** The example item as it is at the active stop. Fields that just changed stand out. */
function Sample({
  flow,
  active,
  playing,
  onToggle,
}: {
  flow: Flow;
  active: FlowNode;
  playing: boolean;
  onToggle: () => void;
}) {
  const { name, route } = flow.example!;
  const samples = route.map(
    (id) => flow.nodes.find((n) => n.id === id)?.sample ?? {},
  );
  const at = route.indexOf(active.id);
  const before = at > 0 ? samples[at - 1] : undefined;
  const rows = Math.max(...samples.map((s) => Object.keys(s).length));

  return (
    <div>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <p className="text-sm text-(--soft)">{name}, sample data</p>
        <button
          type="button"
          onClick={onToggle}
          className="-mr-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-sm text-(--accent-text) hover:bg-(--lift)"
        >
          <Icon name={playing ? "stop" : "replay"} size={14} />
          {playing ? "Stop" : "Replay"}
        </button>
      </div>
      <dl
        className="overflow-hidden rounded-lg border border-(--rule) bg-[#1b1c20] font-mono text-[12.5px]"
        style={{ minHeight: rows * 28 + 2 }}
      >
        {at < 0 ? (
          <div className="px-3 py-1.5 text-(--soft)">
            Not on this item&rsquo;s path
          </div>
        ) : (
          Object.entries(samples[at]).map(([field, value]) => (
            <div
              key={field}
              className={`flex h-7 items-center justify-between gap-4 px-3 transition-colors duration-[240ms] ${
                before && before[field] !== value ? "bg-[#1d2f45]" : ""
              }`}
            >
              <dt className="text-(--soft)">{field}</dt>
              <dd className="truncate">{value}</dd>
            </div>
          ))
        )}
      </dl>
    </div>
  );
}

type Point = [x: number, y: number];
/** Start, two control points, end. x is a percentage of the width, y is pixels. */
type Curve = [Point, Point, Point, Point];

function Drawing({
  flow,
  mono,
  activeId,
  lit,
  progress,
  onPick,
  vertical = false,
}: {
  flow: Flow;
  mono: boolean;
  activeId: string;
  lit: Lit;
  progress: Progress | null;
  onPick: (id: string) => void;
  vertical?: boolean;
}) {
  const lanesUsed = flow.nodes.map((n) => n.at[1]);
  const firstLane = Math.min(...lanesUsed);
  const stages = Math.max(...flow.nodes.map((n) => n.at[0])) + 1;
  const lanes = Math.max(...lanesUsed) - firstLane + 1;

  const across = 100 / (vertical ? lanes : stages);
  const down = vertical ? 80 : 74;
  const cardWidth = across * (vertical ? 0.92 : 0.8);
  const cardHeight = vertical ? 56 : 54;
  const height = (vertical ? stages : lanes) * down - (down - cardHeight);

  const place = (n: FlowNode) => {
    const lane = n.at[1] - firstLane;
    const [x, y] = vertical ? [lane, n.at[0]] : [n.at[0], lane];
    // The first card sits on the left edge and the last on the right.
    const spread = vertical ? lanes - 1 : stages - 1;
    return {
      left: spread ? (x / spread) * (100 - cardWidth) : (100 - cardWidth) / 2,
      top: y * down,
    };
  };

  const curve = (from: string, to: string): Curve => {
    const a = place(flow.nodes.find((n) => n.id === from)!);
    const b = place(flow.nodes.find((n) => n.id === to)!);
    if (vertical) {
      const [x1, y1] = [a.left + cardWidth / 2, a.top + cardHeight];
      const [x2, y2] = [b.left + cardWidth / 2, b.top];
      const bend = (down - cardHeight) / 2;
      return [
        [x1, y1],
        [x1, y1 + bend],
        [x2, y2 - bend],
        [x2, y2],
      ];
    }
    const [x1, y1] = [a.left + cardWidth, a.top + cardHeight / 2];
    const [x2, y2] = [b.left, b.top + cardHeight / 2];
    const middle = (x1 + x2) / 2;
    return [
      [x1, y1],
      [middle, y1],
      [middle, y2],
      [x2, y2],
    ];
  };

  const edges = flow.edges
    .map(([from, to]) => ({
      key: edgeKey(from, to),
      d: curve(from, to)
        .map(([x, y], i) => `${i === 0 ? "M" : i === 1 ? "C" : ""}${x} ${y}`)
        .join(" "),
    }))
    // Lit lines last, so they sit on top.
    .sort((a, b) => Number(lit.edges.has(a.key)) - Number(lit.edges.has(b.key)));

  const route = flow.example?.route ?? [];
  const leg = progress?.moving
    ? curve(route[progress.stop], route[progress.stop + 1])
    : null;

  return (
    <div className="relative" style={{ height }}>
      <svg
        aria-hidden
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        {edges.map((e) => (
          <path
            key={e.key}
            d={e.d}
            fill="none"
            vectorEffect="non-scaling-stroke"
            className={`transition-[stroke] duration-[240ms] ${
              lit.edges.has(e.key)
                ? "stroke-(--accent-text) stroke-[1.75]"
                : "stroke-white/25 stroke-1"
            }`}
          />
        ))}
      </svg>
      {leg && <Traveller key={progress?.stop} curve={leg} />}
      <ul>
        {flow.nodes.map((n) => {
          const { left, top } = place(n);
          const isActive = n.id === activeId && !progress?.moving;
          return (
            <li
              key={n.id}
              className="absolute"
              style={{
                left: `${left}%`,
                top,
                width: `${cardWidth}%`,
                height: cardHeight,
              }}
            >
              <button
                type="button"
                aria-pressed={n.id === activeId}
                onClick={() => onPick(n.id)}
                className={`flex h-full w-full cursor-pointer flex-col justify-center rounded-lg border px-2 text-left transition-colors duration-[240ms] lg:px-2.5 ${
                  isActive
                    ? "border-(--accent-text) bg-[#1d2f45]"
                    : lit.nodes.has(n.id)
                      ? "border-(--accent-text)/50 bg-[#26272c] hover:bg-[#303137]"
                      : "border-(--rule) bg-[#26272c] hover:bg-[#303137]"
                }`}
              >
                <span className="flex items-center gap-1 text-[11.5px] leading-tight text-(--soft)">
                  <Icon name={ICONS[n.kind]} size={12} />
                  {NAMES[n.kind]}
                </span>
                <span
                  className={`mt-0.5 leading-tight font-medium ${
                    mono
                      ? "font-mono text-[12px] tracking-[-0.02em] lg:text-[13px]"
                      : "text-[13px] lg:text-sm"
                  }`}
                >
                  {n.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The item itself: a small row of cells that follows one line. */
function Traveller({ curve }: { curve: Curve }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element?.parentElement) return;
    const width = element.parentElement.clientWidth;
    const start = performance.now();
    let request = 0;
    const move = (now: number) => {
      const linear = Math.min(1, (now - start) / TRAVEL_MS);
      const t = linear * linear * (3 - 2 * linear);
      const at = (axis: 0 | 1) =>
        (1 - t) ** 3 * curve[0][axis] +
        3 * (1 - t) ** 2 * t * curve[1][axis] +
        3 * (1 - t) * t ** 2 * curve[2][axis] +
        t ** 3 * curve[3][axis];
      element.style.transform = `translate(${(at(0) / 100) * width}px, ${at(1)}px) translate(-50%, -50%)`;
      if (linear < 1) request = requestAnimationFrame(move);
    };
    move(start);
    return () => cancelAnimationFrame(request);
    // One curve per mount: the parent remounts this for each leg.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden
      className="absolute top-0 left-0 z-10 flex gap-px rounded-[3px] border border-(--accent-text) bg-(--accent-text) will-change-transform"
    >
      {[0, 1, 2].map((cell) => (
        <span key={cell} className="h-2.5 w-2 bg-[#17324f]" />
      ))}
    </span>
  );
}
