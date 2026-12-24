import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../data/content";

// Content and structure are final. The styling is plain until a design is chosen.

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

const linkClass =
  "inline-flex min-h-11 items-center underline decoration-white/40 underline-offset-4 hover:decoration-white";

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
      <Link href="/" className={linkClass}>
        Home
      </Link>

      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
        {project.name}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-white/80">
        {project.summary}
      </p>

      {(project.releaseUrl || project.repoUrl) && (
        <p className="mt-4 flex flex-wrap gap-x-6">
          {project.releaseUrl && (
            <a href={project.releaseUrl} className={linkClass}>
              Download for Windows
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} className={linkClass}>
              Code on GitHub
            </a>
          )}
        </p>
      )}

      <div className="mt-10 grid gap-8">
        {project.screenshots.map((shot, i) => (
          <figure key={shot.src}>
            <Image
              src={shot.src}
              width={shot.width}
              height={shot.height}
              alt={shot.alt}
              preload={i === 0}
              sizes="(min-width: 768px) 704px, calc(100vw - 40px)"
              className="w-full rounded-xl border border-white/10"
            />
            <figcaption className="mt-2 text-sm text-white/65">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
        {project.missingScreenshot && (
          <div className="rounded-xl border border-dashed border-white/30 px-6 py-14 text-center">
            <p className="font-medium">Screenshot to come</p>
            <p className="mt-1 text-sm text-white/65">
              {project.missingScreenshot}
            </p>
          </div>
        )}
      </div>

      <Section title="The problem">
        <p>{project.problem}</p>
      </Section>
      <Section title="What I built">
        <ul className="list-disc space-y-2 pl-5">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section title="Result">
        <p>{project.result}</p>
      </Section>
      <Section title="Made with">
        <p>{project.tools.join(", ")}</p>
      </Section>

      <p className="mt-14 border-t border-white/15 pt-6">
        <Link href={`/projects/${next.slug}`} className={linkClass}>
          Next: {next.name}
        </Link>
      </p>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3 leading-relaxed text-white/80">{children}</div>
    </section>
  );
}
