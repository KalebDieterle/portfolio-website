"use client";

import { useState } from "react";
import type { Flow, FlowKind, FlowNode } from "../data/content";
import Icon, { type IconName } from "./Icon";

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

/** A project's data flow. Left to right on wide screens, top to bottom on phones. */
export default function FlowDiagram({
  flow,
  mono = false,
}: {
  flow: Flow;
  mono?: boolean;
}) {
  const [picked, setPicked] = useState(
    () => (flow.nodes.find((n) => n.kind === "table") ?? flow.nodes[0]).id,
  );
  const [hovered, setHovered] = useState<string | null>(null);
  const activeId = hovered ?? picked;
  const active = flow.nodes.find((n) => n.id === activeId) ?? flow.nodes[0];
  const path = connected(flow, active.id);

  const shared = { flow, mono, activeId, path, setPicked, setHovered };
  return (
    <div>
      <div className="hidden md:block">
        <Drawing {...shared} />
      </div>
      <div className="md:hidden">
        <Drawing {...shared} vertical />
      </div>
      <p
        aria-live="polite"
        className="mt-4 min-h-12 border-t border-(--rule) pt-3.5 text-[15px]"
      >
        <span className="font-medium">{active.label}</span>
        <span className="text-(--soft)">. {active.note}</span>
      </p>
    </div>
  );
}

function Drawing({
  flow,
  mono,
  activeId,
  path,
  setPicked,
  setHovered,
  vertical = false,
}: {
  flow: Flow;
  mono: boolean;
  activeId: string;
  path: Set<string>;
  setPicked: (id: string) => void;
  setHovered: (id: string | null) => void;
  vertical?: boolean;
}) {
  const lanesUsed = flow.nodes.map((n) => n.at[1]);
  const firstLane = Math.min(...lanesUsed);
  const stages = Math.max(...flow.nodes.map((n) => n.at[0])) + 1;
  const lanes = Math.max(...lanesUsed) - firstLane + 1;

  // Across is a percentage of the width; down is in pixels.
  const across = 100 / (vertical ? lanes : stages);
  const down = vertical ? 96 : 74;
  const cardWidth = across * (vertical ? 0.92 : 0.8);
  const cardHeight = vertical ? 60 : 54;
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

  const line = (from: FlowNode, to: FlowNode) => {
    const a = place(from);
    const b = place(to);
    if (vertical) {
      const [x1, y1] = [a.left + cardWidth / 2, a.top + cardHeight];
      const [x2, y2] = [b.left + cardWidth / 2, b.top];
      const bend = (down - cardHeight) / 2;
      return `M${x1} ${y1}C${x1} ${y1 + bend} ${x2} ${y2 - bend} ${x2} ${y2}`;
    }
    const [x1, y1] = [a.left + cardWidth, a.top + cardHeight / 2];
    const [x2, y2] = [b.left, b.top + cardHeight / 2];
    const bend = (x2 - x1) / 2;
    return `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`;
  };

  const node = (id: string) => flow.nodes.find((n) => n.id === id)!;
  const edges = flow.edges
    .map(([from, to]) => ({
      key: `${from}-${to}`,
      d: line(node(from), node(to)),
      on: path.has(from) && path.has(to),
    }))
    // Highlighted lines last, so they sit on top.
    .sort((a, b) => Number(a.on) - Number(b.on));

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
            className={`transition-[stroke] duration-150 ${
              e.on
                ? "stroke-(--accent-text) stroke-[1.75]"
                : "stroke-white/25 stroke-1"
            }`}
          />
        ))}
      </svg>
      <ul>
        {flow.nodes.map((n) => {
          const { left, top } = place(n);
          const isActive = n.id === activeId;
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
                aria-pressed={isActive}
                onClick={() => setPicked(n.id)}
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setHovered(n.id)
                }
                onPointerLeave={() => setHovered(null)}
                className={`flex h-full w-full cursor-pointer flex-col justify-center rounded-lg border px-2 text-left transition-colors duration-150 lg:px-2.5 ${
                  isActive
                    ? "border-(--accent-text) bg-[#1d2f45]"
                    : path.has(n.id)
                      ? "border-(--accent-text)/50 bg-[#26272c]"
                      : "border-(--rule) bg-[#26272c]"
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
