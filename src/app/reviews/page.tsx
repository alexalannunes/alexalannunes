import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews | Alex Alan Nunes",
  description:
    "English product reviews focused on tech and home office for developers — specs, pros and cons, comparisons, FAQ and a clear verdict.",
  alternates: {
    canonical: "/reviews",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/reviews`,
    title: "Reviews | Alex Alan Nunes",
    description:
      "English product reviews focused on tech and home office for developers — specs, pros and cons, comparisons, FAQ and a clear verdict.",
  },
};

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-pf-bg px-6 py-16 text-pf-content">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold">Reviews</h1>
        <p className="mt-4 text-lg opacity-80">
          English product reviews, focused on tech and home office for developers — with specs,
          pros and cons, comparisons, FAQ and a clear verdict.
        </p>
        <ul className="mt-10 space-y-6">
          <li className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <Link
              href="/reviews/macbook-air-m5"
              className="text-xl font-bold underline"
            >
              MacBook Air M5 Review (2026): The Best Everyday Laptop for Most People?
            </Link>
            <p className="mt-2 opacity-80">
              Rating 9.0 / 10 · List price $1,299 (US) · Updated December 5, 2026
            </p>
            <p className="mt-2">
              The safest laptop to buy in 2026 for most people — silent, light, fast enough for
              coding, photo editing and light video work, and with all-day battery.
            </p>
          </li>
        </ul>
      </div>
    </main>
  );
}
