import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  ArrowLeft,
  Sparkles,
  ArrowUp,
  X,
  RotateCcw,
  ArrowUpRight,
  Check,
  ArrowRight,
  Clock,
  ListChecks,
} from "lucide-react";

import InteractiveTour from "./InteractiveTour";
import StepGuide from "./StepGuide";

const readTime = (a) => `${Math.max(1, Math.ceil(a.steps.length / 2))} min`;

function GuideCard({ a, index, Icon, onOpen, tinted }) {
  const orange = index % 2 === 0;
  return (
    <button
      onClick={() => onOpen(a)}
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-5 text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(124,58,237,0.45)] motion-reduce:hover:translate-y-0 ${
        !tinted
          ? "border-gray-200 bg-white shadow-sm hover:border-brand-purple/40"
          : orange
            ? "border-brand-orange/40 bg-gradient-to-br from-brand-orange/15 via-white to-white shadow-md hover:border-brand-orange"
            : "border-brand-purple/40 bg-gradient-to-br from-brand-purple/15 via-white to-white shadow-md hover:border-brand-purple"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-150 ${
          orange ? "bg-brand-orange/20" : "bg-brand-purple/20"
        }`}
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-orange to-brand-purple transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="relative flex items-center justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
            orange
              ? "bg-gradient-to-br from-brand-orange to-brand-orange/70 shadow-brand-orange/30"
              : "bg-gradient-to-br from-brand-purple to-brand-purple/70 shadow-brand-purple/30"
          }`}
        >
          {Icon && <Icon className="h-5 w-5" />}
        </span>
        <span className="text-3xl font-black leading-none text-gray-900/[0.06]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="relative mt-4 text-base font-semibold leading-snug text-brand-gray transition-colors group-hover:text-brand-purple">
        {a.title}
      </h3>
      <p className="relative mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-500">
        {a.intro}
      </p>

      <div className="relative mt-auto flex items-center justify-between pt-5">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 transition-colors group-hover:bg-brand-orange/10 group-hover:text-brand-orange">
            <ListChecks className="h-3.5 w-3.5" /> {a.steps.length} steps
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1">
            <Clock className="h-3.5 w-3.5" /> {readTime(a)}
          </span>
        </div>
        <ArrowRight className="h-4 w-4 -translate-x-1 text-gray-400 opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-purple group-hover:opacity-100" />
      </div>
    </button>
  );
}

export default function HelpPage({ data }) {
  const { title, icon: HeroIcon, sections } = data;
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [activeSection, setActiveSection] = useState(sections[0]?.id);
  const [vote, setVote] = useState(null);

  // Assistant panel (closed by default)
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);
  const bodyRef = useRef(null);

  useEffect(() => {
    const prev = document.title;
    document.title = `${title} Help Center`;
    return () => {
      document.title = prev;
    };
  }, [title]);

  const articles = useMemo(
    () =>
      sections.flatMap((s) =>
        s.articles.map((a) => ({
          ...a,
          sectionId: s.id,
          sectionTitle: s.title,
        })),
      ),
    [sections],
  );

  const q = query.trim().toLowerCase();
  const results = q
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.intro.toLowerCase().includes(q),
      )
    : [];
  const activeIndex = articles.findIndex((a) => a.id === activeId);
  const active = activeIndex >= 0 ? articles[activeIndex] : null;
  const suggestions = articles.slice(0, 3);

  const current = sections.find((s) => s.id === activeSection) ?? sections[0];

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const openArticle = (a) => {
    setActiveId(a.id);
    setQuery("");
    setVote(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goOverview = () => {
    setActiveId(null);
    setQuery("");
  };

  const ask = (text) => {
    const t = text.trim();
    if (!t) return;
    const words = t
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);
    const matches = articles
      .map((a) => {
        const hay = `${a.title} ${a.intro}`.toLowerCase();
        return { a, score: words.filter((w) => hay.includes(w)).length };
      })
      .filter((m) => m.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, 3)
      .map((m) => m.a);

    setMessages((m) => [
      ...m,
      { role: "user", text: t },
      { role: "bot", matches },
    ]);
    setChatInput("");
  };

  const searchBox = (
    <div className="relative w-full sm:w-80">
      <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search in ${title}...`}
        className="w-full rounded-full border border-gray-200 bg-white py-3 pl-12 pr-4 text-base sm:py-3.5 sm:text-sm shadow-sm outline-none transition focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10"
      />
    </div>
  );

  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-3 pb-24 pt-4 sm:px-4 xl:flex-row">
      {/* Main */}
      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gray-200 bg-white p-1.5 text-sm shadow-sm"
            >
              <Link
                to="/"
                className="group inline-flex items-center gap-2 rounded-full pr-2 font-medium text-gray-500 transition-colors hover:text-brand-purple"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
                Help center
              </Link>
              <ChevronRight className="h-4 w-4 text-gray-300" />
              <button
                onClick={goOverview}
                aria-current={active ? undefined : "page"}
                className="rounded-full bg-brand-purple/10 px-3.5 py-1 font-semibold text-brand-purple transition-colors hover:bg-brand-purple hover:text-white"
              >
                {title}
              </button>
            </nav>
            {searchBox}
          </div>

          {!active && !q && (
            <div className="relative pt-2 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-brand-purple/10 blur-3xl"
              />

              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-purple/15 bg-white text-brand-orange shadow-lg shadow-brand-purple/10">
                <HeroIcon className="h-7 w-7" />
              </div>

              <span className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-brand-purple/15 bg-white px-3 py-1 text-xs font-medium text-gray-500 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                {articles.length} guides · {sections.length} topics
              </span>

              <h1 className="relative mt-3 text-3xl font-bold tracking-tight text-brand-gray sm:text-4xl">
                Learn{" "}
                <span className="relative inline-block text-brand-purple">
                  {title}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-brand-orange/70"
                  />
                </span>
              </h1>
              <p className="relative mt-2 text-gray-500">
                Pick a guide and follow along step by step.
              </p>
            </div>
          )}

          {/* Search results */}
          {q && (
            <div>
              <h2 className="mb-4 text-lg font-semibold text-brand-gray">
                {results.length} result{results.length !== 1 && "s"} for "
                {query}"
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {results.map((a, i) => (
                  <GuideCard
                    key={a.id}
                    a={a}
                    index={i}
                    Icon={sections.find((s) => s.id === a.sectionId)?.icon}
                    onOpen={openArticle}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Article */}
          {!q &&
            active &&
            (() => {
              const SecIcon = sections.find(
                (s) => s.id === active.sectionId,
              )?.icon;
              const related = articles
                .filter(
                  (a) => a.sectionId === active.sectionId && a.id !== active.id,
                )
                .slice(0, 3);
              const prev = articles[activeIndex - 1];
              const next = articles[activeIndex + 1];

              return (
                <article key={active.id} className="fade-up mx-auto">
                  {/* Main card */}
                  <div className="rounded-3xl border border-brand-purple/30 bg-gradient-to-br from-brand-purple/25 via-white to-brand-orange/25 p-4 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.18)] sm:p-8">
                    <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
                      {SecIcon && (
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-orange shadow-sm">
                          <SecIcon className="h-6 w-6" />
                        </span>
                      )}
                      <div>
                        <h1 className="text-2xl font-bold text-brand-gray sm:text-3xl">
                          {active.title}
                        </h1>
                        <p className="mt-2 leading-relaxed text-gray-500">
                          {active.intro}
                        </p>
                      </div>
                    </div>

                    <StepGuide steps={active.steps} />

                    {active.tip && (
                      <div className="mt-6 flex items-center gap-3 border-t border-gray-200 pt-5">
                        <Lightbulb className="h-5 w-5 shrink-0 text-brand-orange" />
                        <p className="text-sm text-brand-gray">{active.tip}</p>
                      </div>
                    )}
                  </div>

                  {/* Feedback card */}
                  <div className="mt-6 rounded-3xl border border-gray-200 bg-white p-5 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.18)]">
                    {vote ? (
                      <p className="flex items-center gap-2 text-sm font-medium text-brand-purple">
                        <Check className="h-4 w-4" /> Thanks for your feedback!
                      </p>
                    ) : (
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm font-medium text-brand-gray">
                          Was this guide helpful?
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setVote("yes")}
                            className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm hover:border-green-500 hover:text-green-600"
                          >
                            <ThumbsUp className="h-4 w-4" /> Yes
                          </button>
                          <button
                            onClick={() => setVote("no")}
                            className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm hover:border-red-400 hover:text-red-500"
                          >
                            <ThumbsDown className="h-4 w-4" /> No
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Keep going card */}
                  {related.length > 0 && (
                    <div className="mt-6 rounded-3xl border border-gray-200 bg-gray-50 p-5 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.18)] sm:p-6">
                      <h2 className="mb-4 text-lg font-semibold text-brand-gray">
                        Keep going
                      </h2>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {related.map((a, i) => (
                          <GuideCard
                            key={a.id}
                            a={a}
                            index={i}
                            Icon={SecIcon}
                            onOpen={openArticle}
                            tinted
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Prev / Next */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    {prev ? (
                      <button
                        onClick={() => openArticle(prev)}
                        className="group inline-flex w-full items-center gap-3 sm:w-fit rounded-full border border-brand-purple/30 bg-white py-1.5 pl-1.5 pr-5 text-left shadow-sm transition-all hover:border-brand-purple hover:shadow-md"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-purple/10 text-brand-purple transition-colors group-hover:bg-brand-purple group-hover:text-white">
                          <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-gray-400">
                            Previous
                          </span>
                          <span className="mt-0.5 block text-sm font-semibold text-brand-gray group-hover:text-brand-purple">
                            {prev.title}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <span className="hidden sm:block" />
                    )}

                    {next && (
                      <button
                        onClick={() => openArticle(next)}
                        className="group inline-flex w-full items-center justify-end gap-3 sm:w-fit rounded-full border border-brand-orange/40 bg-white py-1.5 pl-5 pr-1.5 text-right shadow-sm transition-all hover:border-brand-orange hover:shadow-md sm:ml-auto"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs text-gray-400">
                            Next
                          </span>
                          <span className="mt-0.5 block text-sm font-semibold text-brand-gray group-hover:text-brand-orange">
                            {next.title}
                          </span>
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange transition-colors group-hover:bg-brand-orange group-hover:text-white">
                          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })()}

          {/* Overview */}
          {!q && !active && (
            <div className="mt-8">
              {data.tour && <InteractiveTour tour={data.tour} />}

              {/* Start here */}
              {articles[0] && (
                <div className="relative mb-8 mt-10 flex flex-col gap-4 overflow-hidden rounded-3xl border border-brand-purple/15 bg-gradient-to-r from-brand-purple/10 via-white to-brand-orange/10 p-6 sm:flex-row sm:items-center">
                  <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-purple/15 blur-3xl" />
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-orange to-brand-purple text-white shadow-lg shadow-brand-purple/25">
                    <Sparkles className="h-6 w-6" />
                  </span>
                  <div className="relative min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
                      Start here
                    </p>
                    <p className="mt-0.5 text-lg font-semibold text-brand-gray">
                      {articles[0].title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {articles[0].steps.length} steps · {readTime(articles[0])}
                    </p>
                  </div>
                  <button
                    onClick={() => openArticle(articles[0])}
                    className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-brand-purple px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-purple/30 transition hover:-translate-y-0.5"
                  >
                    Begin
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              )}

              {/* Section pills (wrap into rows, no scrollbar) */}
              <div className="no-scrollbar mt-2 flex gap-2.5 overflow-x-auto py-3 sm:mx-auto sm:max-w-4xl sm:flex-wrap sm:justify-center">
                {sections.map((s) => {
                  const SIcon = s.icon;
                  const on = current.id === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setActiveSection(s.id)}
                      className={`inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                        on
                          ? "border-transparent bg-gradient-to-r from-brand-orange to-brand-purple text-white shadow-md shadow-brand-purple/25"
                          : "border-gray-200 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-brand-purple/40 hover:text-brand-purple"
                      }`}
                    >
                      <SIcon className="h-4 w-4" />
                      {s.title}
                    </button>
                  );
                })}
              </div>

              {/* Selected section only: re-animates on every pill switch via key */}
              <section key={current.id} className="mt-6">
                <div className="glide-up mb-5 text-center">
                  <h2 className="text-xl font-semibold text-brand-gray">
                    {current.title}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">{current.desc}</p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {current.articles.map((a, i) => (
                    <div
                      key={a.id}
                      className="glide-up h-full"
                      style={{ animationDelay: `${120 + i * 110}ms` }}
                    >
                      <GuideCard
                        a={a}
                        index={i}
                        Icon={current.icon}
                        onOpen={() =>
                          openArticle({ ...a, sectionId: current.id })
                        }
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>

      {/* Assistant panel */}
      {chatOpen && (
        <aside className="fixed bottom-3 left-3 right-3 top-20 z-50 flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl xl:sticky xl:bottom-auto xl:left-auto xl:right-auto xl:top-24 xl:z-auto xl:h-[calc(100vh-7rem)] xl:w-96 xl:shrink-0 xl:self-start xl:shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <span className="flex items-center gap-2 text-sm font-semibold text-brand-gray">
              <Sparkles className="h-4 w-4 text-brand-orange" /> Assistant
            </span>
            <div className="flex items-center gap-1 text-brand-purple">
              <button
                onClick={() => setMessages([])}
                aria-label="New chat"
                className="rounded-full p-2 transition hover:bg-brand-purple/10"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                onClick={() => setChatOpen(false)}
                aria-label="Close assistant"
                className="rounded-full p-2 transition hover:bg-brand-purple/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div ref={bodyRef} className="flex-1 overflow-y-auto px-4 py-5">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col">
                <div className="mt-4 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-orange to-brand-purple text-white">
                    <Sparkles className="h-8 w-8" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-brand-gray">
                    Hey, how can I help?
                  </h3>
                </div>
                <div className="mt-auto space-y-3 pt-8">
                  {suggestions.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => ask(a.title)}
                      className="flex w-full items-center gap-3 rounded-2xl bg-gray-50 p-3 text-left text-sm text-brand-gray transition hover:bg-brand-purple/5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-orange shadow-sm">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <span className="line-clamp-2">{a.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((m, i) =>
                  m.role === "user" ? (
                    <div key={i} className="flex justify-end">
                      <p className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-purple px-4 py-2.5 text-sm text-white">
                        {m.text}
                      </p>
                    </div>
                  ) : (
                    <div key={i} className="space-y-2">
                      <p className="text-sm text-brand-gray">
                        {m.matches.length
                          ? "These guides should help:"
                          : "I couldn't find a match. Try different keywords."}
                      </p>
                      {m.matches.map((a) => (
                        <button
                          key={a.id}
                          onClick={() => {
                            openArticle(a);
                            if (window.innerWidth < 1280) setChatOpen(false);
                          }}
                          className="group flex w-full items-center justify-between gap-3 rounded-2xl bg-gray-50 p-3 text-left transition hover:bg-brand-purple/5"
                        >
                          <span>
                            <span className="block text-xs text-brand-purple">
                              {a.sectionTitle}
                            </span>
                            <span className="text-sm font-medium text-brand-gray">
                              {a.title}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:text-brand-purple" />
                        </button>
                      ))}
                    </div>
                  ),
                )}
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 p-3">
            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1.5 pl-4 pr-1.5 transition focus-within:border-brand-purple focus-within:ring-4 focus-within:ring-brand-purple/10">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && ask(chatInput)}
                placeholder="Ask a question..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
              <button
                onClick={() => ask(chatInput)}
                disabled={!chatInput.trim()}
                aria-label="Send"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-purple text-white transition hover:opacity-90 disabled:bg-gray-300"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      )}

      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          aria-label="Open assistant"
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-brand-purple p-4 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3 text-sm font-semibold text-white shadow-xl shadow-brand-purple/30 transition hover:-translate-y-0.5"
        >
          <Sparkles className="h-4 w-4" />{" "}
          <span className="hidden sm:inline">Ask assistant</span>
        </button>
      )}
    </div>
  );
}
