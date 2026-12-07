import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function FeatureCard({ feature }) {
  const Icon = feature.icon;
  const count = feature.articles?.length ?? 0;

  // Cursor-following glow
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <Link
      to={`/${feature.slug}`}
      onMouseMove={move}
      className="group block rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40"
    >
      <style>{`
  @keyframes arrowLoop {
    0%   { transform: translate(-130%, 130%); opacity: 0; }
    35%  { transform: translate(0, 0); opacity: 1; }
    65%  { transform: translate(0, 0); opacity: 1; }
    100% { transform: translate(130%, -130%); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .arrow-loop { animation: none !important; }
  }
`}</style>
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] will-change-transform group-hover:-translate-y-1.5 group-hover:border-brand-orange/40 group-hover:shadow-xl group-hover:shadow-brand-orange/10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgba(254,137,5,0.10), transparent 70%)",
          }}
        />

        <div className="relative flex h-full flex-col">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange transition-all duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105 group-hover:bg-brand-orange group-hover:text-white">
            {Icon && <Icon className="h-6 w-6" />}
          </span>

          <h3 className="mt-5 text-lg font-semibold text-brand-gray transition-colors duration-300 group-hover:text-brand-purple">
            {feature.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
            {feature.desc}
          </p>

          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="text-sm text-gray-400">
              {count} {count === 1 ? "article" : "articles"}
            </span>
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-gray-200 text-brand-gray transition-all duration-500 ease-out group-hover:border-brand-purple group-hover:bg-brand-purple group-hover:text-white">
              <ArrowUpRight className="arrow-loop h-4 w-4 group-hover:animate-[arrowLoop_2.4s_ease-in-out_infinite]" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
