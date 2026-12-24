import Image from "next/image";
import type { ReactNode } from "react";
import FlowPicker from "./FlowPicker";
import Icon from "./Icon";
import Launcher from "./Launcher";
import TableCards from "./TableCards";
import Timeline from "./Timeline";
import ToolGrid from "./ToolGrid";
import { contact, getProject, profile } from "../data/content";

const sections = [
  { href: "#flow", label: "Data flow" },
  { href: "#timeline", label: "Timeline" },
  { href: "#tools", label: "Tools" },
  { href: "#contact", label: "Contact" },
];

/* His own app, as open windows behind the launcher. */
const shots = getProject("auto-clip-compiler")!.screenshots;
const windows = [
  { shot: shots[0], place: "right-[calc(50%+130px)] top-[24%]" },
  { shot: shots[1], place: "left-[calc(50%+130px)] top-[34%]" },
];

const flows = [
  "skyblock-pricing",
  "job-market-analytics",
  "wynncraft-deal-finder",
].map((slug) => {
  const { name, shortName = name, flow } = getProject(slug)!;
  return { slug, name, shortName, flow: flow! };
});

const column = "mx-auto max-w-[1000px] px-3 sm:px-6";

/** `bold` is the draft that leans further into data work. */
export default function HomePage({ bold = false }: { bold?: boolean }) {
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
                  {profile.headline}
                </p>
                <nav aria-label="On this page" className="mt-2 -ml-2 sm:-ml-2.5 lg:mb-[-10px]">
                  <ul className="flex flex-wrap">
                    {sections.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          className="flex min-h-11 items-center gap-1 rounded-lg px-2 text-[15px] text-(--accent-text) sm:px-2.5 hover:bg-(--lift)"
                        >
                          {s.label}
                          <Icon name="down" size={13} className="hidden sm:block" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </header>
            <Launcher bold={bold} />
          </div>
        </div>

        <Section id="flow" title="Data flow">
          <FlowPicker flows={flows} mono={bold} />
        </Section>

        {bold && (
          <Section id="tables" title="Tables">
            <TableCards />
          </Section>
        )}

        <Section id="timeline" title="Timeline">
          <Timeline />
        </Section>

        <Section id="tools" title="Tools">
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
  children,
}: {
  id: string;
  title: string;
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
      <div className="mt-5 rounded-2xl border border-(--rule) bg-(--card) p-4 sm:p-6">
        {children}
      </div>
    </section>
  );
}
