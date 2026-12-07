import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import logo from "../assets/Asset 5.png";

export default function Hero({ query = "", onChange, onSubmit }) {
  const inputRef = useRef(null);
  const hasText = query.trim().length > 0;

  // Press "/" anywhere to jump to the search box
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const rise = (i) => ({ animationDelay: `${i * 90}ms` });

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-white px-4">
      <style>{`
        @keyframes heroIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes heroFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .hero-in { animation: heroIn .7s cubic-bezier(.22,1,.36,1) both; }
        .hero-float { animation: heroFloat 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .hero-in, .hero-float { animation: none; } }
      `}</style>

      {/* Soft background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-[90%] -translate-y-1/2 rounded-full bg-brand-orange/15 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-[10%] -translate-y-1/2 rounded-full bg-brand-purple/15 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <div className="hero-in flex justify-center" style={rise(0)}>
          <img
            src={logo}
            alt="Arazen"
            className="hero-float h-20 w-auto sm:h-24"
          />
        </div>

        <h1
          className="hero-in mt-10 text-4xl font-semibold tracking-tight text-brand-gray sm:text-5xl"
          style={rise(1)}
        >
          Welcome to Arazen Help Center
        </h1>
        <p
          className="hero-in mt-3 text-xl text-gray-500 sm:text-2xl"
          style={rise(2)}
        >
          How can we help you?
        </p>

        {/* Search */}
        <form
          className="hero-in mx-auto mt-10 max-w-2xl"
          style={rise(3)}
          onSubmit={(e) => {
            e.preventDefault();
            if (hasText) onSubmit?.(query);
          }}
        >
          <div className="rounded-full bg-gray-200 p-[1.5px] shadow-sm transition-all duration-300 focus-within:bg-gradient-to-r focus-within:from-brand-orange focus-within:to-brand-purple focus-within:shadow-xl focus-within:shadow-brand-purple/10">
            <div className="flex items-center rounded-full bg-white">
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder="Search for help"
                aria-label="Search for help"
                className="min-w-0 flex-1 bg-transparent py-4 pl-6 pr-2 text-base text-brand-gray outline-none placeholder:text-gray-400"
              />
              {/* {!hasText && (
                <kbd className="mr-3 hidden rounded-md border border-gray-200 px-2 py-0.5 text-xs text-gray-400 sm:block">
                  /
                </kbd>
              )} */}
              <button
                type="submit"
                disabled={!hasText}
                aria-label="Search"
                className="mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-orange to-brand-purple text-white transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-30 enabled:hover:scale-105 enabled:active:scale-95"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </div>
          </div>
        </form>

        <p
          className="hero-in mx-auto mt-6 max-w-md text-xs leading-relaxed text-gray-500"
          style={rise(4)}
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
