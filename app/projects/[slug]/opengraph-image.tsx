import { getProject, profile } from "../../data/content";
import { previewCard, size } from "../../og/card";

export { size };
export const contentType = "image/png";
export const alt = "Project name and summary";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const project = getProject((await params).slug);
  return previewCard(
    project?.name ?? profile.name,
    project?.summary ?? profile.headline,
    profile.name,
  );
}
