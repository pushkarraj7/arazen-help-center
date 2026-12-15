import ProductTiles from "./ProductTiles";
// import TopicCards from "./TopicCards";

// The cards (names, icons, rows, topics) are written in src/data/helpCards.js
export default function SupportSection() {
  return (
    <section className="px-4 pt-[48px] pb-[80px] sm:px-8 min-[900px]:px-12">
      <div className="mx-auto w-full">
        <div className="text-center">
          <h2 className="mb-3 text-[clamp(28px,4vw,46px)] font-medium">Arazen-wide support</h2>
          <p className="mb-10 text-xl text-muted">Get help with your Arazen account and features</p>
        </div>

        <ProductTiles />
        {/* <TopicCards /> */}
      </div>
    </section>
  );
}