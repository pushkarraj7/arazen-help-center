import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[60%] top-[55%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-purple/10 blur-3xl"
      />

      <div className="relative w-full max-w-lg rounded-3xl border border-gray-200 bg-white/80 p-10 text-center shadow-xl shadow-brand-orange/5 backdrop-blur">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
          <SearchX className="h-7 w-7" />
        </span>

        <p className="mt-6 bg-gradient-to-r from-brand-orange to-brand-purple bg-clip-text text-7xl font-extrabold tracking-tight text-transparent">
          404
        </p>

        <h1 className="mt-3 text-2xl font-semibold text-brand-gray">
          Page not found
        </h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-purple px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Help Center
        </Link>
      </div>
    </section>
  );
}