import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="bg-grid">
      <div className="mx-auto max-w-6xl px-4 py-32 text-center sm:px-6">
        <p className="font-display text-6xl font-bold tracking-[-0.015em] text-brand">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.015em] text-navy">Page not found</h1>
        <Link href="/" className="bg-brand-gradient mt-8 inline-flex rounded-full px-7 py-3 font-semibold text-white">Back to home</Link>
      </div>
    </section>
  );
}
