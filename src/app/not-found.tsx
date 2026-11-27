import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-32 text-center">
      <p className="font-display text-7xl font-semibold text-brand-600">404</p>
      <h1 className="font-display mt-6 text-2xl font-semibold text-ink-950 sm:text-3xl">
        This page hasn&apos;t been produced yet.
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-ink-500">
        The page you&apos;re looking for doesn&apos;t exist — but your story does.
        Let&apos;s get you back on set.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-700/25 transition-colors duration-200 hover:bg-brand-500"
      >
        Back to home
      </Link>
    </section>
  );
}
