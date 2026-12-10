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

// ---------------------------------------------------------------------------
// Netflix & Learn ("learn-story" prototype). DRAFT for Dean's review (2026-12-09).
// Sources: concept.json (roadmap mockups) and Dean's build brief. Anything marked
// "draft" below is new sample content that is in neither; mirror the approved
// version into netflix-and-learn/concept.json in the LinkedIn system.
// Switched words are wrapped in [brackets] and render underlined in red.

export type LearnSample = {
  language: string;
  // One stop per point in the show: a different line from a different episode, with
  // more words switched as you know more. Switched words are in [brackets].
  subtitles: {
    wordsKnown: number;
    episode: number;
    learning: string;
    newWords: { word: string; meaning: string }[]; // draft: meanings shown as words switch
  }[];
  quiz: {
    beforeEpisode: number;
    questions: { word: string; options: string[]; answer: number }[];
  };
  nudge: { label: string; line: string; button: string };
  leaderboard: {
    heading: string;
    rows: { name: string; initial: string; words: number }[];
    resetsIn: string; // draft
    badges: { name: string; earned: boolean; progress?: { have: number; need: number } }[];
  };
};

export const netflixLearn: LearnSample = {
  language: "Spanish",
  subtitles: [
    // Lines from Dean's brief; the middle one also appears in concept.json.
    // Draft: the newWords meanings (standard translations).
    { wordsKnown: 3, episode: 2, learning: "Can I get some [agua]?", newWords: [{ word: "agua", meaning: "water" }] },
    {
      wordsKnown: 25,
      episode: 9,
      learning: "[Gracias], I'll call you [mañana].",
      newWords: [
        { word: "gracias", meaning: "thank you" },
        { word: "mañana", meaning: "tomorrow" },
      ],
    },
    {
      wordsKnown: 60,
      episode: 20,
      learning: "[Gracias], [amigo]. [Nos vemos] [mañana].",
      newWords: [
        { word: "amigo", meaning: "friend" },
        { word: "nos vemos", meaning: "see you" },
      ],
    },
  ],
  quiz: {
    beforeEpisode: 10,
    questions: [
      // From concept.json.
      { word: "gracias", options: ["Thank you", "Please", "Goodbye"], answer: 0 },
      // Draft: two more words from the sample lines, to fill the "1 of 3" counter.
      { word: "amigo", options: ["Neighbor", "Friend", "Brother"], answer: 1 },
      { word: "agua", options: ["Juice", "Coffee", "Water"], answer: 2 },
    ],
  },
  nudge: {
    // From concept.json (roadmap mockup).
    label: "You're ready.",
    line: "You know most of the words in this show.",
    button: "Watch with Spanish subtitles",
  },
  leaderboard: {
    // Heading, names, weekly counts and the two earned badges: concept.json (marked sample there).
    // Draft: resetsIn and the locked "100 words" badge, whose 60 matches the Phase 1 screen.
    heading: "This week at home",
    rows: [
      { name: "You", initial: "Y", words: 18 },
      { name: "Alex", initial: "A", words: 12 },
      { name: "Sam", initial: "S", words: 7 },
    ],
    resetsIn: "2 days",
    badges: [
      { name: "50 words", earned: true },
      { name: "First show in Spanish", earned: true },
      { name: "100 words", earned: false, progress: { have: 60, need: 100 } },
    ],
  },
};
