// Inline links inside any text field use markdown syntax: [label](https://url)

export type ListItem = { label?: string; text: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: ListItem[] }
  | { type: "facts"; items: ListItem[] }
  | { type: "results"; items: { label: string; goal: string; outcome: string; goalLabel?: string }[] }
  | { type: "embed"; src: string; title: string; href: string; linkLabel: string; aspect?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "note"; text: string }
  // Several pictures in one full-width frame, with a button for each.
  | { type: "imageTabs"; label: string; items: { label: string; src: string; alt: string; caption: string }[] }
  // A repeating process: numbered steps joined by arrows, with a line saying how it loops.
  | { type: "loop"; label: string; items: { title: string; text: string }[]; back: string }
  | { type: "gallery"; items: { src: string; alt: string; caption?: string }[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "video"; src: string; poster: string; title: string; caption?: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type Spec = { label: string; value: string };

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  // Clean crop for tiles, when the main image has margins or a shadow of its own.
  tileImage?: string;
  kind: "Consumer" | "B2B";
  // Optional override for the small label above the title on project tiles.
  tileLabel?: string;
  spec: Spec[];
  links?: { label: string; href: string }[];
  // A browser game to play in a window in place of the hero image. The link with the same
  // address starts it on laptops and opens a new tab on phones.
  game?: { src: string; title: string };
  sections: Section[];
};

// Product Concepts: one entry per weekly concept package from
// portfolio-handoff/concepts/<slug>/concept.json. Field names match that file.
export type ConceptOnePager = {
  focus: string;
  // Original PNG name in the package, kept for traceability.
  file: string;
  alt: string;
  // Site copies in /public/images/concepts/<slug>/
  image: string; // 1280px webp for tiles and the hero
  full: string; // full-size webp for the click-to-open view
  og: string; // 1200x630 jpg crop for link previews
  // Optional PDF of the one-pager, linked as "Download the one-pager (PDF)".
  pdf?: string;
  // Optional: a one-pager with more than one page (Uber DD). Page 1 is the hero (`image`);
  // every page shows, stacked, in the full-size view. `file` is the package PNG name.
  pages?: { file: string; image: string; full: string }[];
};

// A screen in a roadmap card's example strip. The caption shows on the card; the mockup
// text is used only as accessible description and by the prototype.
export type ConceptScreen = { caption: string; mockup: string };

export type ConceptAudience = { name: string; description: string };

export type ConceptRoadmapPhase = {
  phase: string;
  name: string;
  build: string;
  problem: string;
  userValue: string;
  howIdKnow: string;
  // Short description of the feature's example screen. Used as the prototype screen's
  // accessible description, never as visible body copy.
  mockup?: string;
  // Audience names this card is for, shown as pills matching the "Who it's for" row.
  for?: string[];
  // Inverted (black) card.
  highlight?: boolean;
  screens?: ConceptScreen[];
};

// Inverted (black) panel in the four-panel block: three big numbers and a short text.
export type ConceptProof = { heading: string; stats: { value: string; label: string }[]; text: string };

// "How I'd measure it" column, next to "What I'd have to solve" and "What I wouldn't build".
export type ConceptMeasure = { northStar: string; guardrails: string; businessCheck: string };

export type ConceptAfterLaunch = { name: string; for: string[]; text: string; why: string };

export type Concept = {
  slug: string;
  company: string;
  title: string;
  tagline: string;
  summary: string;
  postedOn?: string; // ISO date, YYYY-MM-DD. Missing until the LinkedIn post goes out.
  // Site-only: page is built (reachable by URL, noindex) but kept off /concepts and the
  // homepage. Remove it and set postedOn when Dean sends the post date.
  draft?: boolean;
  linkedinPosts: { label: string; url: string }[];
  disclaimer: string;
  onePagers: ConceptOnePager[];
  problem?: string;
  gap?: string; // one bold line with a left rule under the tagline
  howItWorks?: string;
  builtOn?: string; // "Built on what <company> already has:" line under How it works
  whoItsFor?: string; // "Who it's for:" line under How it works
  // With businessProblem, the top block is four panels (user problem, business problem,
  // value, proof) instead of the three columns.
  businessProblem?: string;
  proof?: ConceptProof;
  measure?: ConceptMeasure;
  userValue?: string; // shown with problem and businessImpact as three columns
  businessImpact?: string;
  whyItWorks?: string;
  toSolve?: string[]; // "What I'd have to solve"
  exampleNote?: string; // shown next to the prototype
  taglineIdea?: string; // kept for reference, not rendered
  alreadyHas?: { label: string; text: string }[];
  sampleData?: { note: string; items: { label: string; value: string; detail?: string }[] };
  audiences?: ConceptAudience[]; // "Who it's for" row under How it works
  // Site-only styling: audience name whose pill is filled (black). The rest are outlined.
  filledAudience?: string;
  roadmapIntro?: string; // shown under the roadmap heading
  roadmap?: ConceptRoadmapPhase[];
  afterLaunch?: ConceptAfterLaunch[]; // smaller "After launch" row after the roadmap
  wouldntBuild?: string[];
  whyTheyShouldCare?: string;
  sources?: { label: string; url: string }[];
  // Site-only, not from concept.json: show a tap-through prototype built from sampleData
  // in place of the sample data strip. Used for selected concepts, not every week.
  prototype?: "recap-story" | "learn-story" | "uber-events-story" | "uber-dd-story";
};
