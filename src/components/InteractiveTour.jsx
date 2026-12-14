import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  MousePointerClick,
} from "lucide-react";

export default function InteractiveTour({ tour }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  const [ratios, setRatios] = useState({});
  const ratio = ratios[screenIdx] ?? 16 / 9;

  const screen = tour.screens[screenIdx];
  const spots = screen.spots;
  const spot = spots[activeIdx];
  const viewRef = useRef(null);

  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    el.scrollTo({
      left: ((spot.x + spot.w / 2) / 100) * el.scrollWidth - el.clientWidth / 2,
      behavior: "smooth",
    });
  }, [spot]);
  const tips = spot.tips?.length
    ? spot.tips
    : ["Click the highlighted area on the screenshot to try it yourself."];

  const changeScreen = (i) => {
    setScreenIdx(i);
    setActiveIdx(0);
  };

  return (
    <section className="mb-12">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold text-brand-gray">
            <MousePointerClick className="h-5 w-5 text-brand-orange" />
            Interactive tour
          </h2>
          <p className="text-sm text-gray-500">
            Click any numbered dot to see what it does.
          </p>
        </div>
        <div className="no-scrollbar flex w-full gap-1 overflow-x-auto rounded-full bg-gray-100 p-1 sm:w-auto sm:max-w-full">
          {tour.screens.map((s, i) => (
            <button
              key={s.label}
              onClick={() => changeScreen(i)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${
                i === screenIdx
                  ? "bg-white text-brand-purple shadow-sm"
                  : "text-gray-500 hover:text-brand-gray"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        {/* Screenshot */}
        <div className="min-w-0 lg:col-span-8">
          <div
            ref={viewRef}
            className="no-scrollbar overflow-x-auto rounded-3xl"
          >
            <div
              className="relative w-[180%] sm:w-full overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 shadow-lg shadow-brand-purple/10"
              style={{ aspectRatio: ratio }}
            >
              <img
                key={screenIdx}
                src={screen.image}
                alt={screen.label}
                draggable={false}
                onLoad={(e) =>
                  setRatios((r) => ({
                    ...r,
                    [screenIdx]: e.target.naturalWidth / e.target.naturalHeight,
                  }))
                }
                className="fade-up absolute inset-0 h-full w-full select-none object-cover"
              />

              {/* Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-2xl border-2 border-brand-purple transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                style={{
                  left: `${spot.x}%`,
                  top: `${spot.y}%`,
                  width: `${spot.w}%`,
                  height: `${spot.h}%`,
                  boxShadow: "0 0 0 9999px rgba(255,255,255,0.72)",
                }}
              />

              {/* Numbered dots */}
              {spots.map((s, i) => {
                const on = i === activeIdx;
                const [dx, dy] = s.dot ?? [s.x, s.y];
                return (
                  <button
                    key={s.title}
                    onClick={() => setActiveIdx(i)}
                    aria-label={s.title}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 ${
                      on ? "z-20" : "z-10"
                    }`}
                    style={{
                      left: `max(14px, ${dx}%)`,
                      top: `max(14px, ${dy}%)`,
                    }}
                  >
                    {!on && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand-orange/50" />
                    )}
                    <span
                      className={`relative flex items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white transition-all duration-300 group-hover:scale-125 ${
                        on
                          ? "h-7 w-7 scale-110 bg-brand-purple shadow-lg shadow-brand-purple/40"
                          : "h-6 w-6 bg-brand-orange shadow-md shadow-brand-orange/30"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span
                      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-brand-gray px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 ${
                        dx > 70 ? "right-9" : "left-9"
                      }`}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-gray-400 sm:hidden">
          Swipe to see the full screen
        </p>

        {/* Details */}
        <div className="relative min-w-0 lg:col-span-4">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-brand-purple/10 bg-gradient-to-br from-brand-purple/5 via-white to-brand-orange/5 shadow-lg shadow-brand-purple/5 lg:absolute lg:inset-0">
            {/* progress */}
            <div className="h-1 w-full bg-gray-100">
              <div
                className="h-full bg-gradient-to-r from-brand-orange to-brand-purple transition-all duration-500"
                style={{ width: `${((activeIdx + 1) / spots.length) * 100}%` }}
              />
            </div>

            <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
                Step {activeIdx + 1} of {spots.length}
              </span>

              <div
                key={`${screenIdx}-${activeIdx}`}
                className="thin-scroll fade-up mt-4 min-h-0 flex-1 overflow-y-auto pr-2"
              >
                <h3 className="text-xl font-bold text-brand-gray">
                  {spot.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {spot.desc}
                </p>

                <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Good to know
                </p>
                <ul className="space-y-2">
                  {tips.map((t) => (
                    <li
                      key={t}
                      className="flex gap-2 rounded-xl border border-brand-orange/15 bg-white/80 p-3 text-sm text-brand-gray"
                    >
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
                <button
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                  disabled={activeIdx === 0}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-brand-gray transition hover:border-brand-purple hover:text-brand-purple disabled:opacity-30"
                  aria-label="Previous"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {spots.map((s, i) => (
                    <button
                      key={s.title}
                      onClick={() => setActiveIdx(i)}
                      aria-label={s.title}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeIdx
                          ? "w-6 bg-brand-purple"
                          : "w-1.5 bg-gray-300 hover:bg-brand-orange"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() =>
                    setActiveIdx((i) => Math.min(spots.length - 1, i + 1))
                  }
                  disabled={activeIdx === spots.length - 1}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-purple text-white shadow-md shadow-brand-purple/30 transition hover:opacity-90 disabled:opacity-30"
                  aria-label="Next"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
