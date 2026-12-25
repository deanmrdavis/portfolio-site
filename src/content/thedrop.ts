import type { Project } from "./types";

// Copy approved by Dean, 2026-12-25.
// The game is a static public build in public/games/the-drop. Only ever copy the public
// build here, never the private one.
export const thedrop: Project = {
  slug: "the-drop",
  title: "The Drop: A Product Launch Game",
  shortTitle: "The Drop",
  tagline: "Learn how products get launched by launching one.",
  summary:
    "An open-world learning game about project management, program management, product operations, and product management. You take charge of a sneaker launch, learn one idea at a time from your coworkers, and use those ideas to win battles.",
  image: "/images/the-drop.webp",
  imageAlt: "The Drop's opening screen: an anime-style character floats above a colorful island town next to the game's title.",
  kind: "Consumer",
  tileLabel: "Playable game",
  spec: [
    { label: "Role", value: "Designed and directed, working with Claude" },
    { label: "Status", value: "Playable, December 2026" },
    { label: "Category", value: "Learning game" },
    { label: "Stack", value: "Claude, JavaScript, three.js, Python" },
  ],
  links: [{ label: "Play the game", href: "/games/the-drop/index.html" }],
  game: { src: "/games/the-drop/index.html", title: "The Drop, a playable game" },
  sections: [
    {
      id: "summary",
      title: "Summary",
      blocks: [
        {
          type: "facts",
          items: [
            { label: "What it is", text: "A browser game that teaches four kinds of product work through one sneaker launch." },
            { label: "How to play", text: "Select \"Play the game\" and start. There's no download or sign-up. A laptop with a keyboard gives the best experience, and it works on phones too." },
            { label: "My role", text: "I set the goal, tested every version, and decided what changed. I worked with Claude, an AI assistant made by Anthropic. We wrote the brief together, and Claude wrote the code and the lessons and made the music." },
          ],
        },
      ],
    },
    {
      id: "problem",
      title: "Problem",
      blocks: [
        { type: "p", text: "I wanted to get stronger in project management, program management, product operations, and product management. My last study plan wasn't working:" },
        {
          type: "list",
          items: [
            { text: "It was boring and hard to keep up with." },
            { text: "It was full of big blocks of text." },
            { text: "It didn't make clear what to prioritize." },
          ],
        },
        { type: "p", text: "I grew up on Dragon Ball Z and Pokémon, so I designed a world I'd want to spend time in and put the learning inside it." },
      ],
    },
    {
      id: "product",
      title: "Product",
      blocks: [
        { type: "p", text: "The Drop is an anime-style, open-world game, which means you can explore the island freely. You run the launch of a sneaker, the Kilter 88, at a fictional company called Kilter." },
        { type: "image", src: "/images/the-drop-fly.webp", alt: "Flying over the island in The Drop, with snowy mountains, a factory, and a marker showing where to go next.", caption: "Flying over the island" },
        {
          type: "list",
          items: [
            { label: "One region per discipline", text: "Project management is finishing one thing on time and on budget. Program management is keeping several teams' work lined up. Product operations is making the team's everyday work run smoothly. Product management is deciding what to build. Each has its own part of the island." },
            { label: "Coworkers teach first", text: "Someone on the team explains an idea and shows how it sounds at work." },
            { label: "Then you use it", text: "In turn-based battles, you and an opponent take turns, and your right answers do the damage." },
            { label: "Then you put it together", text: "Launch day is the final challenge, and mock interviews let you explain ideas in your own words." },
          ],
        },
        {
          type: "stats",
          items: [
            { value: "102", label: "ideas to learn" },
            { value: "24", label: "missions" },
            { value: "4", label: "bosses, one for each discipline" },
            { value: "6", label: "versions so far" },
          ],
        },
        { type: "h", text: "What a lesson looks like" },
        { type: "image", src: "/images/the-drop-lesson.webp", alt: "A lesson in The Drop: Noor stands next to a card that defines a north star metric, with a diagram and an example sentence from work.", caption: "Noor, who looks after the data, teaches the north star metric" },
        { type: "h", text: "What the bosses ask" },
        { type: "p", text: "Each region ends with a boss, its toughest opponent. You have to make a call, and then the game explains the reasoning." },
        {
          type: "imageTabs",
          label: "Bosses",
          items: [
            { label: "The HiPPO", src: "/images/the-drop-boss-hippo.webp", alt: "The boss fight against The HiPPO. Question: you are testing two shoe pages, and after one day and 60 visitors the new one is ahead by 20%. The correct answer, keep going until you reach the size you planned, is highlighted.", caption: "The HiPPO, Product Management: named for the \"highest paid person's opinion.\" Do you trust a 20% lead after one day?" },
            { label: "The Slip", src: "/images/the-drop-boss-slip.webp", alt: "The boss fight against The Slip. Question: Marguerite wants a date today for the shoebox, but the printer has not seen the design yet. What do you give her?", caption: "The Slip, Project Management: your boss wants a date you can't know yet. What do you give her?" },
            { label: "The Tangle", src: "/images/the-drop-boss-tangle.webp", alt: "The boss fight against The Tangle. Question: a week before the launch, the team will switch the app to a new checkout. What makes the plan for that night strong?", caption: "The Tangle, Program Management: the app is moving to a new checkout a week before launch. What makes a strong plan?" },
            { label: "The Old Way", src: "/images/the-drop-boss-oldway.webp", alt: "The boss fight against The Old Way. Question: everyone finished the training for the new launch checklist, but they do not see the point of it. What is missing?", caption: "The Old Way, Product Operations: everyone finished the training, but nobody sees the point. What's missing?" },
          ],
        },
        { type: "h", text: "Skill games and progress" },
        { type: "p", text: "Battles ask what you'd do. Skill games have you do it: plan a schedule, line up several teams, or choose what to build when you can't build everything. There are nine: one matching game, a core skill game for each discipline, and a writing game for each. They earn stars, and stars unlock outfits." },
        { type: "p", text: "The Progress page compares your first try with how you do now, and shows which ideas you still remember at least a day later. It counts only the answers you give, so reading a lesson doesn't raise any number." },
        {
          type: "imageTabs",
          label: "Skill games and progress",
          items: [
            { label: "Beat the date", src: "/images/the-drop-game-date.webp", alt: "The Beat the date game: six shoemaking tasks shown as bars on a 14-day timeline, with a deadline line at day 11. Three bars are red because they start too early.", caption: "Beat the date: slide the tasks so the launch finishes on time." },
            { label: "Match the ideas", src: "/images/the-drop-game-match.webp", alt: "The Match the ideas game: five ideas on the left and five moments at work on the right, with lines joining two matched pairs.", caption: "Match each idea to the moment at work that shows it." },
            { label: "Untangle the teams", src: "/images/the-drop-game-teams.webp", alt: "The Untangle the teams game: four teams' work laid out by week, with green lines where the order works and red dashed lines where it doesn't.", caption: "Untangle the teams: red lines show a team that needs something before it's ready." },
            { label: "Progress", src: "/images/the-drop-progress.webp", alt: "The Progress page with sample data: ideas used well, first try compared with now, and ideas still remembered at least a day later.", caption: "The Progress page, shown with sample data." },
          ],
        },
      ],
    },
    {
      id: "build",
      title: "How we built it",
      blocks: [
        { type: "h", text: "The workflow" },
        { type: "p", text: "I wrote a brief with Claude that covered the goal, my skill gaps, the teaching order, and the design rules. Claude built a playable version, I played it and gave feedback, and Claude rebuilt it. We've gone through six versions that way." },
        { type: "h", text: "How it teaches" },
        { type: "p", text: "The game keeps a separate record for every idea. When you get one right, it waits longer before asking again, in steps that grow from under a day to 30 days. When you miss one, it's due again within minutes. This is called spaced repetition: reviewing an idea around the time you're likely to forget it." },
        {
          type: "loop",
          label: "Diagram of the learning loop",
          items: [
            { title: "Learn an idea", text: "A coworker explains it with an example." },
            { title: "Use it in battle", text: "You answer a question about it." },
            { title: "Schedule the review", text: "Right: a longer wait. Missed: back in minutes." },
            { title: "See it again", text: "It comes back when it's due." },
          ],
          back: "Each new answer sets the next review.",
        },
        { type: "p", text: "Battle questions aren't purely random, either. The game favors ideas you've practiced less and the enemy's weak spots. If you miss one, it comes back later in the same fight." },
        { type: "h", text: "The technology" },
        {
          type: "list",
          items: [
            { label: "Stack", text: "The game is written in JavaScript with three.js, a library for 3D graphics in the browser. A tool called esbuild bundles the code, which means it packs many source files into a few the browser can load." },
            { label: "Hosting", text: "It's about 16 MB of static files, meaning every visitor gets the same ready-made files. There's no game server or database to run." },
            { label: "Anime look", text: "Custom shaders, small programs that run on the graphics card, create the crisp, comic-style shadows and the ink outlines." },
            { label: "Characters", text: "A Python script converts public-domain 3D models and animations, which are free for anyone to use, into one compact file for the browser." },
            { label: "Music", text: "A Python script writes the notes and turns them into audio. Each track loads only when it's needed." },
          ],
        },
        { type: "h", text: "An AI coach, in my version only" },
        { type: "p", text: "I keep a private version for my own practice. In it, Claude scores typed answers and explains what worked and what to change. The public version doesn't have this coach, so players score themselves." },
        { type: "h", text: "Two builds, one codebase" },
        { type: "p", text: "Both versions come from the same source code. The public build, the copy made for this site, takes out my personal practice material and turns off the coach. A safety check stops the build if it finds any term on a private list." },
        { type: "h", text: "Testing" },
        { type: "p", text: "Scripts play the game in an automated Chrome browser and record any errors. That catches what's broken, but not what's confusing or no fun, so I played it myself to judge the feel, the clarity, and the controls." },
      ],
    },
    {
      id: "feedback",
      title: "How feedback changed it",
      blocks: [
        { type: "p", text: "Playing each version showed me what to fix next." },
        {
          type: "list",
          items: [
            { label: "From a flat game to a 3D world", text: "It began as a flat, 2D game about making decisions. I wanted it to feel like a real video game, so it became a 3D city, and later the island you see now." },
            { label: "Lessons before battles", text: "It was testing me on ideas before teaching them. Now the lesson always comes first." },
            { label: "One story with a clear goal", text: "Questions felt random without context. Now every question belongs to the same launch." },
            { label: "Clearer writing and new characters", text: "The game assumed too much, and it looked off. Now it's written in full sentences, with new characters and music. The lessons were also compared with published sources, though a few sources support only part of an idea." },
            { label: "Easier controls", text: "Flying got simpler, the camera now turns all the way around, and the controls are shown on screen." },
            { label: "A new look and new ways to practice", text: "It looked cheap and only tested me one way. The sixth version has a new look, nine skill games, and a page that shows whether I'm learning." },
          ],
        },
      ],
    },
    {
      id: "tradeoffs",
      title: "Tradeoffs",
      blocks: [
        {
          type: "list",
          items: [
            { label: "No accounts", text: "Progress saves in your own browser, so there's nothing to sign up for. The cost is that it doesn't follow you to another device." },
            { label: "No public AI coach", text: "It would need a server and would cost money for every answer. Players score themselves instead." },
            { label: "A browser game, not a download", text: "Anyone can play from a link. The graphics can't match a console game." },
          ],
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned",
      blocks: [
        {
          type: "list",
          items: [
            { label: "Teach before you test", text: "A challenge is only fun once you've been given what you need to meet it. That's why every lesson now comes before its battle." },
            { label: "Context makes questions stick", text: "A question works better when it belongs to a story and you know what you're trying to achieve." },
          ],
        },
        { type: "note", text: "The Drop is new, so there are no results from other players yet. These lessons come from my own testing." },
      ],
    },
    {
      id: "next",
      title: "What's next",
      blocks: [
        {
          type: "list",
          items: [
            { text: "Watch new players try it, see where they get stuck, and fix that first" },
            { text: "Add harder levels for people who finish" },
          ],
        },
      ],
    },
  ],
};
