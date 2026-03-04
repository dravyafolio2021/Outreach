import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demos, getDemoBySlug } from "@/lib/demos";

type DemoPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: DemoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);

  if (!demo) {
    return { title: "Demo Not Found | Cora Demo" };
  }

  return {
    title: `${demo.name} Preview | Cora Demo`,
    description: demo.description,
  };
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { slug } = await params;
  const demo = getDemoBySlug(slug);

  if (!demo) {
    notFound();
  }

  return (
    <div className="page-shell min-h-screen px-4 py-5 sm:py-6">
      <main className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex rounded-full border border-[#d7dce8] bg-white px-4 py-2 text-sm font-semibold text-[#1c2435] transition hover:bg-[#f2f4f8]"
        >
          ← Back to gallery
        </Link>

        <section className="mt-3 rounded-2xl border border-[#dfe4ef] bg-white p-3 shadow-sm sm:p-4">
          <div className="rounded-xl border border-[#e7ebf4] bg-[#f8f9fc] p-2.5">
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c5cad5]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#bcc2d0]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#b2b9c7]" />
              <span className="ml-2 rounded-full bg-white px-2.5 py-1 text-xs text-[#536079]">{demo.previewUrl}</span>
            </div>
            <div className="rounded-lg border border-[#dde3ee] bg-white p-3 sm:p-4">
              <div className="mb-2 h-2 w-28 rounded-full bg-[#d7deea]" />
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <div className="h-36 rounded-lg bg-[#eceff5] sm:h-52" />
                  <div className="mt-2 h-8 rounded-md bg-[#f0f3f8]" />
                </div>
                <div className="space-y-2">
                  <div className="h-14 rounded-md bg-[#e7ebf3]" />
                  <div className="h-14 rounded-md bg-[#ecf0f6]" />
                  <div className="h-16 rounded-md bg-[#e3e8f1]" />
                </div>
              </div>
              <div className="mt-3 max-w-xl rounded-xl border border-[#e2e7f0] bg-[#fbfcfe] p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#677086]">{demo.sector}</p>
                <h1 className="mt-1 font-heading text-2xl font-semibold text-[#121826] sm:text-3xl">{demo.name}</h1>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3f495f] sm:text-base">{demo.description}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-3 rounded-2xl border border-[#e1e6f0] bg-white p-4">
          <h2 className="font-heading text-lg font-semibold text-[#121826] sm:text-xl">Preview Notes</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#52607a] sm:text-base">
            This page gives a full-size project preview panel for the selected demo card. Replace the placeholder
            wireframe with screenshots, videos, or an iframe embed when you connect real demo content.
          </p>
        </section>
      </main>
    </div>
  );
}
