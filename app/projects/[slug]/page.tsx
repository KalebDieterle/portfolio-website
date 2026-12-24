import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "../../components/Icon";
import { getProject, projects, type Screenshot } from "../../data/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.name,
      description: project.summary,
    },
  };
}

const button =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-[15px] font-medium transition-colors duration-150";

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const [first, ...rest] = project.screenshots;

  return (
    <main className="mx-auto max-w-[1000px] px-3 pt-5 pb-14 sm:px-6 lg:pt-10">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg pr-3 pl-1 text-[15px] text-(--soft) hover:text-white"
      >
        <Icon name="back" size={18} /> Kaleb Dieterle
      </Link>

      <article>
        <header className="px-2 pt-5 pb-7 lg:pt-8 lg:pb-9">
          <h1 className="text-[34px] leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-snug text-white/80 sm:text-xl">
            {project.summary}
          </p>
          {(project.releaseUrl || project.repoUrl) && (
            <p className="mt-5 flex flex-wrap gap-2.5">
              {project.releaseUrl && (
                <a
                  href={project.releaseUrl}
                  className={`${button} bg-(--accent) text-white hover:bg-[#0c62bd]`}
                >
                  Download for Windows
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  className={`${button} bg-white/10 hover:bg-white/16`}
                >
                  Code on GitHub <Icon name="out" size={13} />
                </a>
              )}
            </p>
          )}
        </header>

        {first && <Shot shot={first} preload />}
        {project.missingScreenshot && (
          <div className="rounded-2xl border border-dashed border-white/30 px-6 py-14 text-center">
            <p className="font-medium">Screenshot to come</p>
            <p className="mt-1 text-sm text-(--soft)">
              {project.missingScreenshot}
            </p>
          </div>
        )}

        <div className="mt-6 divide-y divide-(--rule) rounded-2xl border border-(--rule) bg-(--card) px-4 sm:px-6">
          <Part title="Problem">
            <p>{project.problem}</p>
          </Part>
          <Part title="What I built">
            <ul className="grid gap-2.5">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Part>
          <Part title="How it flows">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
              {project.flow.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  {i > 0 && (
                    <Icon name="next" size={14} className="text-(--soft)" />
                  )}
                  <span className="rounded-lg bg-(--lift) px-3 py-1.5 text-[15px]">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </Part>
          <Part title="Result">
            <p>{project.result}</p>
          </Part>
          <Part title="Made with">
            <p>{project.tools.join(", ")}</p>
          </Part>
        </div>

        {rest.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((shot) => (
              <Shot key={shot.src} shot={shot} half />
            ))}
          </div>
        )}
      </article>

      <Link
        href={`/projects/${next.slug}`}
        className="mt-10 flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-(--rule) bg-(--card) px-4 py-3 hover:bg-(--lift) sm:px-6"
      >
        <span>
          <span className="block text-[13px] text-(--soft)">Next project</span>
          <span className="block text-[17px] font-medium">{next.name}</span>
        </span>
        <Icon name="next" size={18} className="text-(--soft)" />
      </Link>
    </main>
  );
}

function Shot({
  shot,
  preload = false,
  half = false,
}: {
  shot: Screenshot;
  preload?: boolean;
  half?: boolean;
}) {
  return (
    <figure>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        preload={preload}
        sizes={
          half
            ? "(min-width: 1000px) 464px, (min-width: 768px) 46vw, 94vw"
            : "(min-width: 1000px) 952px, 94vw"
        }
        className={`w-full rounded-2xl border border-(--rule) ${half ? "aspect-[8/5] object-cover object-top" : ""}`}
      />
      <figcaption className="mt-2 px-2 text-[13px] text-(--soft)">
        {shot.caption}
      </figcaption>
    </figure>
  );
}

function Part({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[10rem_minmax(0,1fr)]">
      <h2 className="text-[15px] font-semibold text-(--soft)">{title}</h2>
      <div className="max-w-[62ch] leading-relaxed">{children}</div>
    </section>
  );
}
