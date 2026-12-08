import type { Metadata } from "next";
import { concepts, conceptsIntro } from "@/content/concepts";
import { ConceptTile } from "@/components/ConceptTile";

export const metadata: Metadata = {
  title: "Product Concepts",
  description: conceptsIntro,
  openGraph: { title: "Product Concepts | Dean Davis", description: conceptsIntro, url: "/concepts" },
};

export default function ConceptsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 sm:pt-24">
      <div className="text-center">
        <h1 className="display text-[clamp(2.5rem,6vw,4.5rem)]">Product concepts.</h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-[1.2rem] leading-relaxed text-steel">{conceptsIntro}</p>
      </div>
      <div className={`mt-16 grid gap-5 ${concepts.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"}`}>
        {concepts.map((c) => (
          <ConceptTile key={c.slug} concept={c} headingLevel={2} />
        ))}
      </div>
    </div>
  );
}
