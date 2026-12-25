import Link from "next/link";
import type { Concept } from "@/content/types";

// Same product-tile language as ProjectTile: gray panel, centered copy,
// black pill button, the one-pager rising from the bottom edge.
export function ConceptTile({
  concept,
  size = "md",
  headingLevel = 3,
  showCompany = true,
}: {
  concept: Concept;
  size?: "md" | "lg";
  headingLevel?: 2 | 3;
  // Off inside a company section, where the heading already names the company.
  showCompany?: boolean;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const lg = size === "lg";
  const cover = concept.onePagers[0];
  const href = `/concepts/${concept.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-[28px] bg-mist text-center">
      <div className={`px-8 ${lg ? "pt-16 sm:pt-20" : "pt-12 sm:pt-14"}`}>
        {showCompany && <p className="text-[0.85rem] text-steel">{concept.company}</p>}
        <H className={`display mt-2 ${lg ? "text-[clamp(2rem,4.5vw,3.25rem)]" : "text-[clamp(1.85rem,3.1vw,2.6rem)]"}`}>
          {concept.title}
        </H>
        <p className={`mx-auto mt-3 max-w-[40ch] text-steel ${lg ? "text-[1.2rem]" : "text-[1.05rem] sm:text-[1.15rem]"}`}>{concept.tagline}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={href} className="btn btn-secondary" aria-label={`View the ${concept.title} concept`}>
            View concept
          </Link>
        </div>
      </div>
      {cover && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className={`mt-auto block ${lg ? "px-8 pt-14 sm:px-16" : "px-5 pt-10 sm:px-7 sm:pt-12"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover.image}
            alt=""
            loading="lazy"
            className="aspect-[16/10] w-full rounded-t-xl object-cover object-top shadow-[0_-1px_0_rgba(0,0,0,0.04),0_20px_50px_-20px_rgba(0,0,0,0.25)] transition-transform duration-700 group-hover:-translate-y-1 motion-reduce:transition-none"
          />
        </Link>
      )}
    </article>
  );
}
