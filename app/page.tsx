import Link from "next/link";
import { profile } from "./data/content";

// Temporary: replaced by the chosen design.
const drafts = [
  { href: "/design/a", name: "A" },
  { href: "/design/b", name: "B" },
  { href: "/design/c", name: "C" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-2xl font-semibold">{profile.name}</h1>
      <p className="mt-2 text-white/70">Homepage drafts</p>
      <ul className="mt-8 grid gap-3">
        {drafts.map((d) => (
          <li key={d.href}>
            <Link
              href={d.href}
              className="block rounded-xl border border-white/10 bg-white/5 px-5 py-4 hover:bg-white/10"
            >
              Design {d.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
