import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "./data/content";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-white/80">
        That address doesn&rsquo;t exist. These do:
      </p>
      <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
        {[
          { href: "/", name: "Home" },
          ...projects.map((p) => ({
            href: `/projects/${p.slug}`,
            name: p.name,
          })),
        ].map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex min-h-12 items-center hover:underline"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
