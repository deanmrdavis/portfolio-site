# dean-davis.com: Project Instructions

Read this first in every session that touches the portfolio site.

## Mission
Replace the Squarespace site at dean-davis.com (~$300+/yr) with a self-hosted site Dean owns, that costs ~$0/yr to host, looks better than the original, and doubles as a technical artifact for his PM job search.

## Who it's for
- **Primary audience:** hiring managers and recruiters for **Product Manager and Program Manager roles at B2C / consumer companies** (dream company: Nike).
- Dean is a marketing ops and analytics leader (since 2016, B2B) pivoting into product. The site must make that pivot read as an advantage: real shipped products, real outcomes, consumer instincts.
- The old site was positioned for B2B revenue tooling. **Current positioning is consumer product.** B2B case studies stay (they are real, shipped, and have strong results) but are framed as proof of product skill, not as the target market.

## Non-negotiables
1. **No em dashes** anywhere in site copy or in responses to Dean. Use commas, periods, colons, or parentheses.
2. **Never invent facts, metrics, employers, or results.** Copy comes from Dean's existing site or from Dean directly. Mock/simulated results (Tandem) must stay labeled as mock.
3. Keep every page from the original site reachable, and keep the same URL paths (`/about`, `/projects`, `/tandem`, `/calendarcloud`, `/smartplanner`, `/visionpro`, `/contact`) so existing links and resume links keep working. `/projects-1` redirects to `/certifications`.
4. No dependency on Squarespace after cutover: all images live in `/public/images`.
5. Hosting must stay free-tier (Netlify). Only recurring cost is the domain.
6. Give Dean one clear recommendation with reasoning, not a menu of options.

## Stack (decided)
- **Next.js (App Router) + TypeScript + Tailwind CSS**, `output: "export"` (fully static).
- **Hosting:** Netlify free tier (Dean already uses Netlify for the Zellerfeld app). Deploys automatically from GitHub (`deanmrdavis/portfolio-site`, public) on every push to `main`.
- **Contact form:** Netlify Forms (free, 100 submissions/mo), notifications to Dean's email.
- **Content:** typed data in `src/content/*.ts`. Edit copy there, not inside components.
- **Domain:** dean-davis.com, registered at Cloudflare Registrar (transferred from Squarespace 2026-11-18, ~$11/yr at cost, expires 2028-03-30, auto-renew on). DNS on Cloudflare (same account as nickreturns.com). Nothing remains at Squarespace.

## Design direction (set by Dean, 2026-11-12)
The site should read as **elegant and product-minded, in the spirit of Apple, Nike, Google, and Kith.**
- Monochrome: white `#ffffff`, soft gray tiles `#f5f5f7`, ink `#1d1d1f`, secondary text `#6e6e73`, hairlines `#d2d2d7`. No colored accent; the product screenshots carry the color.
- One typeface: Geist (Swiss neo-grotesk), semibold headlines with tight tracking (-0.035em). No condensed or novelty type.
- Projects are presented like products: large rounded gray tiles (28px radius), centered copy, black pill buttons, screenshot rising from the bottom edge.
- Case studies are product pages: centered title and tagline, hero screenshot tile, "at a glance" spec strip, calm reading column (~66ch) with a sticky section nav.
- Restrained sizes: page titles max ~4.5rem, section headings ~2.25rem. Clean grid alignment, no zig-zag rows, generous whitespace.
- Homepage headline states plainly who Dean is ("Product manager with a decade of building tools people rely on."). No casual hooks.
- Be honest about experience: shipped B2B work is Calendar Cloud and Smart Planner. Dean's first launched consumer product is Nick (nickreturns.com), in beta with a small first group of testers since 2026-11-16: no outcome metrics yet, and the page must say so plainly rather than imply traction. Other consumer work is concepts and prototypes (Project Ed, Tandem).
- Motion: one subtle hero settle on load; respect reduced motion.

## Site map
| Path | Content |
|---|---|
| `/` | Hero, Selected work (4 featured tiles: Nick, Calendar Cloud, Smart Planner, Project Ed; set in `featuredProjects` in `src/content/projects.ts`) + See all projects, Product concepts: fixed-size teaser (two newest published concept tiles, centered single tile until there are two; from 3+ companies an "Also pitched:" line linking the other companies to their `/concepts` sections; button "See all N concepts" once there are 3+), The Drop feature (one wide tile, `GameFeature.tsx`, copy in `home.game` in `src/content/site.ts`), How I work |
| `/about` | My Story + photo |
| `/projects` | All projects grid |
| `/visionpro` | Apple Vision Pro: Project Ed (Gamma deck + Google Doc embeds) |
| `/tandem` | Tandem case study (mock KPIs labeled) |
| `/calendarcloud` | Calendar Cloud case study + walkthrough video |
| `/smartplanner` | Smart Planner case study + walkthrough video |
| `/nick` | Nick case study (beta, no outcome metrics yet); first on the homepage and /projects |
| `/the-drop` | The Drop: A Product Launch Game. Case study plus the playable game in a click-to-play window (phones open it in a new tab). Copy in `src/content/thedrop.ts`; game files in `public/games/the-drop/` |
| `/concepts` | Product Concepts index, grouped by company (`company` field): newest company first, newest concept first within it, heading plus "N concepts · Month Year". Company jump chips appear at 3+ companies. Concept URLs stay `/concepts/<slug>` |
| `/concepts/<slug>` | One concept: one-pager hero (focus toggle when there are several), sample data strip, problem, what the company has, Now/Next/Later roadmap, what I wouldn't build, why they should care, sources, LinkedIn post links, then "More from <company>" (other published concepts from that company) or an "All product concepts" card. Content in `src/content/concepts.ts` |
| `/certifications` | 7 certificates (old URL `/projects-1` redirects) |
| `/contact` | Netlify form + email + LinkedIn |

## Cutover plan (do in order, never skip step 4)
1. Build and deploy to a Netlify preview URL.
2. Dean reviews; iterate.
3. Point DNS: in Squarespace Domains, ALIAS `@` to apex-loadbalancer.netlify.com and CNAME `www` to `dean-davis-portfolio.netlify.app` (done 2026-11-12).
4. Verify dean-davis.com serves the new site over HTTPS on every page.
5. Cancel the Squarespace **website** subscription only. Keep the domain.
6. Transfer the domain to Cloudflare Registrar (~$11/yr at cost): done 2026-11-18.

## Adding a new concept
Concept packages come from Dean's LinkedIn system, in `~/Documents/Claude/Projects/Dean-LinkedIn-System/portfolio-handoff/concepts/<slug>/` (`concept.json` plus one `onepager-<focus>.png` per focus version, 2160x2700). When Dean says "add the new concept":

1. **Read** `portfolio-handoff/concepts/<slug>/concept.json`. It is the only source of copy. Use its wording exactly, add no facts, keep the disclaimer and the sample data note as given. If a field is missing, leave it out (every section on the page is optional).
2. **Add it to `src/content/concepts.ts`**: copy the fields into a new entry in `all` (order doesn't matter, the list sorts newest first by `postedOn`). For each `onePagers` item, keep `focus`, `file` and `alt`, and add `image`, `full` and `og` paths under `/images/concepts/<slug>/`.
3. **Convert and copy the images** into `public/images/concepts/<slug>/`, one set per PNG (`<name>` is the PNG name without `.png`):
   - `<name>.webp`: 1280px wide, quality 85 (tiles and hero)
   - `<name>-full.webp`: original size, quality 90 (click-to-open view)
   - `og-<focus>.jpg`: top 1200x630 crop at full width, quality 88 (link previews)
   ```python
   from PIL import Image
   im = Image.open(src).convert("RGB"); w, h = im.size
   im.resize((1280, round(h * 1280 / w)), Image.LANCZOS).save(f"{out}/{name}.webp", "WEBP", quality=85, method=6)
   im.save(f"{out}/{name}-full.webp", "WEBP", quality=90, method=6)
   im.crop((0, 0, w, round(w * 630 / 1200))).resize((1200, 630), Image.LANCZOS).save(f"{out}/og-{focus}.jpg", "JPEG", quality=88, optimize=True)
   ```
   - **Replacing a one-pager** that's already on the site (same file name, new image): `/images/*` is cached for a year, so add or bump `?v=N` on that concept's `image`, `full` and `og` paths in `concepts.ts`, or browsers keep showing the old one.
4. **New focus version of an existing concept** (same slug, new PNG): convert the new PNG as above and add it to that concept's `onePagers` only (plus any new `linkedinPosts` entry the package added). The first item in `onePagers` is the tile cover and OG image; append new focuses after it. Two or more focuses turn on the toggle automatically.
5. **Check**: `npm run build` passes; no em dashes in the new copy; every claim on the page appears in `concept.json`.
6. **Commit and push** to `main`, then add a dated line to the status log below.

**Unposted concepts (`draft: true`).** When a package has no `postedOn` (the LinkedIn post hasn't gone out), add the entry with `draft: true`. The page is built at `/concepts/<slug>` (reachable by URL, `noindex`) but stays off `/concepts` and the homepage. When Dean sends the post date: set `postedOn`, add the post to `linkedinPosts`, remove `draft`, push.

**Optional fields.** `howItWorks`, `userValue`, `businessImpact`, `whyItWorks`, `toSolve`, `exampleNote`, `roadmap[].mockup` (prototype screen description, never visible body copy) and `taglineIdea` (not rendered) render only when present. With `userValue` or `businessImpact`, the page shows Problem / User value / Business impact as three columns near the top. A four-phase roadmap lays out two by two.

**Prototype presentation (since 2026-12-16).** Every prototype uses `PrototypeStage.tsx`: tabs above, the phone on the left, a step list on the right (caption plus one note per screen, click to jump), real app anatomy inside the phone (`StatusBar` with a Sample label, `HomeIndicator`), abstract art instead of real posters or photos, and rem units inside the phone so `PhoneFit` can scale it. New prototypes should follow this, not the old story-slide style.

**Optional prototype.** A concept can show a tap-through, story-style prototype (in a phone frame) in place of the sample data strip by setting `prototype: "recap-story"` on its entry in `concepts.ts`. It is built only from the concept's `title`, `tagline` and `sampleData`, so it needs no new copy. This is a site-only flag, not part of `concept.json`. Use it for the concepts Dean is proudest of, not every week, and only when Dean asks for it. Components: `ConceptPrototype.tsx` (wrapper), `RecapPrototype.tsx` (Now). A second style, `prototype: "learn-story"` (`LearnPrototype.tsx`), shows one interactive screen per roadmap feature with numbered tabs; its sample content is in `src/content/prototypes.ts` (`netflixLearn`).

Later roadmap phases can get their own screens as Next / Later tabs above the phone (Netflix Recap has Community and Play: `CommunityPrototype.tsx`, `PlayPrototype.tsx`). Their sample content lives in `src/content/prototypes.ts` and is wired up per slug in `ConceptPrototype.tsx`. That content goes beyond `concept.json`, so draft it, label it as sample on screen, get Dean's approval on a preview before it goes live, and ask Dean to mirror it into the concept's `concept.json` in the LinkedIn system.

## Status log
Append a dated line here whenever a milestone lands.
- 2026-12-25: Button rule (Dean found one black button among outlined ones confusing): `btn-primary` (black) only for the one main action on a page (homepage hero, Play the game, a case study's first link, Try the prototype, Send message). Equal choices, tiles, About and the footer are all `btn-secondary`. Tabs use `.picker` / `.picker-on` (white on a gray track), so black never means "selected". About links to both Projects and Concepts.
- 2026-12-25: Bigger tiles (Dean found them too small): browsing pages, header and footer use `max-w-site` (84rem, `--container-site` in `globals.css`); case studies stay at 6xl. Project tiles are 16:9 with clean 16:9 `tileImage` crops. If a tile image is replaced, bump its `?v=N` (images are cached for a year).
- 2026-12-25: The Drop's pictures all fill one column width; bosses and skill games switch in one large frame (`imageTabs` block, `ImageTabs.tsx`). Blocks take `wide` on pages with a game.
- 2026-12-25: `/projects` changed from one column of large tiles to the homepage's two-across grid (Dean found six stacked tiles ugly). Tiles are 2:1, aligned left, and use `tileImage` (clean `-tile.webp` crops) when the main image has its own margins or shadow. Homepage order is now Selected work, Product concepts, The Drop, How I work, with a "New: Play The Drop" line under the hero buttons (`home.game.heroLink`).
- 2026-12-25: The Drop added at `/the-drop` (version 6 of the game), approved by Dean. Named "The Drop: A Product Launch Game" on the site so visitors know what it is; the game's own art still says The Drop. Its own homepage section between Selected work and Product concepts, and fourth on `/projects`. New: `GamePlayer.tsx` (click-to-play window, full screen, close; nothing from the game loads until a click; other pages link with `/the-drop#play`), `GameFeature.tsx`, `game` field on projects, `loop` block (process diagram), three-across galleries. Static files only, no server.
- 2026-12-18: Uber DD LinkedIn post live; added to `linkedinPosts` ("Read the LinkedIn post" button on the concept page).
- 2026-12-18: Uber DD added at `/concepts/uber-dd` as a published concept (`postedOn` 2026-12-18, LinkedIn post link still to add), now the newest tile on `/concepts` and the homepage, next to Uber Events. New optional fields: `onePagers[].pages` (two-page one-pager: page 1 is the hero, the full-size view stacks both, "Go to page 2" link), `gap` (bold line with a left rule under the tagline), `builtOn` and `whoItsFor` (lines under How it works), `businessProblem` (turns the top block into four 2x2 panels: user problem, business problem, value For riders / For <company>, and `proof`), `proof` (inverted panel with three big numbers), `measure` (with it, the page ends full width like page 2 of the one-pager: bold-lead Why line, then solve / wouldn't build / How I'd measure it as three columns, then sources, no side nav). New `uber-dd-story` prototype (`UberDDPrototype.tsx`) on PrototypeStage, same anatomy as Uber Events: four tabs (Tonight with five screens, Plan it sober, Photos both ways, Robotaxi to the job); roadmap "Example screens" map onto prototype steps via `screenSteps`. Walked through as a user the same day: the two status screens (on the way, driving home) are one tap-to-continue button so the in-phone flow never dead-ends, Done returns to the start, the UberX / My car switch is shown but not operated (the prototype follows My car only), and the time chips take arrow keys. Draft sample text in `src/content/prototypes.ts` (`uberDD`) awaiting Dean's review. Checked: build, 1440 and 390x664, every tab and screen, no horizontal scroll, no console errors, no em dashes; Recap and Netflix & Learn rendered HTML identical; Uber Events identical except its "More from Uber" now shows Uber DD.
- 2026-12-16: Netflix & Learn and Netflix Recap prototypes redesigned on the shared `PrototypeStage.tsx` (tabs, phone, step list beside it; also `StatusBar` and `HomeIndicator`), which Uber Events now uses too. Learn: portrait player with tappable switched words and a word sheet (Ep 2, 9, 20), warm-up quiz with real answer states, a Ready label and title-page nudge into Spanish-only subtitles, household week plus badges. Recap (`RecapSuitePrototype.tsx`, replacing RecapPrototype, CommunityPrototype and PlayPrototype): five designed story cards with small charts from the sample numbers and a share card, an episode list whose rooms unlock as you watch plus a room and opt-in taste matching, and the quiz with a result card. Abstract art instead of real posters or stills. Story words still come from concept.json sampleData; Community and Play keep the copy approved 2026-12-08. Checked: every tab and screen at 4 viewports and 3 text sizes, no overflow, no console errors, keyboard tabs.
- 2026-12-16: Uber Events prototype redesigned to a professional bar (Dean felt the first prototypes were corny): real app anatomy (status bar with a Sample label, home indicator, map with bottom sheets, back buttons, sticky actions), abstract generated event art, made-up street-grid maps, and a design-review layout with a step list beside the phone (caption plus one note per screen, click to jump). Same three tabs and crew/solo branches. This is the pattern for redesigning Netflix & Learn and Recap next.
- 2026-12-16: Fixed prototype text spilling out of the phone (Dean saw it on a Windows PC). Cause: the frame width was in px while everything inside was in rem, so browsers set to larger text (common on Windows) and the 250px short-screen size overflowed; "The Finisher" also overflowed at any size. Now every phone is laid out at one design size (17.5rem) and `PhoneFit` in `Phone.tsx` scales it to its slot, so proportions hold at any screen and text size. Long single-word Recap values step down to 2.6rem. Checked: 3 prototypes x every tab x 4 viewports x 3 root font sizes, no overflow.
- 2026-12-15: Uber Events LinkedIn post live; added to `linkedinPosts` ("Read the LinkedIn post" button on the concept page).
- 2026-12-15: Uber Events published at Dean's request (draft removed, `postedOn` 2026-12-15) as the LinkedIn post goes out: now the newest concept on `/concepts` and the homepage. LinkedIn post link still to add.
- 2026-12-14: Uber Events roadmap fix at Dean's request: when roadmap cards use `for` or `screens`, the roadmap and After launch render full width under the prototype (outside the side-nav column), and `screens` show at the bottom of each card under "Example screens" as links that open that tab and screen in the prototype (`ScreenLinks.tsx`, `concept-prototype:show` event). Recap and Netflix & Learn unchanged.
- 2026-12-14: Uber Events added at `/concepts/uber-events` as a draft (postedOn null; goes live when Dean sends the Dec 15 post date and link, then becomes the newest tile). New optional fields: `audiences` ("Who it's for" row; `filledAudience` is a site-only flag for the filled pill), `roadmapIntro`, `roadmap[].for` / `highlight` / `screens` (numbered caption strip, mockup text as screen-reader text only), `afterLaunch`, and `onePagers[].pdf` ("Download the one-pager (PDF)"). New `uber-events-story` prototype (`UberEventsPrototype.tsx`): three tabs following Leo's jam session (Rider: find it, Host: post it, Rider: get there together, with crew and solo branches); draft sample text in `src/content/prototypes.ts` (`uberEvents`) awaiting Dean's review. Recap, Netflix & Learn, `/concepts` and the homepage verified byte-identical in rendered HTML.
- 2026-12-10: Netflix & Learn posted on LinkedIn. Synced from its updated package: `postedOn` 2026-12-10, "Read the LinkedIn post" link, duplicate Carpenter & Pan source removed.
- 2026-12-09: Netflix & Learn Phase 1 prototype smoothed: stops fade through (old line out, then new line in, never overlapping) instead of hard cuts; playback bar under the player; Replay resets the words-known counter to 3 instead of counting down; Episode 20 line underlines each switched word, not the whole line.
- 2026-12-09: Netflix & Learn published at Dean's request (draft removed, `postedOn` 2026-12-09, ahead of the LinkedIn post): now the newest concept on `/concepts` and the homepage, next to Recap.
- 2026-12-09: Shipped together: Netflix & Learn (hidden draft), company-grouped `/concepts`, "More from <company>", and the scalable homepage teaser (count on the button, "Also pitched" company line from 3+ companies). Teaser tested with 7 placeholder concepts across 4 companies, not committed.
- 2026-12-09: `/concepts` grouped by company (helpers `conceptsByCompany`, `moreFromCompany` in `concepts.ts`); concept pages end with "More from <company>". Tiles inside a company section drop the repeated company line. Homepage unchanged (two newest). Tested with placeholder Nike and Spotify concepts that were not committed.
- 2026-12-09: Netflix & Learn one-pager replaced with Dean's Phase 1-4 version (concept.json now also says Phase 1-4); image paths versioned `?v=2` to get past the one-year image cache.
- 2026-12-09: Netflix & Learn added at `/concepts/netflix-and-learn` as a draft (no post date yet): new optional content fields, three-column Problem / User value / Business impact block, 2x2 roadmap, and a four-screen `learn-story` prototype (switching subtitles, pre-episode quiz, ready nudge, NetFLEXERS leaderboard). Hidden from `/concepts` and the homepage, noindex, until it posts. Recap page verified unchanged.
- 2026-12-09: Homepage Product concepts section now mirrors Selected work: centered heading and line, the two newest concept tiles (one centered tile until a second company concept exists), "See all concepts" centered below. Previously a split layout whose button came before the tile on phones.
- 2026-12-09: Fixed the concept prototype phone rendering tiny on real phones. Its height-fit sizing (meant for desktop) shrank it to ~170px wide in mobile Safari, where toolbars leave a short viewport. Phones now get a fixed `min(300px, 82vw)` width; the height-fit applies from `md` up only. Test mobile at a real Safari viewport (e.g. 390x664), not 390x844.
- 2026-12-08: Homepage Selected work trimmed to 4 tiles (even two-column grid, no lone last tile before the concepts teaser) with a "See all projects" button. Tandem stays on `/projects`.
- 2026-12-08: Netflix Recap prototype gains Now / Next / Later tabs: Community (spoiler-safe episode rooms plus opt-in taste matching) and Play ("which Wednesday character are you" quiz with a share card). Sample content in `src/content/prototypes.ts`, approved by Dean on the preview.
- 2026-12-08: Netflix Recap gets a tap-through prototype ("Try the prototype" on `/concepts/netflix-recap`), built from its sample data, replacing the sample data strip there. Opt-in per concept via `prototype: "recap-story"`. (A site-wide page-transition animation was also previewed the same day and rejected by Dean: not smooth enough, no clear value. Don't revisit unless he asks.)
- 2026-12-08: Dean's Mac folder `Portfolio Website/site` replaced with a git clone of GitHub `main` (the old Nov 12 snapshot moved to `_to_delete/site-old-2026-11-12`). Sync rule added under "Keeping Dean's Mac copy in sync".
- 2026-12-08: Product Concepts section launched. `/concepts` index and `/concepts/netflix-recap` (first weekly concept, posted 2026-12-08), content in `src/content/concepts.ts` from the LinkedIn system's concept package. "Concepts" added to the header nav (between Projects and About) and footer; homepage teaser (latest concept tile plus link to all) sits under Selected work. Per-concept OG image is a 1200x630 crop of the one-pager. Also fixed: Projects nav item now shows as active on `/nick`.
- 2026-11-18: Domain transfer COMPLETE. Registry (RDAP) shows registrar Cloudflare, Inc., status clientTransferProhibited (locked), expiry 2028-03-30. dean-davis.com still serves over HTTPS. Remaining: Dean confirms auto-renew in Cloudflare Registrations and that Squarespace Billing shows nothing active.
- 2026-11-16: Project order set to Nick, Calendar Cloud, Smart Planner, Project Ed, Tandem (shipped work ahead of concepts).
- 2026-11-16: Nick (the returns tracker) added as the first project at `/nick`, content in `src/content/nick.ts`. Tiles take an optional `tileLabel`; Nick's reads "Consumer beta". Homepage and /projects intros now mention the first launched consumer product.
- 2026-11-12: Domain transfer to Cloudflare Registrar submitted and paid ($11.17, order 42618b76). Status: in progress. Up to 7 days, faster if Dean approves the release email from Squarespace. Once complete, confirm auto-renew is on in Cloudflare and that dean-davis.com still loads.
- 2026-11-12: DNS moved to Cloudflare (Free plan, account already had nickreturns.com). Nameservers conrad/natasha.ns.cloudflare.com. Records: CNAME @ -> apex-loadbalancer.netlify.com, CNAME www -> dean-davis-portfolio.netlify.app, both DNS only (gray cloud). Registration still at Squarespace; transfer pending Dean unlocking the domain and paying at Cloudflare.
- 2026-11-12: Dean cancelled the Squarespace website plan. Only the domain remains at Squarespace.
- 2026-11-12: GitHub repo deanmrdavis/portfolio-site created (public) and linked to Netlify; pushes to main auto-deploy.
- 2026-11-12: LAUNCHED. dean-davis.com now served by Netlify over HTTPS (Let's Encrypt). Squarespace DNS: Squarespace Defaults preset deleted; custom ALIAS @ -> apex-loadbalancer.netlify.com and CNAME www -> dean-davis-portfolio.netlify.app. www redirects to apex. Form email alerts to Dean on. Netlify badge turned off. About page is a single text column (photo only on homepage).
- 2026-11-12: Content and images extracted from Squarespace. Project instructions written.
- 2026-11-12: v1 built and deployed to Netlify. Site `dean-davis-portfolio` (id 2a067d48-35dd-4403-9f88-cd17064bf38f), preview at https://dean-davis-portfolio.netlify.app. Netlify Forms enabled, `contact` form verified. Not yet on the custom domain.
- 2026-11-12: v2 (later restyled as v3): cleaner homepage (aligned hero, plain headline, project grid), smaller type scale, Zellerfeld moved to drafts, Calendar Cloud and Smart Planner walkthrough videos added (pulled from the Squarespace CDN, re-encoded, self-hosted in `/public/videos`).
- 2026-11-12: v5: Project Ed alpha prototype video embedded (downloaded from Dean's Drive, re-encoded, self-hosted). Case study headers get a "Watch the demo" button when a page has a video.
- 2026-11-12: v4: honest homepage intro; Project Ed rebuilt as a full case study from Dean's product doc (content in `src/content/visionpro.ts`), matching the other projects.
- 2026-11-12: v3: full restyle to the Apple/Nike/Google/Kith direction above.

## Open items
- The Drop: add the LinkedIn video to `/the-drop`, near the top under the game, when Dean sends it.
- The Drop: only ever copy the PUBLIC build into `public/games/the-drop/`. Keep two site-side edits when the game is updated: the `<base href="/games/the-drop/">` tag in `index.html`, and the last two `.ctl.shut` rules in `quest.css` (readable "Show controls" button), unless the new build already has them.
- Uber DD: approve the draft prototype text in `src/content/prototypes.ts` (`uberDD`: tab names, step notes, Tonight screens 2, 4 and 5, the "DD at 11:00 PM" confirmation, Done/Trip shared labels), then mirror it into its `concept.json`.
- Uber Events: draft prototype text in `src/content/prototypes.ts` (`uberEvents`: tab names, per-screen notes, Sample label, Title/When/Price/Category labels, Movies/Music chips, "Where"/"Likes" labels, Done, "booked" confirmations) to approve, then mirror into its `concept.json`.
- Approve the redesign drafts in `src/content/prototypes.ts` (Netflix & Learn `steps` and `labels`; Recap `netflixRecapStage` steps, labels and chart shapes), then mirror them into each concept.json.
- Netflix & Learn: Draft prototype sample content (word meanings, quiz questions 2 and 3, leaderboard reset countdown, locked "100 words" badge) to mirror into its `concept.json` once approved.
- Mirror the Community and Play sample content from `src/content/prototypes.ts` into Netflix Recap's `concept.json` in the LinkedIn system (Dean, ideally with the Dec 11 Community post), so all three sources match.
- Zellerfeld: pulled from the site at Dean's request (2026-11-12) because it isn't fully built. Content kept in `src/content/drafts.ts`; revisit later.
- Dean to confirm: Cloudflare Registrations shows auto-renew on for dean-davis.com, and Squarespace Billing has no active subscriptions (then optionally close the Squarespace account).

## How to deploy changes
Edit content in `src/content/`, commit, and push to `main`; Netlify rebuilds and publishes in about a minute. Local preview: `npm install && npm run dev`.

## Keeping Dean's Mac copy in sync
GitHub (`deanmrdavis/portfolio-site`, branch `main`) is the source of truth. Dean's Mac copy at `~/Documents/Claude/Projects/Portfolio Website/site` is a git clone of it (set up 2026-12-08).
- **Start of every session:** if working in the Mac folder, run `git pull` there first. If working in a cloud clone, clone fresh from GitHub.
- **End of every session that pushes to `main`:** run `git pull` in the Mac folder so it matches what's live. Git there needs delete permission for the `Portfolio Website` folder; ask for it once per session.
- Never copy files into the Mac folder by hand, and never edit it without committing and pushing, or the two copies drift apart again.

