import type { Metadata } from "next";
import HomePage from "../components/HomePage";

// Draft for comparison with the home page. Remove once one is chosen.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Look2() {
  return <HomePage bold />;
}
