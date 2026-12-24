import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import {
  contact,
  education,
  formatDate,
  formatRange,
  getProject,
  jobs,
  profile,
  type Project,
  type Screenshot,
} from "@/app/data/content";
import { PickedOut, PluggedIn, ReplayLoop } from "./Diagrams";
import GlanceDrawing from "./GlanceDrawing";

const hanken = Hanken_Grotesk({ subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

const wrap = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const focus =
  "rounded-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#c8370f]";
const textLink = `inline-flex min-h-11 items-center font-medium text-[#c8370f] underline-offset-4 hover:underline ${focus}`;
const muted = "text-[#5c5c62]";

function need(slug: string): Project {
  const p = getProject(slug);
  if (!p) throw new Error(`No project "${slug}" in content.ts`);
  return p;
}

function Links({ project }: { project: Project }) {
  return (
    <p className="flex flex-wrap gap-x-7">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`More about ${project.name}`}
        className={textLink}
      >
        How it works
      </Link>
      {project.releaseUrl && (
        <a href={project.releaseUrl} className={textLink}>
          Download for Windows
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          aria-label={`${project.name} code on GitHub`}
          className={textLink}
        >
          Code on GitHub
        </a>
      )}
    </p>
  );
}

function Title({ project, big }: { project: Project; big?: boolean }) {
  return (
    <h3
      id={project.slug}
      className={`text-balance font-semibold tracking-[-0.03em] ${
        big
          ? "text-[42px] leading-[1.02] sm:text-[64px] lg:text-[80px]"
          : "text-[32px] leading-[1.08] sm:text-[40px]"
      }`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={`inline-block py-1.5 decoration-[#c8370f] decoration-2 underline-offset-8 hover:underline ${focus}`}
      >
        {project.name}
      </Link>
    </h3>
  );
}

function Shot({
  shot,
  sizes,
  preload,
}: {
  shot: Screenshot;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <figure>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
        preload={preload}
        className="h-auto w-full rounded-xl border border-black/10"
      />
      <figcaption className={`mt-3 text-[15px] ${muted}`}>{shot.caption}</figcaption>
    </figure>
  );
}

function ShotToCome({ project }: { project: Project }) {
  if (!project.missingScreenshot) return null;
  return (
    <p
      className={`rounded-xl border border-dashed border-[#8e8e94] px-4 py-3 text-[15px] ${muted}`}
    >
      Screenshot to come: {project.missingScreenshot}
    </p>
  );
}

function CompactText({ project }: { project: Project }) {
  return (
    <div className="grid content-start gap-4">
      <Title project={project} />
      <p className="max-w-[36ch] text-pretty text-[20px] leading-snug sm:text-[22px]">
        {project.summary}
      </p>
      <p className={`max-w-[56ch] text-pretty ${muted}`}>{project.result}</p>
      <p className="text-[15px]">{project.tools.join(", ")}</p>
      <ShotToCome project={project} />
      <Links project={project} />
    </div>
  );
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 text-[32px] font-semibold leading-tight tracking-[-0.03em] sm:text-[40px]"
    >
      {children}
    </h2>
  );
}

export default function DesignB() {
  const clip = need("auto-clip-compiler");
  const glance = need("glance");
  const market = need("job-market-analytics");
  const skyblock = need("skyblock-pricing");
  const wynn = need("wynncraft-deal-finder");
  const prl = need("prl-automation");
  const email = contact.find((c) => c.id === "email");

  return (
    <div
      className={`${hanken.className} min-h-screen bg-white text-[17px] leading-relaxed text-[#1d1d1f] [color-scheme:light]`}
    >
      {/* The site body is dark; this page is not. */}
      <style>{`html,body{background:#fff;color-scheme:light}`}</style>
      <a
        href="#main"
        className="sr-only z-20 rounded-xl bg-[#1d1d1f] px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:m-0 focus:px-5 focus:py-3"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-black/10 bg-white">
        <div className={`${wrap} flex h-14 items-center justify-between`}>
          <a href="#top" className={`hidden min-h-11 items-center font-semibold sm:flex ${focus}`}>
            {profile.name}
          </a>
          <nav aria-label="Sections" className="-mx-2 flex sm:gap-5">
            {[
              ["#projects", "Projects"],
              ["#work", "Work"],
              ["#education", "Education"],
              ["#contact", "Contact"],
            ].map(([href, text]) => (
              <a
                key={href}
                href={href}
                className={`flex min-h-11 items-center px-2 text-[16px] hover:text-[#c8370f] ${focus}`}
              >
                {text}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        <div id="top" className={`${wrap} pb-14 pt-14 sm:pb-20 sm:pt-20`}>
          <h1 className="max-w-[17ch] text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[72px] lg:text-[88px]">
            {profile.name}
            <span className="block text-[#6e6e74]">{profile.headline}</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-pretty text-[20px] leading-snug sm:text-[24px]">
            {profile.intro}
          </p>
        </div>

        <section aria-labelledby="projects">
          <h2 id="projects" className="sr-only scroll-mt-14">
            Projects
          </h2>

          {/* Auto Clip Compiler */}
          <article aria-labelledby={clip.slug} className={`${wrap} pb-24 sm:pb-36`}>
            <Shot
              shot={clip.screenshots[0]}
              sizes="(min-width: 1240px) 1176px, 100vw"
              preload
            />
            <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <Title project={clip} big />
              <div className="grid content-start gap-4 lg:pt-3">
                <p className="text-pretty text-[22px] leading-snug sm:text-[26px]">{clip.summary}</p>
                <p className={muted}>{clip.result}</p>
                <Links project={clip} />
              </div>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8 md:[&_img]:aspect-[3/2] md:[&_img]:object-cover md:[&_img]:object-top">
              {clip.screenshots.slice(1).map((s) => (
                <Shot key={s.src} shot={s} sizes="(min-width: 768px) 600px, 100vw" />
              ))}
            </div>
            <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
              {clip.built.map((b) => (
                <li key={b} className="text-pretty border-t border-black/15 py-5">
                  {b}
                </li>
              ))}
            </ul>
          </article>

          {/* Glance */}
          <article aria-labelledby={glance.slug} className={`${wrap} pb-24 sm:pb-36`}>
            <div className="mx-auto mb-12 max-w-[760px] text-center">
              <Title project={glance} big />
              <p className="mt-5 text-pretty text-[22px] leading-snug sm:text-[26px]">
                {glance.summary}
              </p>
            </div>
            <GlanceDrawing flow={glance.flow} />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <p className="max-w-[56ch] text-pretty text-[20px] leading-snug">{glance.problem}</p>
              <div className="grid content-start gap-4">
                <p className={muted}>
                  {glance.result} {glance.tools.join(", ")}.
                </p>
                <ShotToCome project={glance} />
                <Links project={glance} />
              </div>
            </div>
          </article>

          {/* Job Market Analytics */}
          <article aria-labelledby={market.slug} className="bg-[#1d1d1f] py-20 text-white sm:py-28">
            <div className={wrap}>
              <Title project={market} big />
              <p className="mt-6 max-w-[40ch] text-pretty text-[22px] leading-snug sm:text-[26px]">
                {market.summary}
              </p>
              <div className="mt-12 [&_figcaption]:text-[#b6b6bc] [&_img]:border-white/15">
                <Shot shot={market.screenshots[0]} sizes="(min-width: 1240px) 1176px, 100vw" />
              </div>
              <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
                <ul>
                  {market.built.map((b) => (
                    <li key={b} className="border-t border-white/20 py-4">
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="grid content-start gap-4 [&_a]:text-[#ff8a65] [&_a]:focus-visible:outline-[#ff8a65]">
                  <p className="text-[#c9c9ce]">{market.result}</p>
                  <Links project={market} />
                </div>
              </div>
            </div>
          </article>

          {/* The three without screenshots */}
          <div className={`${wrap} pt-20 sm:pt-28`}>
            <article
              aria-labelledby={skyblock.slug}
              className="grid items-center gap-10 pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-28"
            >
              <ReplayLoop flow={skyblock.flow} />
              <CompactText project={skyblock} />
            </article>
            <div className="grid border-t border-black/15 lg:grid-cols-2">
              <article
                aria-labelledby={wynn.slug}
                className="grid content-start gap-10 py-14 lg:border-r lg:border-black/15 lg:py-20 lg:pr-14"
              >
                <PickedOut flow={wynn.flow} />
                <CompactText project={wynn} />
              </article>
              <article
                aria-labelledby={prl.slug}
                className="grid content-start gap-10 border-t border-black/15 py-14 lg:border-t-0 lg:py-20 lg:pl-14"
              >
                <PluggedIn flow={prl.flow} />
                <CompactText project={prl} />
              </article>
            </div>
          </div>
        </section>

        <div className="border-t border-black/15">
          <section
            aria-labelledby="work"
            className={`${wrap} grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_2.6fr]`}
          >
            <SectionTitle id="work">Work</SectionTitle>
            <ul>
              {jobs.map((j) => (
                <li
                  key={j.id}
                  className="grid gap-x-10 gap-y-3 border-t border-black/15 py-7 first:border-t-0 first:pt-2 md:grid-cols-[1fr_1.4fr]"
                >
                  <div>
                    <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em]">
                      {j.company}
                    </h3>
                    <p>
                      {j.role}
                      {j.partTime && <span className="whitespace-nowrap">, part-time</span>}
                    </p>
                    <p className={`text-[15px] ${muted}`}>{formatRange(j)}</p>
                  </div>
                  <div className="grid content-start gap-2">
                    <p>{j.summary}</p>
                    {j.tools.length > 0 && (
                      <p className={`text-[15px] ${muted}`}>{j.tools.join(", ")}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="border-t border-black/15">
          <section
            aria-labelledby="education"
            className={`${wrap} grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_2.6fr]`}
          >
            <SectionTitle id="education">Education</SectionTitle>
            <ul className="grid gap-8 md:grid-cols-2 md:gap-10">
              {education.map((e) => (
                <li key={e.id} className="lg:pt-2">
                  <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em]">
                    {e.degree}
                  </h3>
                  <p className="mt-1">{e.school}</p>
                  <p className={`text-[15px] ${muted}`}>{formatDate(e.finished)}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="bg-[#c8370f] text-white">
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 id="contact" className="scroll-mt-20 text-[20px] font-medium">
            Contact
          </h2>
          {email && (
            <a
              href={email.href}
              className="mt-2 inline-block rounded-sm py-1 text-[27px] font-semibold tracking-[-0.03em] underline-offset-8 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-white sm:text-[56px] lg:text-[72px]"
            >
              {email.value}
            </a>
          )}
          <p className="mt-6 flex flex-wrap gap-x-8">
            {contact
              .filter((c) => c.id !== "email")
              .map((c) => (
                <a
                  key={c.id}
                  href={c.href}
                  className="inline-flex min-h-11 items-center rounded-sm font-medium underline underline-offset-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
                >
                  {c.label}
                </a>
              ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
