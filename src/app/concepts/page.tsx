import type { Metadata } from "next";
import { conceptsByCompany, conceptsIntro } from "@/content/concepts";
import { ConceptTile } from "@/components/ConceptTile";

export const metadata: Metadata = {
  title: "Product Concepts",
  description: conceptsIntro,
  openGraph: { title: "Product Concepts | Dean Davis", description: conceptsIntro, url: "/concepts" },
};

export default function ConceptsPage() {
  const groups = conceptsByCompany();
  return (
    <div className="mx-auto max-w-site px-6 pt-16 sm:pt-24">
      <div className="text-center">
        <h1 className="display text-[clamp(2.5rem,6vw,4.5rem)]">Product concepts.</h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-[1.2rem] leading-relaxed text-steel">{conceptsIntro}</p>
      </div>

      {/* Jump to a company once there are enough of them to need it. */}
      {groups.length >= 3 && (
        <nav aria-label="Companies" className="mt-10 flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="rounded-full px-4 py-1.5 text-[0.9rem] text-ink shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:bg-mist"
            >
              {g.company}
            </a>
          ))}
        </nav>
      )}

      <div className="mt-16 space-y-24">
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24">
            <div className="text-center">
              <h2 id={`${g.id}-title`} className="display text-[clamp(1.75rem,3vw,2.25rem)]">
                {g.company}
              </h2>
              <p className="mt-2 text-[0.95rem] text-steel">
                {g.concepts.length} {g.concepts.length === 1 ? "concept" : "concepts"} · {g.when}
              </p>
            </div>
            <div className={`mt-10 grid gap-5 ${g.concepts.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"}`}>
              {g.concepts.map((c) => (
                <ConceptTile key={c.slug} concept={c} headingLevel={3} showCompany={false} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
