import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Lightbulb,
  ThumbsUp,
  ThumbsDown,
  ArrowLeft,
  LayoutGrid,
  Sparkles,
  ArrowUp,
  X,
  RotateCcw,
  ArrowUpRight,
  Check,
  ArrowRight,
} from "lucide-react";

export default function HelpPage({ data }) {
  const { title, icon: HeroIcon, sections } = data;
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [openSection, setOpenSection] = useState(null);
  const [vote, setVote] = useState(null);
  const [done, setDone] = useState([]);

  // Assistant panel
  const [chatOpen, setChatOpen] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1280,
  );
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([]);
  const bodyRef = useRef(null);

  // Page title (favicon stays the same)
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

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const openArticle = (a) => {
    setActiveId(a.id);
    setOpenSection(a.sectionId);
    setQuery("");
    setVote(null);
    setDone([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goOverview = () => {
    setActiveId(null);
    setQuery("");
  };

  // Simple keyword matching over your articles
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
    <div className="relative mx-auto my-6 max-w-2xl">
      <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search in ${title}...`}
        className="w-full rounded-full border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-sm shadow-sm outline-none transition focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10"
      />
    </div>
  );

  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-4 py-8 lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:sticky lg:top-24 lg:w-72 lg:shrink-0 lg:self-start">
        <Link
          to="/"
          className="group mb-5 flex items-center gap-3 rounded-2xl border border-brand-purple/10 bg-gradient-to-r from-brand-purple/5 via-white to-brand-orange/5 p-2.5 pr-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/30 hover:shadow-md"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-orange shadow-sm transition-all duration-300 group-hover:bg-brand-purple group-hover:text-white">
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-gray-400">
              Back to
            </span>
            <span className="block text-sm font-semibold text-brand-gray transition-colors group-hover:text-brand-purple">
              All help topics
            </span>
          </span>
          <LayoutGrid className="h-4 w-4 text-gray-300 transition-all duration-300 group-hover:rotate-90 group-hover:text-brand-orange" />
        </Link>

        <button
          onClick={goOverview}
          className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
            !active ? "bg-brand-purple/10" : "hover:bg-gray-50"
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
            <LayoutGrid className="h-4 w-4" />
          </span>
          <span className="font-semibold text-brand-gray">{title}</span>
        </button>

        <nav className="space-y-1">
          {sections.map((s) => {
            const SIcon = s.icon;
            const isOpen = openSection === s.id;
            const isActive = active?.sectionId === s.id;
            const isHighlighted = isOpen || isActive;
            return (
              <div key={s.id}>
                <button
                  onClick={() => setOpenSection(isOpen ? null : s.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    isHighlighted
                      ? "bg-brand-purple/10 text-brand-purple"
                      : "text-brand-gray hover:bg-gray-50"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      isHighlighted
                        ? "bg-brand-purple/10 text-brand-purple"
                        : "bg-gray-100 text-brand-gray"
                    }`}
                  >
                    <SIcon className="h-4 w-4" />
                  </span>

                  <span
                    className={`flex-1 text-sm font-medium ${
                      isHighlighted ? "text-brand-purple" : "text-brand-gray"
                    }`}
                  >
                    {s.title}
                  </span>

                  <ChevronDown
                    className={`h-4 w-4 transition ${
                      isOpen
                        ? "rotate-180 text-brand-purple"
                        : isHighlighted
                          ? "text-brand-purple"
                          : "text-gray-400"
                    }`}
                  />
                </button>
                {isOpen && (
                  <ul className="ml-7 mt-1 space-y-0.5 border-l border-gray-100 pl-4">
                    {s.articles.map((a) => (
                      <li key={a.id}>
                        <button
                          onClick={() => openArticle({ ...a, sectionId: s.id })}
                          className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                            activeId === a.id
                              ? "border-l-2 border-brand-purple bg-brand-purple/10 font-medium text-brand-purple"
                              : "border-l-2 border-transparent text-gray-500 hover:bg-gray-50 hover:text-brand-gray"
                          }`}
                        >
                          {a.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Main */}
      <div className="min-w-0 flex-1">
        {!active && !q && (
          <div className="pt-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
              <HeroIcon className="h-8 w-8" />
            </div>
            <h1 className="mt-5 text-3xl font-bold text-brand-gray sm:text-4xl">
              How can we help with{" "}
              <span className="text-brand-orange">{title}</span>?
            </h1>
          </div>
        )}

        {searchBox}

        {/* Search results */}
        {q && (
          <div>
            <h2 className="mb-4 text-lg font-semibold text-brand-gray">
              {results.length} result{results.length !== 1 && "s"} for "{query}"
            </h2>
            <div className="space-y-3">
              {results.map((a) => (
                <button
                  key={a.id}
                  onClick={() => openArticle(a)}
                  className="w-full rounded-2xl bg-gray-50 p-5 text-left transition hover:bg-brand-purple/5"
                >
                  <p className="text-xs text-brand-purple">{a.sectionTitle}</p>
                  <p className="font-medium text-brand-gray">{a.title}</p>
                  <p className="mt-1 text-sm text-gray-500">{a.intro}</p>
                </button>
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
            const total = active.steps.length;
            const progress = total
              ? Math.round((done.length / total) * 100)
              : 0;
            const toggle = (i) =>
              setDone((d) =>
                d.includes(i) ? d.filter((x) => x !== i) : [...d, i],
              );

            return (
              <article key={active.id} className="fade-up mx-auto max-w-2xl">
                {/* Breadcrumb */}
                <p className="mb-4 text-sm text-gray-400">
                  <button
                    onClick={goOverview}
                    className="hover:text-brand-purple"
                  >
                    {title}
                  </button>
                  <span className="mx-2">/</span>
                  <span className="text-brand-purple">
                    {active.sectionTitle}
                  </span>
                </p>

                {/* Header card */}
                <div className="relative overflow-hidden rounded-3xl border border-brand-purple/10 bg-gradient-to-br from-brand-purple/5 via-white to-brand-orange/5 p-7">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-orange/10 blur-3xl" />
                  <div className="relative flex items-start gap-4">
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

                  {/* Progress */}
                  <div className="relative mt-6">
                    <div className="mb-2 flex items-center justify-between text-xs font-medium text-gray-500">
                      <span>
                        {done.length} of {total} steps done
                      </span>
                      <span className="text-brand-purple">{progress}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-orange to-brand-purple transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Steps timeline */}
                <ol className="relative mt-8 space-y-4">
                  <span
                    className="absolute bottom-6 left-[27px] top-6 w-px bg-gray-200"
                    aria-hidden="true"
                  />
                  {active.steps.map((step, i) => {
                    const isDone = done.includes(i);
                    return (
                      <li
                        key={i}
                        className="fade-up relative"
                        style={{ animationDelay: `${i * 70}ms` }}
                      >
                        <button
                          onClick={() => toggle(i)}
                          className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                            isDone
                              ? "border-brand-purple/30 bg-brand-purple/5"
                              : "border-gray-100 bg-white hover:border-brand-purple/30"
                          }`}
                        >
                          <span
                            className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 ${
                              isDone
                                ? "scale-110 bg-brand-purple text-white"
                                : "bg-brand-orange/10 text-brand-orange group-hover:bg-brand-orange group-hover:text-white"
                            }`}
                          >
                            {isDone ? <Check className="h-4 w-4" /> : i + 1}
                          </span>
                          <p
                            className={`pt-1 transition-colors ${
                              isDone
                                ? "text-gray-400 line-through decoration-gray-300"
                                : "text-brand-gray"
                            }`}
                          >
                            {step}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {progress === 100 && (
                  <div className="fade-up mt-4 flex items-center gap-3 rounded-2xl bg-green-50 p-4 text-sm font-medium text-green-700">
                    <Check className="h-5 w-5" /> All done. Nice work!
                  </div>
                )}

                {/* Tip */}
                {active.tip && (
                  <div className="mt-6 flex gap-3 rounded-2xl border border-brand-orange/30 bg-gradient-to-r from-brand-orange/10 to-transparent p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white">
                      <Lightbulb className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
                        Pro tip
                      </p>
                      <p className="mt-1 text-sm text-brand-gray">
                        {active.tip}
                      </p>
                    </div>
                  </div>
                )}

                {/* Feedback */}
                <div className="mt-10 rounded-2xl bg-gray-50 p-5">
                  {vote ? (
                    <p className="flex items-center gap-2 text-sm font-medium text-brand-purple">
                      <Check className="h-4 w-4" /> Thanks for your feedback!
                    </p>
                  ) : (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm font-medium text-brand-gray">
                        Was this article helpful?
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setVote("yes")}
                          className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm transition hover:-translate-y-0.5 hover:border-green-500 hover:text-green-600"
                        >
                          <ThumbsUp className="h-4 w-4" /> Yes
                        </button>
                        <button
                          onClick={() => setVote("no")}
                          className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm transition hover:-translate-y-0.5 hover:border-red-400 hover:text-red-500"
                        >
                          <ThumbsDown className="h-4 w-4" /> No
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Prev / Next */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {articles[activeIndex - 1] ? (
                    <button
                      onClick={() => openArticle(articles[activeIndex - 1])}
                      className="group flex items-center gap-3 rounded-2xl border border-gray-100 p-4 text-left transition hover:-translate-y-0.5 hover:border-brand-purple/40 hover:shadow-md"
                    >
                      <ChevronLeft className="h-5 w-5 text-brand-orange transition group-hover:-translate-x-1" />
                      <span>
                        <span className="block text-xs text-gray-400">
                          Previous
                        </span>
                        <span className="text-sm font-medium text-brand-gray">
                          {articles[activeIndex - 1].title}
                        </span>
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {articles[activeIndex + 1] && (
                    <button
                      onClick={() => openArticle(articles[activeIndex + 1])}
                      className="group flex items-center justify-end gap-3 rounded-2xl border border-gray-100 p-4 text-right transition hover:-translate-y-0.5 hover:border-brand-purple/40 hover:shadow-md"
                    >
                      <span>
                        <span className="block text-xs text-gray-400">
                          Next
                        </span>
                        <span className="text-sm font-medium text-brand-gray">
                          {articles[activeIndex + 1].title}
                        </span>
                      </span>
                      <ArrowRight className="h-5 w-5 text-brand-orange transition group-hover:translate-x-1" />
                    </button>
                  )}
                </div>
              </article>
            );
          })()}

        {/* Overview: topic cards */}
        {!q && !active && (
          <div className="mt-10">
            <h2 className="mb-5 text-xl font-semibold text-brand-gray">
              Popular topics
            </h2>

            {/* Featured banner */}
            {articles[0] && (
              <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-brand-purple/10 bg-brand-purple/5 p-5 sm:flex-row sm:items-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-purple text-white">
                  <Sparkles className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-brand-purple">
                    New to {title}?
                  </p>
                  <p className="text-sm text-gray-600">{articles[0].title}</p>
                </div>
                <button
                  onClick={() => openArticle(articles[0])}
                  className="rounded-lg bg-brand-purple px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Get Help
                </button>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {sections.map((s) => {
                const SIcon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() =>
                      openArticle({ ...s.articles[0], sectionId: s.id })
                    }
                    className="group flex flex-col rounded-2xl bg-gray-50 p-6 text-left transition hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:ring-1 hover:ring-brand-purple/30"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-orange shadow-sm transition group-hover:bg-brand-purple/10 group-hover:text-brand-purple">
                      <SIcon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-brand-gray">{s.title}</h3>
                    <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-gray-500">
                      {s.desc}
                    </p>
                    <p className="mt-auto pt-4 text-xs font-medium text-brand-purple">
                      {s.articles.length} articles
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Assistant panel (right) */}
      {chatOpen && (
        <aside className="fixed bottom-3 left-3 right-3 top-20 z-50 flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl xl:sticky xl:bottom-auto xl:left-auto xl:right-auto xl:top-24 xl:z-auto xl:h-[calc(100vh-7rem)] xl:w-96 xl:shrink-0 xl:self-start xl:shadow-sm">
          {/* Header */}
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

          {/* Body */}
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
                          ? "These articles should help:"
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

          {/* Input */}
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

      {/* Open button when closed */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          aria-label="Open assistant"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-brand-purple px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-purple/30 transition hover:-translate-y-0.5"
        >
          <Sparkles className="h-4 w-4" /> Ask assistant
        </button>
      )}
    </div>
  );
}
