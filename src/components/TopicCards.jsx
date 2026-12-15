import { TOPIC_CARDS } from "../data/helpCards";

const WIDTH_CLASSES = {
  "100": "sm:col-span-2 md:col-span-10",
  "30": "md:col-span-3",
  "70": "md:col-span-7"
};

// Responsive bento grid of help category cards placed below the product launcher tiles.
// The cards (title, description, link, width, image) are defined in src/data/helpCards.js (TOPIC_CARDS).
export default function TopicCards() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 md:grid-cols-10">
      {TOPIC_CARDS.map((card) => (
        <a
          className={`group relative isolate flex min-h-[196px] flex-col justify-end overflow-hidden rounded-2xl p-6 text-left shadow-[0_2px_10px_rgba(16,24,40,0.06)] ring-1 ring-inset ring-black/[0.08] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(123,53,237,0.22),0_8px_16px_-6px_rgba(16,24,40,0.12)] hover:ring-brand/35 active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 sm:min-h-[220px] sm:rounded-3xl sm:p-7 lg:min-h-[244px] lg:p-8 ${
            card.image ? "bg-slate-900 text-white" : "bg-[#f8f9fc] text-ink hover:bg-white"
          } ${WIDTH_CLASSES[card.width] || "md:col-span-5"}`}
          href={card.href}
          key={card.title}
        >
          {card.image && (
            <>
              <img
                className="absolute inset-0 -z-30 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                src={card.image}
                alt=""
                loading="lazy"
              />
              {/* Bottom-weighted scrim keeps top artwork crisp while guaranteeing text contrast */}
              <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#11131c]/90 via-[#11131c]/55 to-transparent" />
              {/* Subtle Arazen brand-purple ambient glow on hover */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-brand/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </>
          )}

          <div className="max-w-[52ch]">
            <h3
              className={`text-lg font-semibold tracking-[-0.015em] sm:text-xl ${
                card.image ? "text-white" : "text-ink"
              }`}
            >
              {card.title}
            </h3>
            <p
              className={`mt-1.5 text-sm leading-relaxed sm:text-[15px] ${
                card.image ? "text-white/85" : "text-muted"
              }`}
            >
              {card.description}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
