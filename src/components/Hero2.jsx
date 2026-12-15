import { useEffect, useRef, useState } from "react";
import { ArrowUp, Search } from "lucide-react";
import logo from "../assets/Asset 12.png";

const SUGGESTIONS = [
  "Business Pulse",
  "Projects & Tasks",
  "Inbox",
  "Files",
  "Automations",
];

export default function Hero({ query, onChange, onSubmit }) {
  const inputRef = useRef(null);

  // works with or without parent-controlled state
  const [inner, setInner] = useState("");
  const controlled = typeof onChange === "function";
  const value = controlled ? (query ?? "") : inner;
  const setValue = (v) => (controlled ? onChange(v) : setInner(v));
  const hasText = value.trim().length > 0;

  // Press "/" anywhere to jump to the search box
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const rise = (i) => ({ animationDelay: `${i * 90}ms` });

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-gradient-to-b from-white via-white to-[#fff7ef] px-4 py-20">
      <style>{`
        @keyframes heroIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes heroFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .hero-in { animation: heroIn .7s cubic-bezier(.22,1,.36,1) both; }
        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-in, .hero-float { animation: none; } }
      `}</style>

      {/* dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(107,114,128,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 45%, #000 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 45%, #000 20%, transparent 100%)",
        }}
      />

      {/* glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-[95%] -translate-y-1/2 rounded-full bg-brand-orange/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-[5%] -translate-y-1/2 rounded-full bg-brand-purple/20 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <div className="hero-in flex justify-center" style={rise(0)}>
          <img
            src={logo}
            alt="Arazen"
            className="hero-float h-12 w-auto sm:h-14"
          />
        </div>

        <h1
          className="hero-in mt-10 text-4xl font-bold tracking-tight text-brand-gray sm:text-5xl lg:text-6xl"
          style={rise(1)}
        >
          Welcome to Arazen{" "}
          <span className="bg-gradient-to-r from-brand-orange to-brand-purple bg-clip-text text-transparent">
            Help Center
          </span>
        </h1>
        <p
          className="hero-in mt-4 text-lg text-gray-500 sm:text-2xl"
          style={rise(2)}
        >
          How can we help you?
        </p>

        {/* Search */}
        <form
          className="hero-in mx-auto mt-12 max-w-3xl"
          style={rise(3)}
          onSubmit={(e) => {
            e.preventDefault();
            if (hasText) onSubmit?.(value);
          }}
        >
          <div className="rounded-full bg-gray-300/70 p-[1.5px] shadow-[0_12px_40px_-16px_rgba(16,24,40,0.25)] transition-all duration-300 focus-within:bg-gradient-to-r focus-within:from-brand-orange focus-within:to-brand-purple focus-within:shadow-[0_20px_50px_-18px_rgba(124,58,237,0.4)]">
            <div className="flex items-center rounded-full bg-white">
              <Search className="ml-6 h-5 w-5 shrink-0 text-gray-400" />
              <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search for help"
                aria-label="Search for help"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-5 pl-3 pr-2 text-base text-brand-gray outline-none placeholder:text-gray-400 sm:text-lg"
              />
              <button
                type="submit"
                disabled={!hasText}
                aria-label="Search"
                className={`mr-2.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                  hasText
                    ? "bg-gradient-to-br from-brand-orange to-brand-purple text-white shadow-lg shadow-brand-purple/30 hover:scale-105 active:scale-95"
                    : "cursor-not-allowed bg-gray-200 text-gray-400"
                }`}
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </div>
          </div>
        </form>

        {/* Quick topics */}
        <div
          className="hero-in mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2"
          style={rise(4)}
        >
          <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Popular
          </span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setValue(s);
                inputRef.current?.focus();
              }}
              className="rounded-full border border-gray-200 bg-white/80 px-3.5 py-1.5 text-sm text-gray-600 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-orange/40 hover:text-brand-orange hover:shadow-md"
            >
              {s}
            </button>
          ))}
        </div>

        <p
          className="hero-in mx-auto mt-8 max-w-md text-xs leading-relaxed text-gray-500"
          style={rise(5)}
        >
          By using this service, you agree to Arazen's{" "}
          <a
            href="/terms"
            className="font-medium text-brand-purple underline decoration-brand-purple/30 underline-offset-2 transition hover:text-brand-orange hover:decoration-brand-orange"
          >
            Terms of Service
          </a>
          . Your searches may be used to improve{" "}
          <a
            href="/privacy"
            className="font-medium text-brand-purple underline decoration-brand-purple/30 underline-offset-2 transition hover:text-brand-orange hover:decoration-brand-orange"
          >
            Arazen Help Center
          </a>
          .
        </p>
      </div>
    </section>
  );
}
