import Link from "next/link";
import type { Concept } from "@/content/types";
import { concepts, formatPostedOn } from "@/content/concepts";
import { OnePagerViewer } from "./OnePagerViewer";
import { ConceptPrototype } from "./ConceptPrototype";

function LinkedInButtons({ concept, className = "" }: { concept: Concept; className?: string }) {
  if (!concept.linkedinPosts.length) return null;
  return (
    <div className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {concept.linkedinPosts.map((p, i) => (
        <a
          key={p.url}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`}
          aria-label={concept.linkedinPosts.length > 1 ? `Read the LinkedIn post: ${p.label}` : undefined}
        >
          {concept.linkedinPosts.length > 1 ? p.label : "Read the LinkedIn post"}
        </a>
      ))}
    </div>
  );
}

export function ConceptPage({ concept: c }: { concept: Concept }) {
  const idx = concepts.findIndex((x) => x.slug === c.slug);
  const next = concepts.length > 1 ? concepts[(idx + 1) % concepts.length] : null;

  const sections: { id: string; title: string; body: React.ReactNode }[] = [];

  if (c.problem)
    sections.push({
      id: "problem",
      title: "The problem",
      body: <p className="max-w-[66ch] text-[1.0625rem] leading-[1.65]">{c.problem}</p>,
    });

  if (c.alreadyHas?.length)
    sections.push({
      id: "already-has",
      title: `What ${c.company} already has`,
      body: (
        <dl className="max-w-[66ch] divide-y divide-line border-y border-line">
          {c.alreadyHas.map((it) => (
            <div key={it.label} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-semibold tracking-[-0.015em]">{it.label}</dt>
              <dd className="leading-[1.6]">{it.text}</dd>
            </div>
          ))}
        </dl>
      ),
    });

  if (c.roadmap?.length)
    sections.push({
      id: "roadmap",
      title: "The roadmap",
      body: (
        <ol className="grid gap-4 lg:grid-cols-3">
          {c.roadmap.map((r) => (
            <li key={r.phase} className="rounded-3xl bg-mist p-7">
              <p className="text-[0.85rem] text-steel">{r.phase}</p>
              <h3 className="display-md mt-1 text-[1.35rem]">{r.name}</h3>
              <dl className="mt-5 space-y-4 text-[0.98rem] leading-[1.55]">
                {[
                  ["Build", r.build],
                  ["Problem", r.problem],
                  ["User value", r.userValue],
                  ["How I'd know", r.howIdKnow],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.04em] text-steel">{label}</dt>
                    <dd className="mt-1">{text}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      ),
    });

  if (c.wouldntBuild?.length)
    sections.push({
      id: "wouldnt-build",
      title: "What I wouldn't build",
      body: (
        <ul className="max-w-[66ch] space-y-3.5 leading-[1.6]">
          {c.wouldntBuild.map((t) => (
            <li key={t} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-steel/60">
              {t}
            </li>
          ))}
        </ul>
      ),
    });

  if (c.whyTheyShouldCare)
    sections.push({
      id: "why",
      title: `Why ${c.company} should care`,
      body: <p className="max-w-[66ch] text-[1.0625rem] leading-[1.65]">{c.whyTheyShouldCare}</p>,
    });

  if (c.sources?.length)
    sections.push({
      id: "sources",
      title: "Sources",
      body: (
        <ul className="max-w-[66ch] space-y-2.5">
          {c.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="prose-link">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      ),
    });

  return (
    <article>
      <header className="mx-auto max-w-4xl px-6 pt-16 text-center sm:pt-24">
        <Link href="/concepts" className="text-[0.9rem] text-steel hover:text-ink">
          Product concepts
        </Link>
        <h1 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">{c.title}</h1>
        <p className="mx-auto mt-4 max-w-[36ch] text-[clamp(1.15rem,2vw,1.4rem)] leading-snug text-steel">{c.tagline}</p>
        <p className="mx-auto mt-5 max-w-[60ch] text-[0.85rem] text-steel">
          {c.disclaimer} Posted {formatPostedOn(c.postedOn)}.
        </p>
        {c.prototype && c.sampleData?.items.length ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#prototype" className="btn btn-primary">Try the prototype</a>
            {c.linkedinPosts[0] && (
              <a href={c.linkedinPosts[0].url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Read the LinkedIn post
              </a>
            )}
          </div>
        ) : (
          <LinkedInButtons concept={c} className="mt-8" />
        )}
      </header>

      <div className="mx-auto mt-14 max-w-6xl px-6">
        <OnePagerViewer onePagers={c.onePagers} title={c.title} />

        {c.prototype && c.sampleData?.items.length ? (
          <section id="prototype" aria-labelledby="prototype-title" className="mt-12 scroll-mt-16 rounded-[28px] bg-mist px-6 py-10 sm:py-12">
            <div className="text-center">
              <h2 id="prototype-title" className="display text-[clamp(1.75rem,3vw,2.25rem)]">Try the prototype.</h2>
            </div>
            <div className="mt-8">
              <ConceptPrototype concept={c} />
            </div>
          </section>
        ) : c.sampleData?.items.length ? (
          <section aria-labelledby="sample-data" className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5">
              <h2 id="sample-data" className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-steel">Sample data</h2>
              <p className="text-[0.85rem] text-steel">{c.sampleData.note}</p>
            </div>
            <dl className="mt-4 grid grid-cols-1 gap-y-8 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
              {c.sampleData.items.map((s, i) => (
                <div key={s.label} className={`px-5 ${i % 2 === 1 ? "sm:border-l sm:border-line" : ""} ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
                  <dt className="text-[0.8rem] text-steel">{s.label}</dt>
                  <dd className="mt-1.5 text-[1.02rem] font-medium leading-snug tracking-[-0.015em]">{s.value}</dd>
                  {s.detail && <dd className="mt-2 text-[0.9rem] leading-[1.5] text-steel">{s.detail}</dd>}
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-10 px-6 lg:grid-cols-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-24 space-y-2.5 text-[0.9rem] text-steel">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-20 lg:col-span-9">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="display mb-7 text-[clamp(1.75rem,3vw,2.25rem)]">{s.title}</h2>
              {s.body}
            </section>
          ))}
          <LinkedInButtons concept={c} className="!justify-start" />
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-6xl px-6">
        {next ? (
          <Link href={`/concepts/${next.slug}`} className="group block rounded-[28px] bg-mist px-8 py-14 text-center transition-colors hover:bg-[#ececef]">
            <span className="text-[0.9rem] text-steel">Next concept</span>
            <span className="display mt-2 block text-[clamp(1.75rem,3.5vw,2.5rem)]">{next.title}</span>
            <span className="mt-3 block text-steel">{next.tagline}</span>
          </Link>
        ) : (
          <Link href="/concepts" className="group block rounded-[28px] bg-mist px-8 py-14 text-center transition-colors hover:bg-[#ececef]">
            <span className="text-[0.9rem] text-steel">One a week</span>
            <span className="display mt-2 block text-[clamp(1.75rem,3.5vw,2.5rem)]">All product concepts</span>
          </Link>
        )}
      </div>
    </article>
  );
}
