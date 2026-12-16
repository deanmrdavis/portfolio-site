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

// ---------------------------------------------------------------------------
// Uber Events ("uber-events-story" prototype). Redesigned 2026-12-16. DRAFT for Dean's review.
// One sample event, Leo's jam session, seen from all three sides. Every name, time,
// distance and count is sample, and every screen says so in its status bar.
// Screen text comes from concept.json (roadmap[].screens[].mockup) unless marked NEW.
// NEW text needs Dean's approval, then a copy in concept.json in the LinkedIn system.

export type UberArt = "movie" | "bar" | "jam";

export type UberEventsSample = {
  tabs: [string, string, string]; // NEW (from Dean's brief)
  sampleLabel: string; // NEW: status-bar label on every screen
  // NEW: one line per screen for the step list beside the phone (what to notice).
  notes: [[string, string, string], [string, string, string], [string, string, string]];
  find: {
    heading: string;
    events: { title: string; when: string; where: string; art: UberArt; open?: boolean }[];
    event: { title: string; when: string; distance: string; price: string; host: string; going: string; ride: string; cta: string };
    going: { heading: string; pickupLabel: string; pickup: string; homeLabel: string; home: string };
  };
  host: {
    post: {
      heading: string;
      fields: { label: string; value: string }[]; // labels NEW
      categoryLabel: string; // NEW
      categories: string[]; // NEW (from the one-pager image)
      selected: string;
      cta: string;
    };
    reach: { heading: string; rows: { label: string; value: string }[]; note: string; cta: string }; // row labels, cta NEW
    event: { heading: string; going: string; goingLabel: string; riding: string; ridingLabel: string; plan: string };
  };
  together: {
    choose: { heading: string; options: { key: "crew" | "solo"; title: string; detail: string }[] };
    crew: { names: string; detail: string; cta: string; done: string }; // done NEW
    solo: {
      heading: string;
      people: { initial: string; name: string }[];
      shared: string;
      verified: string;
      toggle: string;
      cta: string;
      done: string; // NEW
    };
  };
};

export const uberEvents: UberEventsSample = {
  tabs: ["Rider: find it", "Host: post it", "Rider: get there together"],
  sampleLabel: "Sample",
  notes: [
    [
      "Big and small side by side: a movie, a happy hour, a free jam session. Open the jam session.",
      "The ride there and back is part of the plan, so one Go covers it.",
      "Pickup is set. The ride home waits until you tap.",
    ],
    [
      "Title, time, price and a category. Then Post.",
      "Who it reaches: people nearby who like this kind of thing.",
      "How many are going, and how many are riding with Uber.",
    ],
    [
      "Going with friends or alone: the rider picks.",
      "One car picks the whole crew up on the way.",
      "Who else is going alone, verified riders, and the rider's own ride preferences.",
    ],
  ],
  find: {
    heading: "Events near you",
    events: [
      { title: "Avengers: Doomsday", when: "Fri 7pm", where: "Theater", art: "movie" },
      { title: "Happy hour", when: "Today 5pm", where: "Bar", art: "bar" },
      { title: "Jam session in the park", when: "Sat 4pm", where: "Free", art: "jam", open: true },
    ],
    event: {
      title: "Jam session in the park",
      when: "Sat 4pm",
      distance: "0.8 mi",
      price: "Free",
      host: "Hosted by Leo",
      going: "18 going",
      ride: "Includes your ride there and back.",
      cta: "Go",
    },
    going: { heading: "You're going", pickupLabel: "Pickup", pickup: "3:45pm", homeLabel: "Home", home: "When you tap" },
  },
  host: {
    post: {
      heading: "Post an event",
      fields: [
        { label: "Title", value: "Jam session in the park" },
        { label: "When", value: "Sat · 4pm" },
        { label: "Price", value: "Free" },
      ],
      categoryLabel: "Category",
      categories: ["Movies", "Music"],
      selected: "Music",
      cta: "Post",
    },
    reach: {
      heading: "Who sees it",
      rows: [
        { label: "Where", value: "Within 2 mi" },
        { label: "Likes", value: "Music" },
      ],
      note: "Shown in Events to people who match.",
      cta: "Done",
    },
    event: { heading: "Your event", going: "18", goingLabel: "going", riding: "11", ridingLabel: "riding with Uber", plan: "Local host plan · monthly" },
  },
  together: {
    choose: {
      heading: "How are you going?",
      options: [
        { key: "crew", title: "With friends", detail: "Invite your crew" },
        { key: "solo", title: "Solo", detail: "Ride with others going" },
      ],
    },
    crew: { names: "Alex and Sam are in", detail: "One car, 3 pickups", cta: "Book group ride", done: "Group ride booked" },
    solo: {
      heading: "Also going solo",
      people: [
        { initial: "M", name: "Maya" },
        { initial: "J", name: "Jordan" },
      ],
      shared: "You all like live music",
      verified: "Verified riders",
      toggle: "Ride with women",
      cta: "Ride together",
      done: "Ride booked",
    },
  },
};
