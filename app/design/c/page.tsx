import type { CSSProperties } from "react";
import { Archivo } from "next/font/google";
import { contact, profile } from "../../data/content";
import Timeline from "./Timeline";
import ToolMatrix from "./ToolMatrix";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

// Pine ground, warm white ink, coral for whatever is selected.
const palette = {
  "--ground": "#10201c",
  "--lift": "#1b302a",
  "--ink": "#f4f1ea",
  "--soft": "#a9bab3",
  "--rule": "#2f463f",
  "--bar": "#8fa59d",
  "--accent": "#ff947a",
} as CSSProperties;

const wide = "[font-stretch:115%] tracking-[-0.02em]";

export default function DesignC() {
  return (
    <div
      style={palette}
      className={`${archivo.className} min-h-screen bg-(--ground) text-[17px] leading-normal text-(--ink) selection:bg-(--accent) selection:text-(--ground) [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-(--accent)`}
    >
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-(--ink) focus:px-4 focus:py-3 focus:text-(--ground)"
      >
        Skip to the timeline
      </a>
      <div className="mx-auto max-w-[110rem] px-5 md:px-10 xl:px-14">
        <header className="grid items-end gap-x-14 gap-y-4 pt-8 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:pt-12 lg:pb-12">
          <h1
            className={`text-[2.6rem] leading-none font-semibold sm:text-6xl xl:text-7xl ${wide}`}
          >
            {profile.name}
          </h1>
          <div>
            <p className="font-semibold">{profile.headline}</p>
            <p className="mt-1 text-(--soft)">{profile.intro}</p>
            <nav aria-label="Page" className="mt-2 -mb-3 flex gap-6">
              {[
                ["#projects", "Projects"],
                ["#contact", "Contact"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 items-center underline decoration-(--soft) underline-offset-4 hover:text-(--accent)"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>
        <main>
          <section
            id="work"
            tabIndex={-1}
            aria-labelledby="work-title"
            className="outline-none"
          >
            <h2
              id="work-title"
              className="mb-6 text-xl leading-snug font-semibold md:text-2xl"
            >
              Both degrees were finished while working.
            </h2>
            <Timeline />
          </section>
          <section
            id="projects"
            aria-labelledby="projects-title"
            className="pt-24 lg:pt-32"
          >
            <h2
              id="projects-title"
              className={`text-3xl leading-tight font-semibold md:text-5xl ${wide}`}
            >
              Projects, and what they’re made with
            </h2>
            <p className="mt-3 mb-8 max-w-[60ch] text-(--soft) xl:mb-4">
              Pick a tool to see where I’ve used it. Pick a project to read
              about it.
            </p>
            <ToolMatrix />
          </section>
        </main>
        <footer id="contact" className="pt-24 pb-16 lg:pt-28">
          <h2
            className={`text-3xl leading-tight font-semibold md:text-5xl ${wide}`}
          >
            Contact
          </h2>
          <ul className="mt-8 border-b border-(--rule)">
            {contact.map((c) => (
              <li key={c.id} className="border-t border-(--rule)">
                <a
                  href={c.href}
                  className="grid min-h-14 grid-cols-[5.5rem_minmax(0,1fr)] items-center transition-colors duration-[240ms] hover:bg-(--lift) md:grid-cols-[15rem_minmax(0,1fr)] md:px-3"
                >
                  <span className="text-(--soft)">{c.label}</span>
                  <span className="font-semibold break-words md:text-xl">
                    {c.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
