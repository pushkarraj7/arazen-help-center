import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import { features } from "../data/features";
import Highlights from "../components/Highlights";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto px-6 py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
            Explore
          </span>
          <h2 className="mt-4 text-3xl font-bold text-brand-gray sm:text-4xl">
            Browse by feature
          </h2>
          <p className="mt-3 text-gray-500">
            Guides and answers for every part of the platform.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((feature) => (
            <FeatureCard key={feature.slug} feature={feature} />
          ))}
        </div>
      </section>
      <Highlights />
    </>
  );
}
