import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { businessPulse } from "../data/businessPulse";
import { projectsTasks } from "../data/projectsTasks";
import { inbox } from "../data/inbox";
import { whatsapp } from "../data/whatsapp";
import { files } from "../data/files";
import { commandCenter } from "../data/commandCenter";
import { workspaces } from "../data/workspaces";
import { campaigns } from "../data/campaigns";
import { automations } from "../data/automations";
import { controlCenter } from "../data/controlCenter";

const guides = {
  "business-pulse": businessPulse,
  "projects-and-tasks": projectsTasks,
  inbox,
  whatsapp,
  files,
  "command-center": commandCenter,
  workspaces,
  campaigns,
  automations,
  "control-center": controlCenter,
};

const tones = [
  {
    tile: "from-brand-orange to-brand-orange/70 shadow-brand-orange/30",
    blob: "bg-brand-orange/15",
    text: "group-hover:text-brand-orange",
    chip: "group-hover:bg-brand-orange/10 group-hover:text-brand-orange",
    dot: "bg-brand-orange",
  },
  {
    tile: "from-brand-purple to-brand-purple/70 shadow-brand-purple/30",
    blob: "bg-brand-purple/15",
    text: "group-hover:text-brand-purple",
    chip: "group-hover:bg-brand-purple/10 group-hover:text-brand-purple",
    dot: "bg-brand-purple",
  },
];

export default function FeatureCard({ feature, index = 0 }) {
  const Icon = feature.icon;
  const articles =
    guides[feature.slug]?.sections.flatMap((s) => s.articles) ??
    feature.articles ??
    [];
  const count = articles.length;
  const extra = count - 3;
  const t = tones[index % 2];

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <Link
      to={`/${feature.slug}`}
      onMouseMove={move}
      className="group block h-full rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/50 focus-visible:ring-offset-2"
    >
      {/* gradient border */}
      <div className="h-full rounded-[24px] bg-gradient-to-br from-brand-orange/50 via-gray-300 to-brand-purple/50 p-[1.5px] shadow-[0_10px_30px_-12px_rgba(16,24,40,0.25)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:from-brand-orange group-hover:via-brand-purple/60 group-hover:to-brand-purple group-hover:shadow-[0_24px_48px_-20px_rgba(124,58,237,0.4)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[22.5px] bg-white p-4 sm:min-h-[210px] sm:p-5">
          {/* watermark number */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-5 hidden select-none sm:block text-[72px] font-black leading-none text-gray-900/[0.05] transition-colors duration-500 group-hover:text-gray-900/[0.08]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* ambient blob */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-150 ${t.blob}`}
          />
          {/* cursor spotlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--x, 50%) var(--y, 50%), rgba(254,137,5,0.10), transparent 70%)",
            }}
          />

          {/* top row: icon + title + chip */}
          <div className="relative flex items-center gap-3">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.tile}`}
            >
              {Icon && <Icon className="h-5 w-5" />}
            </span>
            <div className="min-w-0 flex-1">
              <h3
                className={`truncate text-base font-bold tracking-tight text-brand-gray transition-colors duration-300 sm:text-lg ${t.text}`}
              >
                {feature.title}
              </h3>
              <p className="text-xs text-gray-500 sm:hidden">
                {count} {count === 1 ? "guide" : "guides"}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-gray-400 sm:hidden" />
            <span
              className={`hidden shrink-0 items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500 transition-colors duration-300 sm:inline-flex ${t.chip}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {count}
            </span>
          </div>

          {/* article list */}
          {articles.length > 0 && (
            <ul className="relative mt-4 hidden space-y-1.5 sm:block">
              {articles.slice(0, 3).map((a, i) => (
                <li
                  key={a.slug ?? a.title ?? i}
                  className="flex items-center gap-2.5 text-sm text-gray-600 transition-transform duration-300 group-hover:translate-x-1"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${t.dot}`}
                  />
                  <span className="truncate">{a.title}</span>
                </li>
              ))}
            </ul>
          )}

          {extra > 0 && (
            <p className="relative mt-2 hidden pl-4 text-xs font-semibold text-gray-400 sm:block">
              +{extra} more {extra === 1 ? "guide" : "guides"}
            </p>
          )}

          {/* footer */}
          <div className="relative mt-auto hidden pt-4 sm:block">
            <span
              className={`inline-flex items-center gap-2 text-sm font-semibold text-brand-gray transition-colors duration-300 ${t.text}`}
            >
              <span className="relative">
                Explore guides
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </span>
              <ArrowRight className="h-4 w-4 -translate-x-1 opacity-60 transition-all duration-300 group-hover:translate-x-1.5 group-hover:opacity-100" />
            </span>
          </div>

          {/* bottom sweep bar */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-orange to-brand-purple transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
          />
        </div>
      </div>
    </Link>
  );
}
