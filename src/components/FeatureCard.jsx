import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function FeatureCard({ feature }) {
  const Icon = feature.icon;
  const count = feature.articles?.length ?? 0;

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <Link
      to={`/${feature.slug}`}
      onMouseMove={move}
      className="group block h-full rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40"
    >
      <div className="relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-5 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5 group-hover:border-brand-orange/40 group-hover:shadow-xl group-hover:shadow-brand-orange/10">
        {/* cursor glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(200px circle at var(--x, 50%) var(--y, 50%), rgba(254,137,5,0.12), transparent 70%)",
          }}
        />
        {/* corner blob */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-orange/10 blur-2xl transition-all duration-500 group-hover:scale-125 group-hover:bg-brand-orange/20"
        />

        <div className="relative flex h-full flex-col">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange transition-all duration-500 group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-brand-orange group-hover:text-white">
            {Icon && <Icon className="h-5 w-5" />}
          </span>

          <h3 className="mt-4 text-[15px] font-semibold leading-snug text-brand-gray transition-colors duration-300 group-hover:text-brand-purple">
            {feature.title}
          </h3>

          <div className="mt-auto flex items-center justify-between pt-5">
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500 transition-colors group-hover:bg-brand-orange/10 group-hover:text-brand-orange">
              {count} {count === 1 ? "article" : "articles"}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-brand-gray transition-all duration-500 group-hover:border-brand-purple group-hover:bg-brand-purple group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}