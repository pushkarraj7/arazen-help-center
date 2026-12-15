import { TILE_ROWS } from "../data/helpCards";
import TileIcon from "./icons";

// All tiles in one grid:
//  - phone: 2 columns (10 tiles = 5 even rows, no orphan card)
//  - sm and up: 5 columns (2 rows of 5)
// Optional per-tile fields in helpCards.js: active, hint, badge
export default function ProductTiles() {
  const tiles = TILE_ROWS.flat();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4 lg:gap-5">
      {tiles.map((tile, i) => {
        const isActive = Boolean(tile.active);

        return (
          <a
            key={tile.label}
            href={tile.href}
            aria-current={isActive ? "page" : undefined}
            style={{ animationDelay: `${i * 50}ms`, "--tile": tile.color }}
            className={[
              "fade-up group relative flex min-h-[112px] min-w-0 flex-col justify-between rounded-2xl border p-3.5 text-left",
              "transition-all duration-200 ease-out",
              "hover:-translate-y-1 active:translate-y-0 active:scale-[0.97]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
              "motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
              "sm:min-h-[118px] sm:p-4 lg:min-h-[132px] lg:rounded-[22px] lg:p-5",
              isActive
                ? "border-brand/40 bg-white shadow-[0_10px_28px_-8px_rgba(123,53,237,0.28),0_0_0_4px_rgba(123,53,237,0.07)]"
                : "tile-card",
            ].join(" ")}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-1/2 h-9 w-1 -translate-y-1/2 rounded-r-full bg-brand"
              />
            )}

            <div className="flex w-full items-start justify-between gap-2">
              {tile.logo ? (
                <img
                  className="h-10 w-10 shrink-0 object-contain transition-transform duration-200 group-hover:scale-110 lg:h-11 lg:w-11"
                  src={tile.logo}
                  alt=""
                />
              ) : (
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white ring-1 ring-inset ring-white/30 transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-110 lg:h-11 lg:w-11 [&>svg]:h-[19px] [&>svg]:w-[19px] lg:[&>svg]:h-[22px] lg:[&>svg]:w-[22px]"
                  style={{
                    background: `linear-gradient(145deg, color-mix(in srgb, ${tile.color} 70%, white), ${tile.color})`,
                    boxShadow: `0 10px 20px -4px ${tile.color}99, inset 0 1px 0 rgba(255,255,255,0.35)`,
                  }}
                >
                  <TileIcon name={tile.icon} size={22} />
                </span>
              )}

              {tile.badge ? (
                <span
                  aria-label="New messages"
                  className="grid h-6 w-6 place-items-center rounded-full bg-[#e8453c] text-white shadow-sm ring-2 ring-white"
                >
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 003.4 0" />
                  </svg>
                </span>
              ) : (
                <svg
                  aria-hidden="true"
                  className="hidden h-4 w-4 -translate-x-1 translate-y-1 text-brand opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 sm:block"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              )}
            </div>

            <div className="mt-3 min-w-0">
              <span
                className={`block truncate text-sm font-semibold tracking-[-0.01em] transition-colors duration-150 group-hover:text-brand sm:text-[15px] lg:text-[17px] ${
                  isActive ? "text-brand" : "text-ink"
                }`}
              >
                {tile.label}
              </span>
              {tile.hint && (
                <span className="mt-0.5 block truncate text-xs text-muted lg:text-[13px]">
                  {tile.hint}
                </span>
              )}
            </div>
          </a>
        );
      })}
    </div>
  );
}