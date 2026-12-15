import Hero from "../components/Hero2";
import FeatureCard from "../components/FeatureCard";
import { features } from "../data/features";
// import Highlights from "../components/Highlights";

// const FEATURED = [0, 5, 8]; // wide cards
export default function Home() {
  return (
    <>
      <Hero />
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fff7ef] to-[#f8f5ff] py-12 sm:py-24">
        {/* dot grid, faded at the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(107,114,128,0.22) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 100%)",
          }}
        />
        {/* ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-orange/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-purple/15 blur-3xl"
        />

<div className="relative mx-auto px-4 sm:px-6">
  <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-orange/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-orange shadow-sm backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
              Arazen-wide support
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-brand-gray sm:text-4xl lg:text-5xl">
              Support for{" "}
              <span className="bg-gradient-to-r from-brand-orange to-brand-purple bg-clip-text text-transparent">
                Arazen
              </span>
            </h2>
            <p className="mt-4 text-base text-gray-500 sm:text-lg">
              Quick steps, clear answers.
            </p>
          </div>

          {/* <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={feature.slug}
                className={`h-full ${FEATURED.includes(i) ? "lg:col-span-2" : ""}`}
              >
                <FeatureCard
                  feature={feature}
                  index={i}
                  featured={FEATURED.includes(i)}
                />
              </div>
            ))}
          </div> */}

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={feature.slug}
                className={`h-full ${
                  i === features.length - 1 && features.length % 3 === 1
                    ? "lg:col-start-2"
                    : ""
                }`}
              >
                <FeatureCard feature={feature} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <Highlights /> */}
    </>
  );
}
