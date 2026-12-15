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
    postedOn: "2026-12-10",
    prototype: "learn-story",
    company: "Netflix",
    title: "Netflix & Learn",
    tagline: "Learn a new language from the shows you already watch.",
    summary: "Subtitles that switch into the language you're learning, one known word at a time, in any language a show has subtitles in.",
    linkedinPosts: [
      { label: "Netflix & Learn on LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7536859015792918529/" },
    ],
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
    ],
    taglineIdea: "Are you still learning?",
  },
  // Posted on LinkedIn 2026-12-15.
  {
    "slug": "uber-events",
    "company": "Uber",
    "title": "Uber Events",
    "tagline": "What if Uber gave you a reason to go out, and someone to go with?",
    "summary": "Hosts post what's going on near you. Go with your crew in one car, or go solo and meet people on the ride there. Uber gets everyone there and back.",
    "postedOn": "2026-12-15",
    "prototype": "uber-events-story",
    "linkedinPosts": [
      { "label": "Uber Events on LinkedIn", "url": "https://www.linkedin.com/feed/update/urn:li:activity:7538660962141159424/" }
    ],
    "disclaimer": "A concept by Dean Davis. Not a real Uber feature. Not affiliated with Uber. Names, places and numbers on the example screens are illustrative.",
    "onePagers": [
      {
        "focus": "Uber Events",
        "file": "onepager.png",
        "alt": "Uber Events concept one-pager: who it's for (going solo, with your crew, hosts); problem, user value and business impact; three parts that launch together, each with three example screens and build, problem, user value and how I'd know (find something to do, hosts post their events, get there together); after launch (picks for your taste, drinks on the way, teens with friends); why it works; what I'd have to solve; what I wouldn't build.",
        "image": "/images/concepts/uber-events/onepager.webp",
        "full": "/images/concepts/uber-events/onepager-full.webp",
        "og": "/images/concepts/uber-events/og-onepager.jpg",
        "pdf": "/images/concepts/uber-events/onepager.pdf"
      }
    ],
    "howItWorks": "Hosts, from a musician in the park to a theater's opening night, post what's happening near you. You pick something, go with your friends or meet people in the car on the way, and Uber gets everyone there and back.",
    "audiences": [
      {
        "name": "Going solo",
        "description": "New in town, or your friends are busy. You want to meet people who like what you like."
      },
      {
        "name": "With your crew",
        "description": "You have friends, but nobody makes the plan. You want an easy reason to get everyone out."
      },
      {
        "name": "Hosts",
        "description": "A small bar's happy hour, a gallery nobody knows, a musician in the park, or a theater's opening night."
      }
    ],
    "filledAudience": "Hosts",
    "problem": "Worldwide, 27% of 19 to 29-year-olds feel very or fairly lonely, the most of any age group (Gallup and Meta, 2023). 52% of Gen Z struggle to make new connections, and 73% think finding their crowd is easier in person (Talker Research for Life Time, 2026).",
    "userValue": "Something to do, people to do it with, and a ride both ways, so your only job is to have a good time. Hosts reach people nearby without buying ads.",
    "businessImpact": "215M people ride or order with Uber each month, and completed about 4.1B rides and deliveries last quarter (Uber Q3 2026). Events could add rides there and back on nights people would stay home, plus a small monthly subscription from hosts.",
    "roadmapIntro": "At launch: three parts that ship together. A marketplace needs both sides on day one, so these launch at the same time.",
    "roadmap": [
      {
        "phase": "At launch · 01",
        "name": "Find something to do",
        "for": [
          "Going solo",
          "With your crew"
        ],
        "screens": [
          {
            "caption": "Big and small",
            "mockup": "Events near you: Avengers: Doomsday (Fri 7pm, theater), Happy hour (today 5pm, bar), Jam session in the park (Sat 4pm, free)."
          },
          {
            "caption": "One tap, 2 rides",
            "mockup": "Jam session in the park: Sat 4pm, 0.8 mi, free. Hosted by Leo, 18 going. Includes your ride there and back. Go."
          },
          {
            "caption": "Ride home ready",
            "mockup": "Route map. You're going. Pickup 3:45pm. Home: when you tap."
          }
        ],
        "build": "An Events tab for what's going on near you, from opening nights to the jam session in the park. One tap books the ride there and sets up the ride home.",
        "problem": "Finding plans and getting there are separate jobs. Uber's 2022 Explore tab listed events, but going and getting there were still separate steps.",
        "userValue": "One decision, not three apps.",
        "howIdKnow": "Events booked with both rides, and people going to a second event within a month."
      },
      {
        "phase": "At launch · 02",
        "name": "Hosts post their events",
        "for": [
          "Hosts"
        ],
        "highlight": true,
        "screens": [
          {
            "caption": "Post in a minute",
            "mockup": "Post an event: Jam session in the park, Sat 4pm, free, category Music. Post."
          },
          {
            "caption": "Shown nearby",
            "mockup": "Who sees it: within 2 mi, likes music. Shown in Events to people who match."
          },
          {
            "caption": "See who's going",
            "mockup": "Your event: 18 going, 11 riding with Uber. Local host plan, monthly."
          }
        ],
        "build": "Bars, galleries, artists, organizers and venues post events for a small monthly subscription. Uber shows them to people nearby who'd like them.",
        "problem": "Small spots and local artists especially have no easy way to reach people nearby.",
        "userValue": "Hosts fill the room. Riders find the show nobody had heard of.",
        "howIdKnow": "Hosts who renew month to month, and how full their events get."
      },
      {
        "phase": "At launch · 03",
        "name": "Get there together",
        "for": [
          "Going solo",
          "With your crew"
        ],
        "screens": [
          {
            "caption": "Pick how you go",
            "mockup": "How are you going? With friends (invite your crew) or Solo (ride with others going)."
          },
          {
            "caption": "Crew: one car",
            "mockup": "Route map with 3 pickups. Alex and Sam are in. One car, 3 pickups. Book group ride."
          },
          {
            "caption": "Solo: meet people",
            "mockup": "Also going solo: Maya, Jordan. You all like live music. Verified riders. Ride with women toggle (off). Ride together."
          }
        ],
        "build": "Invite friends and one car picks everyone up, or go solo and share the ride with others going. First names only. Women riders can choose women-only rides, as Uber's Women Preferences allows today.",
        "problem": "With friends, nobody makes the plan. On your own, you show up not knowing anyone.",
        "userValue": "Your crew arrives together, and solo riders walk in knowing a few people.",
        "howIdKnow": "Group rides per event, and solo riders who choose it again."
      }
    ],
    "afterLaunch": [
      {
        "name": "Picks for your taste",
        "for": [
          "Riders"
        ],
        "text": "\"Because you went to the jam session: open mic, Thu 8pm.\"",
        "why": "Later because on day one there's nothing to learn from yet."
      },
      {
        "name": "Drinks on the way",
        "for": [
          "Riders 21+"
        ],
        "text": "Sealed drinks from a store, handed over in the car. Same rules as Uber's alcohol delivery: drivers 21+ who opt in, ID scanned at handoff, everyone in the car 21+.",
        "why": "Later because alcohol laws differ by state."
      },
      {
        "name": "Teens, with friends",
        "for": [
          "Teens and parents"
        ],
        "text": "Boba after school or a movie opening, on a teen account a parent sets up, with the trip shared live.",
        "why": "Never matched with strangers. No drinks."
      }
    ],
    "whyItWorks": "Uber already knows when a dozen people are heading to the same place at the same time, and it already puts riders who don't know each other in the same car with UberX Share.",
    "toSolve": [
      "Enough people going at the same time, so riding together starts in dense cities.",
      "Safety with strangers: verified riders, small groups and ride preferences.",
      "Enough hosts in each city."
    ],
    "wouldntBuild": [
      "Dating-style profiles or swiping, a public list of who's going, or matching teens with anyone they didn't invite."
    ],
    "exampleNote": "Example screens follow one sample event, Leo's jam session in the park. Names, places and numbers are illustrative.",
    "sources": [
      {
        "label": "Gallup and Meta, Global State of Social Connections (2023)",
        "url": "https://news.gallup.com/opinion/gallup/512618/almost-quarter-world-feels-lonely.aspx"
      },
      {
        "label": "Talker Research for Life Time, Gen Z survey (StudyFinds, Oct 2026)",
        "url": "https://studyfinds.com/gen-zers-adulthood-lonely/"
      },
      {
        "label": "Uber Q3 2026 results (SEC 8-K)",
        "url": "https://www.sec.gov/Archives/edgar/data/0001543151/000154315126000039/uberq326earningspressrelea.htm"
      },
      {
        "label": "Uber Explore launch (Uber newsroom, Mar 2022)",
        "url": "https://www.uber.com/newsroom/uber-explore/"
      },
      {
        "label": "UberX Share (Uber blog)",
        "url": "https://www.uber.com/us/en/blog/launching-uberx-share/"
      },
      {
        "label": "Uber alcohol delivery (Uber blog)",
        "url": "https://www.uber.com/us/en/blog/alcohol-delivery/"
      },
      {
        "label": "Uber teen accounts guidelines",
        "url": "https://www.uber.com/us/en/blog/our-guidelines-for-trips-requests-from-minors/"
      },
      {
        "label": "Uber Women Preferences goes nationwide (Axios, Mar 2026)",
        "url": "https://axios.com/2026/03/09/uber-women-preferences-drivers-expansion/"
      }
    ]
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
