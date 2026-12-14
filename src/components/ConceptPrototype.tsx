"use client";

import { useState } from "react";
import type { Concept } from "@/content/types";
import { netflixCommunity, netflixPlay, netflixLearn, uberEvents } from "@/content/prototypes";
import { RecapPrototype } from "./RecapPrototype";
import { CommunityPrototype } from "./CommunityPrototype";
import { PlayPrototype } from "./PlayPrototype";
import { LearnPrototype } from "./LearnPrototype";
import { UberEventsPrototype } from "./UberEventsPrototype";

// Sample content for "learn-story" prototypes, by slug.
const learnSamples = { "netflix-and-learn": netflixLearn } as Record<string, typeof netflixLearn>;

// One phone per roadmap phase: Now (the story-style recap), Next (Community), Later (Play).
// Community and Play only appear for concepts that have sample content for them.
const extras: Record<string, { community?: typeof netflixCommunity; play?: typeof netflixPlay }> = {
  "netflix-recap": { community: netflixCommunity, play: netflixPlay },
};

// Sample content for "uber-events-story" prototypes, by slug.
const uberSamples = { "uber-events": uberEvents } as Record<string, typeof uberEvents>;

export function ConceptPrototype({ concept }: { concept: Concept }) {
  if (concept.prototype === "uber-events-story") {
    const sample = uberSamples[concept.slug];
    return sample ? <UberEventsPrototype concept={concept} sample={sample} /> : null;
  }
  if (concept.prototype === "learn-story") {
    const sample = learnSamples[concept.slug];
    return sample ? <LearnPrototype concept={concept} sample={sample} /> : null;
  }
  return <RecapSuite concept={concept} />;
}

function RecapSuite({ concept }: { concept: Concept }) {
  const x = extras[concept.slug] ?? {};
  const phases = (concept.roadmap ?? []).slice(0, 3);
  const tabs = [
    { key: "now", phase: phases[0] },
    ...(x.community ? [{ key: "next", phase: phases[1] }] : []),
    ...(x.play ? [{ key: "later", phase: phases[2] }] : []),
  ].filter((t) => t.phase);
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <div className="flex flex-col items-center">
      {tabs.length > 1 && (
        <div role="tablist" aria-label="Roadmap phase" className="mb-8 inline-flex rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)]">
          {tabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[0.82rem] transition-colors sm:px-4 sm:text-[0.9rem] ${i === active ? "bg-ink text-white" : "text-steel hover:text-ink"}`}
            >
              <span className={i === active ? "text-white/60" : "text-steel/70"}>{t.phase!.phase}:</span> {t.phase!.name}
            </button>
          ))}
        </div>
      )}

      <div key={tab?.key ?? "now"} className="flex flex-col items-center">
        {(!tab || tab.key === "now") && <RecapPrototype concept={concept} />}
        {tab?.key === "next" && x.community && (
          <>
            <CommunityPrototype sample={x.community} title={concept.title} />
            <p className="mt-5 text-center text-[0.85rem] text-steel">Tap an episode. Try a locked one, then turn on taste matching.</p>
          </>
        )}
        {tab?.key === "later" && x.play && (
          <>
            <PlayPrototype sample={x.play} title={concept.title} />
            <p className="mt-5 text-center text-[0.85rem] text-steel">Answer three questions to get your card.</p>
          </>
        )}
        {tab?.phase && tabs.length > 1 && (
          <p className="mt-4 max-w-[46ch] text-center text-[0.95rem] text-ink">{tab.phase.userValue}</p>
        )}
      </div>
    </div>
  );
}
