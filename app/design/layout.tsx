import type { Metadata } from "next";

// Drafts for choosing a homepage. Keep them out of search results.
export const metadata: Metadata = {
  title: "Homepage draft",
  robots: { index: false, follow: false },
};

export default function DesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
