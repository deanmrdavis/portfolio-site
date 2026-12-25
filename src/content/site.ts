export const site = {
  name: "Dean Davis",
  url: "https://www.dean-davis.com",
  email: "dean.mr.davis@gmail.com",
  linkedin: "https://www.linkedin.com/in/dean-davis-58002469",
  description:
    "Dean Davis is a Bay Area product manager with a decade of building tools people rely on, now moving into consumer products.",
};

export const home = {
  headline: "Product manager with a decade of building tools people rely on.",
  intro:
    "For nearly ten years I worked in marketing operations at B2B software companies, where the everyday pain points of the marketers I supported kept turning into products. I scoped, designed, and rolled out platforms that teams ran their work on, and that were later sold to outside customers. Now I'm moving into consumer products, to build the kind of things I and the people I love use every day.",
  belief:
    "I believe the foundation of great products is trust. By listening to people and solving their real pain points, I build things that meet their needs and turn them into advocates.",
  // The playable project: a line under the hero buttons, and a section after Product concepts.
  game: {
    heroLink: "Play The Drop, a product launch game",
    label: "Play something I made",
    title: "The Drop: A Product Launch Game",
    text: "Run a sneaker launch, and learn how product, program, and project managers work as you play.",
  },
};

export const about = {
  heading: "My story",
  paragraphs: [
    "My fascination with products started pretty early. I was the kid debating with friends about whether PlayStation or Xbox was better, comparing Androids and iPhones, testing headphones at Best Buy to see which sounded best, or arguing over which basketball shoe brand was superior. I loved figuring out what made one product better than another, what could be improved, and what I'd do differently. Sometimes my ideas were a little unconventional or completely out there, but I was always thinking about how things could be better.",
    "That curiosity has stuck with me. I've always been drawn to products that make an impact on people's everyday lives, and I love the idea of being part of the process that brings those products to life. That's ultimately what draws me to product management.",
    "I started my academic journey at the University of Oregon as a pre-med student. At the time, I knew I wanted to do something that helped people. While my path eventually took me away from medicine, that motivation never really changed. I found my way into the tech industry in Silicon Valley, where I saw an opportunity to make an impact in a different way: by helping build technology and products that improve people's lives.",
    "Over the past decade, I've worked in marketing operations and analytics, focused on making marketers' lives easier. A lot of my work involved finding ways to eliminate manual processes, automate repetitive tasks, surface better insights, and build systems that allowed people to spend more time doing the work that mattered. Along the way, I partnered with different teams, worked through complex problems, helped shape roadmaps, and turned ideas into solutions. Without necessarily realizing it at the time, I was developing many of the skills that would eventually lead me to product management.",
    "But what really pushed me toward product was seeing how people reacted when something I built finally worked the way they needed it to. Watching someone light up because a frustrating part of their day just got a little easier was incredibly rewarding. It made me realize I wanted to be closer to the decisions, ideas, and problem-solving that go into building the actual product. I wanted to be on the side of the table where the thing gets built.",
    "Today, I'm focused on making that transition into product management, particularly at consumer companies. I want to help build products that people genuinely connect with, find useful, and get excited about. In a lot of ways, it's a continuation of what I've been doing since I was a kid: obsessing over products, thinking about how they could be better, and imagining what's possible.",
    "Before making my way into tech, I also spent time covering Oregon Ducks football and basketball as a beat writer for [FishDuck.com](https://fishduck.com). Writing has always been a big part of how I think, process ideas, and communicate. It's something I've carried with me throughout my career, and it's why I still enjoy sharing my thoughts and perspectives on LinkedIn.",
  ],
};

export const certifications: { group: string; items: { name: string; issuer: string; image: string }[] }[] = [
  {
    group: "Project management",
    items: [
      { name: "Asana Foundations", issuer: "Asana", image: "/images/cert-asana-foundations.webp" },
      { name: "Asana Workflow Specialist", issuer: "Asana", image: "/images/cert-asana-workflow.webp" },
      { name: "Google Project Management", issuer: "Google, via Coursera", image: "/images/cert-google-pm.webp" },
    ],
  },
  {
    group: "Analytics",
    items: [
      { name: "Business Statistics and Analysis", issuer: "Rice University, via Coursera", image: "/images/cert-rice-stats.webp" },
      { name: "Google Data Analytics", issuer: "Google, via Coursera", image: "/images/cert-google-data.webp" },
      { name: "The Complete SQL Bootcamp", issuer: "Udemy", image: "/images/cert-udemy-sql.webp" },
      { name: "Connect and Transform Data", issuer: "Tableau", image: "/images/cert-tableau.webp" },
    ],
  },
];

export const contact = {
  heading: "Let's build something great together.",
  intro:
    "If you're interested in working together, send a note below and I'll get back to you soon. You can also reach me directly by email or on LinkedIn.",
};
