import Link from "next/link";
import { home } from "@/content/site";
import { featuredProjects, getProject } from "@/content/projects";
import { ProjectTile } from "@/components/ProjectTile";
import { concepts, conceptsByCompany, conceptsIntro } from "@/content/concepts";
import { GameFeature } from "@/components/GameFeature";
import { ConceptTile } from "@/components/ConceptTile";

export default function Home() {
  // Two newest concepts, matching the Selected work grid. One tile centers until a second exists.
  const latestConcepts = concepts.slice(0, 2);
  // Fixed-size teaser that scales: the count on the button and, from 3+ companies, a one-line
  // list of the other companies (each linking to its section on /concepts) carry the growth.
  const companyGroups = conceptsByCompany();
  const shownCompanies = new Set(latestConcepts.map((c) => c.company));
  const otherCompanies = companyGroups.length >= 3 ? companyGroups.filter((g) => !shownCompanies.has(g.company)) : [];
  const game = getProject("the-drop");
  return (
    <>
      <section className="mx-auto grid max-w-site items-center gap-12 px-6 pt-12 sm:pt-24 md:grid-cols-12 md:gap-8">
        <div className="settle md:col-span-7">
          {/* Phones: a small portrait instead of the full photo, so the work is closer to the top. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/dean.webp"
            alt="Dean Davis, smiling, in a dark jacket against a dark background."
            className="mb-7 h-20 w-20 rounded-full bg-mist object-cover object-[50%_15%] md:hidden"
          />
          <h1 className="display text-[clamp(2.4rem,4.6vw,3.75rem)]">{home.headline}</h1>
          <p className="mt-6 max-w-[50ch] text-[1.08rem] leading-relaxed text-steel sm:text-[1.2rem]">{home.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">See my projects</Link>
            <Link href="/concepts" className="btn btn-secondary">See my concepts</Link>
            <Link href="/contact" className="btn btn-secondary">Get in touch</Link>
          </div>
          {game && (
            <p className="mt-7 text-[0.98rem] text-steel">
              New:{" "}
              <Link href={`/${game.slug}`} className="prose-link text-ink">{home.game.heroLink}</Link>
            </p>
          )}
        </div>
        <div className="hidden md:col-span-5 md:col-start-8 md:block">
          <div className="overflow-hidden rounded-[28px] bg-mist">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dean.webp"
              alt="Dean Davis, smiling, in a dark jacket against a dark background."
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="work" className="mx-auto mt-20 max-w-site px-6 sm:mt-32">
        <div className="text-center">
          <h2 id="work" className="display text-[clamp(2.25rem,4.5vw,3.5rem)]">Selected work.</h2>
          <p className="mx-auto mt-3 max-w-[48ch] text-[1.15rem] text-steel">
            Platforms I took from research to production, my first launched consumer product, and concepts I've prototyped on my own.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {featuredProjects.map((p) => (
            <ProjectTile key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/projects" className="btn btn-secondary">See all projects</Link>
        </div>
      </section>

      {latestConcepts.length > 0 && (
        <section aria-labelledby="concepts" className="mx-auto mt-32 max-w-site px-6">
          <div className="text-center">
            <h2 id="concepts" className="display text-[clamp(2.25rem,4.5vw,3.5rem)]">Product concepts.</h2>
            <p className="mx-auto mt-3 max-w-[48ch] text-[1.15rem] text-steel">{conceptsIntro}</p>
          </div>
          <div className={`mt-14 grid gap-5 ${latestConcepts.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"}`}>
            {latestConcepts.map((c) => (
              <ConceptTile key={c.slug} concept={c} />
            ))}
          </div>
          {otherCompanies.length > 0 && (
            <p className="mt-8 text-center text-[0.95rem] text-steel">
              Also pitched:{" "}
              {otherCompanies.map((g, i) => (
                <span key={g.id}>
                  <Link href={`/concepts#${g.id}`} className="prose-link text-ink">
                    {g.company}
                  </Link>
                  {i < otherCompanies.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          )}
          <div className="mt-10 text-center">
            <Link href="/concepts" className="btn btn-secondary">
              {concepts.length > 2 ? `See all ${concepts.length} concepts` : "See all concepts"}
            </Link>
          </div>
        </section>
      )}

      {game && <GameFeature project={game} label={home.game.label} title={home.game.title} text={home.game.text} />}

      <section aria-labelledby="approach" className="mx-auto mt-32 max-w-4xl px-6 text-center">
        <h2 id="approach" className="text-[1.05rem] text-steel">How I work</h2>
        <p className="display mt-4 text-[clamp(1.6rem,3vw,2.25rem)]">{home.belief}</p>
        <Link href="/about" className="btn btn-secondary mt-10">Read my story</Link>
      </section>
    </>
  );
}
