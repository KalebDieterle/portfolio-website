import Image from "next/image";
import type { CSSProperties } from "react";
import { profile, projects } from "../../data/content";
import Launcher from "./Launcher";

const theme = {
  "--accent": "#0a6fd8",
  "--accent-text": "#5aaeff",
  "--soft": "rgb(235 235 245 / 0.66)",
} as CSSProperties;

/* His own apps, as open windows behind the panel. */
const shots = projects.flatMap((p) => p.screenshots);
const windows = [
  { shot: shots[0], place: "top-[24%] right-[calc(50%+130px)] w-[720px]" },
  { shot: shots[shots.length - 1], place: "top-[38%] left-[calc(50%+90px)] w-[800px]" },
];

export default function DesignA() {
  return (
    <div
      style={theme}
      className="relative isolate min-h-dvh overflow-x-clip bg-[#17181c]"
    >
      <a
        href="#main"
        className="sr-only z-10 rounded-lg bg-white px-4 py-3 text-black focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden overflow-hidden lg:block"
      >
        {windows.map(({ shot, place }) => (
          <Image
            key={shot.src}
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt=""
            sizes="800px"
            className={`absolute rounded-xl border border-white/15 opacity-70 shadow-[0_24px_60px_rgb(0_0_0/0.5)] ${place}`}
          />
        ))}
      </div>
      <main
        id="main"
        className="mx-auto max-w-[1000px] px-3 pt-9 pb-10 sm:px-6 lg:pt-[max(40px,7vh)]"
      >
        <header className="mb-6 px-2 lg:mb-8">
          <h1 className="text-[34px] leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-snug text-white/80 sm:text-xl">
            {profile.headline} {profile.intro}
          </p>
        </header>
        <Launcher />
      </main>
    </div>
  );
}
