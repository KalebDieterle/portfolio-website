import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Icon from "./components/Icon";
import Launcher from "./components/Launcher";
import Timeline from "./components/Timeline";
import ToolGrid from "./components/ToolGrid";
import { contact, profile, projects } from "./data/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const sections = [
  { href: "#timeline", label: "Timeline" },
  { href: "#tools", label: "Tools" },
  { href: "#contact", label: "Contact" },
];

/* His own app, as open windows behind the launcher. */
const shots = projects.flatMap((p) => p.screenshots);
const windows = [
  { shot: shots[0], place: "right-[calc(50%+130px)] top-[24%]" },
  { shot: shots[1], place: "left-[calc(50%+130px)] top-[34%]" },
];

const column = "mx-auto max-w-[1000px] px-3 sm:px-6";

export default function Home() {
  return (
    <>
      <main>
        <div className="relative isolate overflow-hidden pb-8">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden lg:block"
          >
            {windows.map(({ shot, place }) => (
              <Image
                key={shot.src}
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt=""
                sizes="720px"
                className={`absolute w-[720px] rounded-xl border border-white/15 opacity-45 grayscale ${place}`}
              />
            ))}
          </div>
          <div
            className={`${column} pt-9 lg:pt-[max(32px,min(calc(50vh-430px),110px))]`}
          >
            <header className="mb-5 px-2 lg:mb-7">
              <h1 className="text-[34px] leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
                {profile.name}
              </h1>
              <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
                <p className="mt-3 max-w-2xl text-[17px] leading-snug text-white/80 sm:text-xl">
                  {profile.headline} {profile.intro}
                </p>
                <nav aria-label="On this page" className="mt-2 -ml-2.5 lg:mb-[-10px]">
                  <ul className="flex">
                    {sections.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          className="flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-[15px] text-(--accent-text) hover:bg-(--lift)"
                        >
                          {s.label}
                          <Icon name="down" size={13} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </header>
            <Launcher />
          </div>
        </div>

        <Section
          id="timeline"
          title="Both degrees were finished while working"
          text="Pick a row to see more."
        >
          <Timeline />
        </Section>

        <Section
          id="tools"
          title="What each project is made with"
          text="Pick a tool to see where I’ve used it. Open a project to read about it."
        >
          <ToolGrid />
        </Section>
      </main>

      <footer id="contact" className={`${column} scroll-mt-6 pt-14 pb-14 lg:pt-20`}>
        <h2 className="px-2 text-[26px] leading-tight font-semibold tracking-[-0.02em] sm:text-[32px]">
          Contact
        </h2>
        <ul className="mt-5 divide-y divide-(--rule) rounded-2xl border border-(--rule) bg-(--card) px-4 sm:px-6">
          {contact.map((c) => (
            <li key={c.id}>
              <a
                href={c.href}
                className="group flex min-h-14 items-center gap-4"
              >
                <span className="w-18 text-sm text-(--soft)">{c.label}</span>
                <span className="min-w-0 flex-1 text-[17px] font-medium break-words group-hover:text-(--accent-text)">
                  {c.value}
                </span>
                <Icon
                  name={c.id === "email" ? "contact" : "out"}
                  size={15}
                  className="text-(--soft)"
                />
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}

function Section({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`${column} scroll-mt-6 pt-14 outline-none lg:pt-20 lg:first-of-type:pt-3`}
    >
      <h2
        id={`${id}-title`}
        className="px-2 text-[26px] leading-tight font-semibold tracking-[-0.02em] sm:text-[32px]"
      >
        {title}
      </h2>
      <p className="mt-2 px-2 text-(--soft)">{text}</p>
      <div className="mt-5 rounded-2xl border border-(--rule) bg-(--card) p-4 sm:p-6">
        {children}
      </div>
    </section>
  );
}
