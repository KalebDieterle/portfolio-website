import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../data/content";

const link =
  "inline-flex min-h-11 items-center underline decoration-(--soft) underline-offset-4 hover:text-(--accent) hover:decoration-current";

export default function ProjectDetail({
  project,
  heading = true,
}: {
  project: Project;
  /** Off where the name is already shown right above. */
  heading?: boolean;
}) {
  const shot = project.screenshots[0];
  return (
    <div
      key={project.slug}
      className="grid items-start gap-x-14 gap-y-6 transition duration-[240ms] ease-spring xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] starting:translate-y-1.5 starting:opacity-0"
    >
      <div>
        {heading && (
          <h3 className="text-3xl leading-tight font-semibold">
            <Link
              href={`/projects/${project.slug}`}
              prefetch={false}
              className="inline-flex min-h-11 items-center underline decoration-(--soft) decoration-1 underline-offset-[6px] hover:text-(--accent)"
            >
              {project.name}
            </Link>
          </h3>
        )}
        <p className="mt-1 text-(--soft)">{project.kind}</p>
        <p className="mt-4 max-w-[58ch]">{project.summary}</p>
        <p className="mt-4 max-w-[58ch] text-(--soft)">{project.result}</p>
        <p className="mt-3 flex flex-wrap gap-x-7">
          <Link
            className={link}
            href={`/projects/${project.slug}`}
            prefetch={false}
          >
            Read more<span className="sr-only"> about {project.name}</span>
          </Link>
          {project.releaseUrl && (
            <a className={link} href={project.releaseUrl}>
              Download
            </a>
          )}
          {project.repoUrl && (
            <a className={link} href={project.repoUrl}>
              Code on GitHub
            </a>
          )}
        </p>
      </div>
      {shot ? (
        <figure>
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes="(min-width: 1280px) 50vw, 100vw"
            className="h-auto w-full border border-(--rule)"
          />
          <figcaption className="mt-2 text-[15px] text-(--soft)">
            {shot.caption}
          </figcaption>
        </figure>
      ) : (
        <div className="max-w-sm border border-dashed border-(--soft) px-5 py-6">
          <p>Screenshot to come</p>
          <p className="mt-1 text-[15px] text-(--soft)">
            {project.missingScreenshot}
          </p>
        </div>
      )}
    </div>
  );
}
