import Link from "next/link";
import { demos } from "@/lib/demos";

export default function Home() {
  return (
    <div className="page-shell min-h-screen">
      <header className="mx-auto max-w-6xl px-4 pt-4 sm:pt-5">
        <nav className="flex items-center justify-between rounded-full border border-[#1d212b] bg-[#11131a] px-4 py-2.5 text-white shadow-sm sm:px-6">
          <span className="font-heading text-[1.7rem] leading-none tracking-tight sm:text-[1.85rem]">CoraDemo</span>
          <div className="hidden items-center gap-8 text-sm text-white/80 md:flex">
            <Link href="/" className="text-white">
              Home
            </Link>
            <a href="#demos" className="transition hover:text-white">
              Demos
            </a>
            <a href="#about" className="transition hover:text-white">
              About
            </a>
          </div>
          <a
            href="#demos"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#11131a] transition hover:bg-[#f2f3f5]"
          >
            Browse
          </a>
        </nav>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col px-4 pb-8 pt-9 sm:pt-10">
        <section className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-4 inline-flex items-center rounded-full border border-[#d5d9e3] bg-white px-3 py-1 text-xs text-[#51596b]">
            Curated demo directory
          </div>
          <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-[#0f131b] sm:text-5xl md:text-6xl">
            Premium Monochrome Demo Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5b6376] sm:text-base">
            Minimal and professional multi-site previews. Open any card to view a dedicated full preview page.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
            <a
              href="#demos"
              className="w-full rounded-full bg-[#10131a] px-5 py-3 text-sm font-semibold text-white sm:w-auto"
            >
              View Demos
            </a>
            <a
              href="#about"
              className="w-full rounded-full border border-[#d4d9e4] bg-white px-5 py-3 text-sm font-semibold text-[#1b2232] sm:w-auto"
            >
              UX Notes
            </a>
          </div>
          <p id="about" className="mt-4 text-xs text-[#697186] sm:text-sm">
            Dense spacing, clear hierarchy, mobile-first responsiveness.
          </p>
        </section>

        <section id="demos" className="mt-8 sm:mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-heading text-2xl font-semibold text-[#131824]">Site Demos</h2>
            <span className="text-xs text-[#667085] sm:text-sm">{demos.length} previews</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {demos.map((demo) => (
              <Link
                key={demo.slug}
                href={`/demos/${demo.slug}`}
                className="group rounded-2xl border border-[#e0e4ed] bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="rounded-xl border border-[#e8ecf4] bg-[#f4f6fa] p-2">
                  <div className="mb-2 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#c5cad5]" />
                    <span className="h-2 w-2 rounded-full bg-[#bcc2d0]" />
                    <span className="h-2 w-2 rounded-full bg-[#b2b9c7]" />
                  </div>
                  <div className="h-32 rounded-lg border border-[#dfe4ed] bg-white p-2">
                    <div className="h-1.5 w-20 rounded-full bg-[#d8dde8]" />
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      <div className="col-span-2 h-14 rounded-md bg-[#eceff5]" />
                      <div className="h-14 rounded-md bg-[#e4e8f1]" />
                    </div>
                    <div className="mt-1.5 h-7 rounded-md bg-[#f0f3f8]" />
                  </div>
                </div>
                <div className="px-1 pb-1 pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#6a7388]">{demo.sector}</p>
                  <h3 className="mt-0.5 font-heading text-lg font-semibold text-[#111827]">{demo.name}</h3>
                  <p className="mt-0.5 text-sm text-[#566078]">{demo.summary}</p>
                  <span className="mt-3 inline-flex text-sm font-semibold text-[#1e2533]">Open preview</span>
                </div>
              </Link>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
}
