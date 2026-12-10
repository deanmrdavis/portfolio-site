import type { Concept } from "./types";

// Copy comes only from portfolio-handoff/concepts/<slug>/concept.json.
// Do not rewrite claims or add facts. See "Adding a new concept" in CLAUDE.md.

export const conceptsIntro =
  "Product ideas I'd pitch to companies I'd love to work for.";

const all: Concept[] = [
  {
    slug: "netflix-recap",
    company: "Netflix",
    title: "Netflix Recap",
    tagline: "Your year on Netflix, handed back to you.",
    summary:
      "A personal year in review for Netflix that grows into a spoiler-safe community and a layer of play, built from pieces Netflix already has.",
    postedOn: "2026-12-08",
    prototype: "recap-story",
    linkedinPosts: [
      { label: "Netflix Recap (series kickoff)", url: "https://www.linkedin.com/feed/update/urn:li:activity:7536172325185171457/" },
    ],
    disclaimer: "A concept by Dean Davis. Not affiliated with Netflix. Sample data is illustrative.",
    onePagers: [
      {
        focus: "Recap",
        file: "onepager-recap.png",
        alt: "Netflix Recap concept one-pager: sample year-in-review stats, product roadmap (Recap, Community, Play), what I wouldn't build, and why Netflix should care.",
        image: "/images/concepts/netflix-recap/onepager-recap.webp",
        full: "/images/concepts/netflix-recap/onepager-recap-full.webp",
        og: "/images/concepts/netflix-recap/og-recap.jpg",
      },
    ],
    problem:
      "Netflix knows what you finished, what you quit and what you watched again. It doesn't offer you a personal year-end recap of any of it.",
    alreadyHas: [
      { label: "Viewing activity", text: "Every title each profile has watched, already in your account." },
      { label: "Moments", text: "Save and share a favorite scene from the mobile app." },
      { label: "Clips", text: "The vertical video feed, with sharing built in." },
    ],
    sampleData: {
      note: "Sample data, not real viewing history.",
      items: [
        { label: "You watched", value: "412 hrs", detail: "About 17 days of TV. Longest streak: 9 nights in a row. Your night is Sunday." },
        { label: "Your viewer type", value: "The Finisher", detail: "31 of the 44 shows you started, seen through to the final episode. Quickest binge: a full season in 2 days." },
        { label: "Your top shows", value: "Stranger Things, Wednesday, Squid Game", detail: "Genres: sci-fi, dark comedy, Korean thrillers. Comfort show: Wednesday, watched again 3 times." },
        { label: "Ahead of the crowd", value: "3", detail: "Shows you started before they hit the Top 10. You watched in 5 languages. Your most-saved scene is waiting in Moments." },
      ],
    },
    roadmap: [
      {
        phase: "Now",
        name: "Recap",
        build: "A personal year in review, built from viewing activity and Moments.",
        problem: "You watch a lot, but Netflix gives you no way to look back on your year and see what you actually enjoyed.",
        userValue: "A look back at your year and your taste, and something fun to share with friends.",
        howIdKnow: "Share rate, and shows started from the Recap that week.",
      },
      {
        phase: "Next",
        name: "Community",
        build: "A discussion room for every episode, unlocked once you watch it, plus opt-in taste matching.",
        problem: "Netflix has nowhere to talk about a show, and talking about it elsewhere means risking spoilers.",
        userValue: "Talk about each episode with people who loved it too, without getting spoiled.",
        howIdKnow: "Opt-in rate, and return visits to rooms.",
      },
      {
        phase: "Later",
        name: "Play",
        build: "Show quizzes and a shareable \"which character are you\" card.",
        problem: "Between seasons, there is nothing to do with a show you love except wait.",
        userValue: "A fun way to keep enjoying the show, and to see how you compare with friends.",
        howIdKnow: "Cards shared, and viewers back for the next season.",
      },
    ],
    wouldntBuild: [
      "An AI image of you inside a show (actors' likenesses).",
      "Anything that shows your history to others on the account without asking.",
      "Open reviews like the ones Netflix removed in 2018.",
    ],
    whyTheyShouldCare:
      "Viewers tell Netflix what they actually enjoyed, not just what they clicked. That makes recommendations better, and every shared Recap is free word of mouth.",
    sources: [
      { label: "Netflix Help: viewing activity", url: "https://help.netflix.com/en/node/101917" },
      { label: "Netflix Tudum: Moments", url: "https://www.netflix.com/tudum/articles/netflix-moments" },
      { label: "Netflix: Clips on mobile", url: "https://about.netflix.com/en/news/introducing-exciting-new-ways-to-find-and-enjoy-your-next-favorite-on-mobile" },
      { label: "Variety: Netflix ends user reviews (2018)", url: "https://variety.com/2018/digital/news/netflix-user-reviews-shut-down-1202866623" },
      { label: "BGR: Netflix doesn't have its own Wrapped", url: "https://bgr.com/entertainment/netflix-doesnt-have-its-own-version-of-spotify-wrapped-but-heres-what-you-can-do-instead/" },
    ],
  },
  {
    slug: "netflix-and-learn",
    // Image paths carry ?v=2 because /images/* is cached for a year; bump it when the one-pager changes.
    // Published on the site 2026-12-09 at Dean's request, before the LinkedIn post.
    // When it posts: add the link to linkedinPosts, and update postedOn if the date differs.
    postedOn: "2026-12-09",
    prototype: "learn-story",
    company: "Netflix",
    title: "Netflix & Learn",
    tagline: "Learn a new language from the shows you already watch.",
    summary: "Subtitles that switch into the language you're learning, one known word at a time, in any language a show has subtitles in.",
    linkedinPosts: [],
    disclaimer: "A concept by Dean Davis. Not a real Netflix feature. Not affiliated with Netflix. The scene and dialogue are illustrative.",
    onePagers: [
      {
        focus: "Netflix & Learn",
        file: "onepager.png",
        alt: "Netflix & Learn concept one-pager: how it works; problem, user value and business impact; a four-step roadmap, each with an example screen plus build, problem, user value and how I'd know (switching subtitles, a 20-second warm-up, a 'you're ready to drop English' nudge, badges and NetFLEXERS); why it works; what I'd have to solve; what I wouldn't build.",
        image: "/images/concepts/netflix-and-learn/onepager.webp?v=2",
        full: "/images/concepts/netflix-and-learn/onepager-full.webp?v=2",
        og: "/images/concepts/netflix-and-learn/og-onepager.jpg?v=2",
      },
    ],
    howItWorks: "You hear the show in the language you're learning, with subtitles in yours. As you learn words, they switch into the new language, in any show that has subtitles in it.",
    problem: "Learning from shows means pausing to look words up. About 2 million people use one browser add-on built for learning languages on Netflix and YouTube (Language Reactor, Chrome Web Store).",
    userValue: "Learn a language from shows you already love, on any screen, without hitting pause, and watch your progress grow.",
    businessImpact: "Netflix has 325M+ paid memberships. Duolingo alone averages about 65M daily users (Q3 2026). Netflix & Learn gives learners a reason to choose Netflix and members a reason to stay. Test it in a few countries first.",
    exampleNote: "Example screens show Spanish; the concept works for any language a show has subtitles in.",
    roadmap: [
      {
        phase: "Phase 1",
        name: "Subtitles that switch as you learn",
        build: "Subtitles in your language over audio in the one you're learning. It starts with a few common words switched. As you keep watching, Netflix switches the words you've seen most, in every show.",
        problem: "Stopping to look words up breaks the show.",
        userValue: "You learn while you watch, no pausing.",
        howIdKnow: "Hours watched with it on, and how many words have switched into the new language for each viewer over time.",
        mockup: "Player with learning Spanish; subtitle \"Gracias, I'll call you mañana.\"",
      },
      {
        phase: "Phase 2",
        name: "A 20-second word quiz before each episode",
        build: "Before the next episode plays, three quick questions on words from the last one. You can skip it.",
        problem: "New words fade between episodes.",
        userValue: "Words stick, without sitting down to study.",
        howIdKnow: "How many people take the quiz, and how many words they get right.",
        mockup: "Before Episode 10: \"What does gracias mean?\" Thank you / Please / Goodbye, Skip.",
      },
      {
        phase: "Phase 3",
        name: "A nudge when you're ready to drop your own subtitles",
        build: "A label on a show when you already know most of the words it uses. Netflix can tell from the show's subtitles.",
        problem: "Learners can't tell when they're ready for subtitles only in the new language.",
        userValue: "A clear moment to level up, and proof of how far you've come.",
        howIdKnow: "Shows started with new-language subtitles only, and how many get finished.",
        mockup: "Show tile: \"You're ready. You know most of the words in this show.\" Watch with Spanish subtitles.",
      },
      {
        phase: "Phase 4",
        name: "Badges and a NetFLEXERS leaderboard",
        build: "Badges for milestones, like your first 50 words, and a weekly leaderboard of words learned with the other profiles in your home or friends you invite.",
        problem: "Learning alone, it's easy to quit.",
        userValue: "Progress you can see, share and compete on, without guilt.",
        howIdKnow: "How often people come back, and how many invite someone to compete.",
        mockup: "This week at home: You 18 words, Alex 12, Sam 7 (sample). Badges: 50 words, First show in Spanish.",
      },
    ],
    whyItWorks: "People pick up words from subtitled video, seeing words again days later beats cramming, and answering a quiz question pulls a word back out of memory, which makes it stick.",
    toSolve: [
      "Some shows don't have subtitles in the language you're learning yet, so there's nothing to mix in.",
      "On dubbed shows, that language's audio and subtitles are often written separately, so the switched words might not match what you hear.",
    ],
    wouldntBuild: [
      "Quizzes in the middle of a show, streaks that punish a missed day, or anything that's on by default.",
    ],
    sources: [
      { label: "Language Reactor, Chrome Web Store", url: "https://chromewebstore.google.com/detail/language-reactor/hoombieeljmmljlkjmnheibnpciblicm?hl=en" },
      { label: "Duolingo Q3 2026 shareholder letter (SEC)", url: "https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm" },
      { label: "Reynolds et al. 2022, captioned and subtitled video and vocabulary", url: "https://mdpi.com/2079-8954/10/5/133" },
      { label: "Peters & Webb 2018, vocabulary from viewing L2 TV", url: "https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/incidental-vocabulary-acquisition-through-viewing-l2-television-and-factors-that-affect-learning/0E45A630F37C48A5BDB6CC3F725ADDC9" },
      { label: "Carpenter & Pan 2022, Nature Reviews Psychology", url: "https://www.nature.com/articles/s44159-022-00089-1" },
      { label: "Netflix Help: language availability by title", url: "https://help.netflix.com/en-us/node/101798" },
      { label: "Netflix partner help: dub captions", url: "https://backlothelp.netflix.com/hc/en-us/articles/217350977" },
      { label: "Carpenter & Pan 2022, retrieval and spacing", url: "https://www.nature.com/articles/s44159-022-00089-1" },
    ],
    taglineIdea: "Are you still learning?",
  },
];

// Every concept, drafts included: each gets a page (drafts are noindex and unlisted).
export const allConcepts: Concept[] = [...all].sort((a, b) => (b.postedOn ?? "").localeCompare(a.postedOn ?? ""));

// Published concepts only (posted, not draft), newest first. Used by /concepts and the homepage.
export const concepts: Concept[] = allConcepts.filter((c) => !c.draft && c.postedOn);

export const getConcept = (slug: string) => allConcepts.find((c) => c.slug === slug);

export const formatPostedOn = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// ---------------------------------------------------------------------------
// Grouping by company. Uses the `company` field every package already has.

export type CompanyGroup = { company: string; id: string; concepts: Concept[]; when: string };

const monthYear = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export const companyId = (company: string) =>
  `company-${company.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;

// Published concepts grouped by company: newest company first, newest concept first within each.
export const conceptsByCompany = (list: Concept[] = concepts): CompanyGroup[] => {
  const groups = new Map<string, Concept[]>();
  for (const c of list) groups.set(c.company, [...(groups.get(c.company) ?? []), c]);
  return [...groups.entries()]
    .map(([company, cs]) => {
      const dates = cs.map((c) => c.postedOn!).sort();
      const first = monthYear(dates[0]);
      const last = monthYear(dates[dates.length - 1]);
      return { company, id: companyId(company), concepts: cs, when: first === last ? last : `${first} to ${last}` };
    })
    .sort((a, b) => b.concepts[0].postedOn!.localeCompare(a.concepts[0].postedOn!));
};

// Other published concepts from the same company, newest first.
export const moreFromCompany = (concept: Concept) =>
  concepts.filter((c) => c.company === concept.company && c.slug !== concept.slug);
