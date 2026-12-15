import { useState } from "react";
import logo from "../assets/Asset 12.png";

export default function Hero() {
  const [query, setQuery] = useState("");
  const canSearch = query.trim().length > 0;

  function handleSubmit(event) {
    event.preventDefault(); 
    if (!canSearch) return;
    // Later: call the backend  GET /api/help/search?q=...
    console.log("search for:", query.trim());
  }

  return (
    <section className="flex min-h-[calc(100svh-72px)] flex-col items-center justify-center px-4 pt-6 pb-[72px] text-center sm:px-6">
      <img
  className="mb-5 h-14 w-14 object-contain sm:mb-6 sm:h-20 sm:w-20"
  src={logo}
  alt="Arazen"
/>
      <h1 className="mb-8 text-[clamp(26px,3.8vw,44px)] font-normal sm:mb-9">
        Welcome to the{" "}
        <span className="animate-gradient-text bg-[linear-gradient(90deg,#1da27a_0%,#e3a02f_16.67%,#c2417d_33.33%,#7b35ed_50%,#1da27a_66.67%,#e3a02f_83.33%,#c2417d_100%)] bg-size-[300%_100%] bg-clip-text text-transparent motion-reduce:animate-none">
          Arazen Help Centre
        </span>
      </h1>

      <form
        className="mx-auto flex w-full max-w-[920px] items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-muted shadow-[0_10px_32px_rgba(123,86,235,0.18)] transition-shadow focus-within:shadow-[0_10px_36px_rgba(123,86,235,0.28)] sm:py-2.5 sm:pr-2.5 sm:pl-6"
        onSubmit={handleSubmit}
        role="search"
      >
        <svg className="shrink-0 text-[#65676b]" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          className="min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-[#65676b] outline-none sm:text-[17px]"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask Arazen support assistant a question"
          aria-label="Search the help centre"
        />
        <button
          className="cursor-pointer rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-[#cfd2d6] disabled:text-[#868a90] sm:px-7 sm:py-3 sm:text-base"
          type="submit"
          disabled={!canSearch}
        >
          Search
        </button>
      </form>
    </section>
  );
}
