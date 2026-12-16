"use client";

import type { Concept } from "@/content/types";
import { netflixCommunity, netflixPlay, netflixLearn, netflixRecapStage, uberEvents } from "@/content/prototypes";
import { RecapSuitePrototype } from "./RecapSuitePrototype";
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
  const x = extras[concept.slug] ?? {};
  return <RecapSuitePrototype concept={concept} stage={netflixRecapStage} community={x.community} play={x.play} />;
}
