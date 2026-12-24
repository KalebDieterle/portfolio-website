"use client";

import { useState } from "react";

const key =
  "grid h-16 place-items-center rounded-xl border border-[#b9b9bf] bg-white text-[17px] font-medium shadow-[0_4px_0_#b9b9bf] transition-[transform,box-shadow] duration-[240ms] ease-spring group-active:translate-y-[3px] group-active:shadow-[0_1px_0_#b9b9bf] sm:h-20 sm:text-[19px]";

/** A drawing of the idea: press the keys, the panel opens. Labels come from project.flow. */
export default function GlanceDrawing({ flow }: { flow: string[] }) {
  const [shortcut, search, cards] = flow;
  const [open, setOpen] = useState(true);
  return (
    <div className="rounded-xl bg-[#f0f0f1] px-4 pb-8 pt-8 sm:px-10 sm:pb-12 sm:pt-12">
      <div className="mx-auto h-[260px] max-w-[680px] rounded-xl border border-dashed border-[#b9b9bf] sm:h-[320px]">
        <div
          aria-hidden={!open}
          className={`flex h-full flex-col rounded-xl border border-black/10 bg-[#232326] p-3 text-white shadow-[0_24px_50px_-20px_rgb(0_0_0/0.5)] transition-[transform,opacity] duration-[240ms] ease-spring sm:p-4 ${
            open ? "" : "-translate-y-2 scale-[0.96] opacity-0"
          }`}
        >
          <div className="flex h-14 shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 text-[19px] text-white/75">
            <svg viewBox="0 0 20 20" className="size-5 fill-none stroke-current stroke-[1.5]" aria-hidden>
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4 4" strokeLinecap="round" />
            </svg>
            {search}
          </div>
          <div className="mt-3 grid grow grid-cols-[1.2fr_1fr] gap-3">
            <div className="rounded-xl bg-white/[0.06] p-4 text-[15px] text-white/75">
              {cards}
              <div className="mt-4 grid gap-3" aria-hidden>
                {["w-4/5", "w-3/5", "w-2/3", "w-1/2"].map((w) => (
                  <div key={w} className="flex items-center gap-3">
                    <span className="size-2 rounded-full bg-[#ff7a50]" />
                    <span className={`h-2 rounded-full bg-white/15 ${w}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-rows-2 gap-3" aria-hidden>
              {[0, 1].map((n) => (
                <div key={n} className="rounded-xl bg-white/[0.06] p-4">
                  <div className="h-2 w-1/3 rounded-full bg-white/25" />
                  <div className="mt-3 h-2 w-2/3 rounded-full bg-white/15" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={open}
        aria-label={`${shortcut.replace("+", " ")}: show the panel in the drawing`}
        onClick={() => setOpen((v) => !v)}
        className="group mx-auto mt-8 grid w-full max-w-[420px] cursor-pointer grid-cols-[72px_1fr] gap-3 rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#c8370f]"
      >
        {shortcut.split("+").map((k) => (
          <span key={k} className={key}>
            {k}{" "}
          </span>
        ))}
      </button>
      <p className="mt-5 text-center text-[14px] text-[#5c5c62]">
        A drawing, not a screenshot. Press the keys to {open ? "close" : "open"} it.
      </p>
    </div>
  );
}
