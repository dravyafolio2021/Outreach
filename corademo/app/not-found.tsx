import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-[#dde2ee] bg-white p-6 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#697287]">404</p>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-[#111827]">Demo not found</h1>
        <p className="mt-2 text-sm text-[#546078]">The preview link is invalid or this demo has been removed.</p>
        <Link
          href="/"
          className="mt-5 inline-flex rounded-full bg-[#10131b] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go back home
        </Link>
      </div>
    </main>
  );
}
