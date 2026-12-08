// Sample content for concept prototypes that goes beyond concept.json.
// DRAFT for Dean's review (2026-12-08). Illustrative only, always labelled as sample
// on screen. Once Dean approves, mirror it into the concept's concept.json in the
// LinkedIn system so the post, one-pager and site stay in sync.

export type CommunitySample = {
  show: string;
  season: string;
  episodes: number;
  watchedThrough: number;
  room: { episode: number; comments: { name: string; text: string }[] };
  matching: { people: { initials: string; name: string; alsoFinished: string }[] };
};

export type PlaySample = {
  title: string;
  questions: { q: string; options: { text: string; result: number }[] }[];
  results: { name: string; line: string }[];
};

export const netflixCommunity: CommunitySample = {
  show: "Stranger Things",
  season: "Season 1",
  episodes: 8,
  watchedThrough: 5,
  room: {
    episode: 5,
    comments: [
      { name: "Maya", text: "That last scene. I had to pause and just sit there for a minute." },
      { name: "Jordan", text: "Rewatching this one with my brother this weekend. He has no idea what's coming." },
      { name: "Priya", text: "Love that nobody in here can spoil episode 6 for me." },
    ],
  },
  matching: {
    people: [
      { initials: "MR", name: "Maya", alsoFinished: "Wednesday, Squid Game" },
      { initials: "JT", name: "Jordan", alsoFinished: "Squid Game" },
      { initials: "PK", name: "Priya", alsoFinished: "Wednesday" },
    ],
  },
};

export const netflixPlay: PlaySample = {
  title: "Which Wednesday character are you?",
  questions: [
    {
      q: "Pick a Friday night.",
      options: [
        { text: "Alone, with a typewriter", result: 0 },
        { text: "A party with everyone I know", result: 1 },
        { text: "Quietly helping a friend out", result: 2 },
      ],
    },
    {
      q: "Your go-to color?",
      options: [
        { text: "Black. Obviously.", result: 0 },
        { text: "All of them at once", result: 1 },
        { text: "Whatever goes unnoticed", result: 2 },
      ],
    },
    {
      q: "A friend is in trouble. You...",
      options: [
        { text: "Investigate. Trust no one.", result: 0 },
        { text: "Show up with snacks and a hug", result: 1 },
        { text: "Already fixed it. No thanks needed.", result: 2 },
      ],
    },
  ],
  results: [
    { name: "Wednesday Addams", line: "Dry wit, dark wardrobe, zero small talk." },
    { name: "Enid Sinclair", line: "All color, all warmth, all heart." },
    { name: "Thing", line: "Quietly helpful and always handy." },
  ],
};
