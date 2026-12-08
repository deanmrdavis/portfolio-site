import type { Concept } from "./types";

// Copy comes only from portfolio-handoff/concepts/<slug>/concept.json.
// Do not rewrite claims or add facts. See "Adding a new concept" in CLAUDE.md.

export const conceptsIntro =
  "Product ideas I'd pitch to companies I'd love to work for, one a week. Each one covers the problem, a roadmap, and what I wouldn't build.";

const all: Concept[] = [
  {
    slug: "netflix-recap",
    company: "Netflix",
    title: "Netflix Recap",
    tagline: "Your year on Netflix, handed back to you.",
    summary:
      "A personal year in review for Netflix that grows into a spoiler-safe community and a layer of play, built from pieces Netflix already has.",
    postedOn: "2026-12-08",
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
];

// Newest first.
export const concepts: Concept[] = [...all].sort((a, b) => b.postedOn.localeCompare(a.postedOn));

export const getConcept = (slug: string) => concepts.find((c) => c.slug === slug);

export const formatPostedOn = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
