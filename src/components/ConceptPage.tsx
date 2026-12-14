import Link from "next/link";
import type { Concept } from "@/content/types";
import { formatPostedOn, moreFromCompany } from "@/content/concepts";
import { ConceptTile } from "./ConceptTile";
import { OnePagerViewer } from "./OnePagerViewer";
import { ConceptPrototype } from "./ConceptPrototype";
import { ScreenLinks } from "./ScreenLinks";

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

// Audience pill. The concept's filledAudience is the filled (black) pill, the rest are
// outlined, so pills on roadmap cards match the "Who it's for" row. On an inverted (black)
// card the colors flip.
function Pill({ name, filled, onDark = false }: { name: string; filled: boolean; onDark?: boolean }) {
  const look = onDark
    ? filled
      ? "bg-white text-ink"
      : "text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.9)]"
    : filled
      ? "bg-ink text-white"
      : "text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)]";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-[0.2rem] text-[0.82rem] font-medium tracking-[-0.01em] ${look}`}>
      {name}
    </span>
  );
}

function ForPills({ names, filled, onDark = false }: { names: string[]; filled?: string; onDark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className={`mr-1 text-[0.75rem] font-semibold uppercase tracking-[0.06em] ${onDark ? "text-white/60" : "text-steel"}`}>For</span>
      {names.map((n) => (
        <Pill key={n} name={n} filled={n === filled} onDark={onDark} />
      ))}
    </div>
  );
}

export function ConceptPage({ concept: c }: { concept: Concept }) {
  const more = moreFromCompany(c);

  const sections: { id: string; title: string; body: React.ReactNode }[] = [];
  const hasPrototype = c.prototype === "learn-story" || c.prototype === "uber-events-story" || Boolean(c.prototype && c.sampleData?.items.length);
  // Problem / User value / Business impact render as one three-column block near the top.
  const triple = [
    { label: "Problem", text: c.problem },
    { label: "User value", text: c.userValue },
    { label: "Business impact", text: c.businessImpact },
  ].filter((t): t is { label: string; text: string } => Boolean(t.text));
  const showTriple = Boolean(c.userValue || c.businessImpact);
  const roadmapCols = c.roadmap?.length === 4 ? "md:grid-cols-2" : "lg:grid-cols-3";

  if (c.problem && !showTriple)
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

  // Concepts whose roadmap cards carry audience pills or example screens (Uber Events) show
  // the roadmap and After launch full width under the prototype, outside the side-nav column,
  // so three cards have room. Recap and Netflix & Learn keep the column layout.
  const wide = Boolean(c.roadmap?.some((r) => r.for?.length || r.screens?.length));
  const wideSections: { id: string; title: string; body: React.ReactNode }[] = [];
  const place = (sec: { id: string; title: string; body: React.ReactNode }) => (wide ? wideSections : sections).push(sec);

  if (c.roadmap?.length)
    place({
      id: "roadmap",
      title: "The roadmap",
      body: (
        <>
        {c.roadmapIntro && <p className="-mt-3 mb-7 max-w-[66ch] text-[1.0625rem] leading-[1.6] text-steel">{c.roadmapIntro}</p>}
        <ol className={`grid gap-4 ${roadmapCols}`}>
          {c.roadmap.map((r, i) => (
            <li key={`${r.phase}-${i}`} className={`rounded-3xl ${r.highlight ? "bg-ink text-white" : "bg-mist"} p-7`}>
              <p className={`text-[0.85rem] ${r.highlight ? "text-white/60" : "text-steel"}`}>{r.phase}</p>
              <h3 className="display-md mt-1 text-[1.35rem]">{r.name}</h3>
              {r.for?.length ? (
                <div className="mt-4">
                  <ForPills names={r.for} filled={c.filledAudience} onDark={r.highlight} />
                </div>
              ) : null}
              <dl className="mt-5 space-y-4 text-[0.98rem] leading-[1.55]">
                {[
                  ["Build", r.build],
                  ["Problem", r.problem],
                  ["User value", r.userValue],
                  ["How I'd know", r.howIdKnow],
                ].map(([label, text]) => (
                  <div key={label}>
                    <dt className={`text-[0.8rem] font-semibold uppercase tracking-[0.04em] ${r.highlight ? "text-white/60" : "text-steel"}`}>{label}</dt>
                    <dd className="mt-1">{text}</dd>
                  </div>
                ))}
              </dl>
              {r.screens?.length ? (
                <div className="mt-6">
                  <p className={`text-[0.8rem] font-semibold uppercase tracking-[0.04em] ${r.highlight ? "text-white/60" : "text-steel"}`}>
                    Example screens
                  </p>
                  <ScreenLinks screens={r.screens} tab={i} dark={r.highlight} label={r.name} />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
        </>
      ),
    });

  if (c.afterLaunch?.length)
    place({
      id: "after-launch",
      title: "After launch",
      body: (
        <ul className="grid gap-4 md:grid-cols-3">
          {c.afterLaunch.map((a) => (
            <li key={a.name} className="rounded-3xl p-6 shadow-[inset_0_0_0_1px_var(--color-line)]">
              <h3 className="display-md text-[1.1rem]">{a.name}</h3>
              <div className="mt-3">
                <ForPills names={a.for} filled={c.filledAudience} />
              </div>
              <p className="mt-4 text-[0.95rem] leading-[1.55]">{a.text}</p>
              <p className="mt-2 text-[0.9rem] leading-[1.5] text-steel">{a.why}</p>
            </li>
          ))}
        </ul>
      ),
    });

  if (c.whyItWorks)
    sections.push({
      id: "why-it-works",
      title: "Why it works",
      body: <p className="max-w-[66ch] text-[1.0625rem] leading-[1.65]">{c.whyItWorks}</p>,
    });

  if (c.toSolve?.length)
    sections.push({
      id: "to-solve",
      title: "What I'd have to solve",
      body: (
        <ul className="max-w-[66ch] space-y-3.5 leading-[1.6]">
          {c.toSolve.map((t) => (
            <li key={t} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-steel/60">
              {t}
            </li>
          ))}
        </ul>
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
          {c.sources.map((s, i) => (
            <li key={`${s.url}-${i}`}>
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
          {c.disclaimer}
          {c.postedOn ? ` Posted ${formatPostedOn(c.postedOn)}.` : ""}
        </p>
        {hasPrototype ? (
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

        {c.howItWorks && (
          <section aria-labelledby="how-it-works" className="mx-auto mt-20 max-w-3xl text-center">
            <h2 id="how-it-works" className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-steel">How it works</h2>
            <p className="display-md mt-4 text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.35]">{c.howItWorks}</p>
          </section>
        )}

        {c.audiences?.length ? (
          <section aria-labelledby="who-its-for" className="mt-16">
            <h2 id="who-its-for" className="text-center text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-steel">Who it&apos;s for</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {c.audiences.map((a) => (
                <li key={a.name} className="rounded-3xl bg-mist p-7">
                  <Pill name={a.name} filled={a.name === c.filledAudience} />
                  <p className="mt-3 text-[1.02rem] leading-[1.6]">{a.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {showTriple && (
          <section aria-label="Problem, user value and business impact" className="mt-16">
            <dl className="grid gap-4 md:grid-cols-3">
              {triple.map((t) => (
                <div key={t.label} className="rounded-3xl bg-mist p-7">
                  <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-steel">{t.label}</dt>
                  <dd className="mt-3 text-[1.02rem] leading-[1.6]">{t.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {hasPrototype ? (
          <section id="prototype" aria-labelledby="prototype-title" className="mt-12 scroll-mt-16 rounded-[28px] bg-mist px-6 py-10 sm:py-12">
            <div className="text-center">
              <h2 id="prototype-title" className="display text-[clamp(1.75rem,3vw,2.25rem)]">Try the prototype.</h2>
              {c.exampleNote && <p className="mx-auto mt-3 max-w-[52ch] text-[0.95rem] text-steel">{c.exampleNote}</p>}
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

        {wideSections.map((s) => (
          <section key={s.id} id={s.id} className="mt-24 scroll-mt-24">
            <h2 className="display mb-7 text-[clamp(1.75rem,3vw,2.25rem)]">{s.title}</h2>
            {s.body}
          </section>
        ))}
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
        {more.length > 0 ? (
          <section aria-labelledby="more-from">
            <h2 id="more-from" className="display text-center text-[clamp(1.75rem,3vw,2.25rem)]">
              More from {c.company}
            </h2>
            <div className={`mt-10 grid gap-5 ${more.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-xl"}`}>
              {more.slice(0, 2).map((m) => (
                <ConceptTile key={m.slug} concept={m} headingLevel={3} showCompany={false} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/concepts" className="btn btn-secondary">See all concepts</Link>
            </div>
          </section>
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
