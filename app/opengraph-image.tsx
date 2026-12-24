import { profile } from "./data/content";
import { previewCard, size } from "./og/card";

export { size };
export const contentType = "image/png";
export const alt = `${profile.name}. ${profile.headline}`;

export default function Image() {
  return previewCard(profile.name, profile.headline, profile.employer);
}
