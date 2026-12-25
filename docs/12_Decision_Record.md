---
Document Version: 1.0
Status: Living document
Purpose: Record meaningful decisions made about the 3G'sO platform, with the reasoning behind them.
Last Updated: 2026-12-25
---

# Decision Record

A log of decisions that shaped the platform. Each entry states what was decided, why, and what would justify revisiting it.

This exists so that a decision is made once. When a document and this record disagree, this record is the history and the document is the current state — both should be corrected together.

**Add an entry when:** the stack changes, a dependency or service is added, a design token or breakpoint is added, a route or destination is added, a deferred item is activated, or a recurring cost is accepted.

---

## Format

**ID · Date · Decision** — what was decided. **Why** — the reasoning. **Revisit if** — what would change it.

---

## 2026-08-12 — Foundation

**D-001 · Stack: Astro + TypeScript, static output**
The platform is content-first and largely static; its quality bar is typography, reading experience and load speed. Astro ships zero JavaScript by default, treats Markdown as a typed first-class source, and produces a plain static directory hostable anywhere for nothing. A general-purpose application framework would add a client runtime and hosting model the requirements do not justify.
*Revisit if* the platform requires server-rendered or authenticated functionality that Astro adapters cannot serve.
*Amended 2026-08-13:* this entry originally specified Astro 5. The major version is now Astro 7 — see D-031. The reasoning above is version-independent and stands unchanged.

**D-002 · No UI framework**
No island in v1 earns a framework runtime. The only interactivity is small progressive enhancements. Astro allows adding a framework per component later without restructuring.
*Revisit if* a genuinely interactive feature appears.

**D-003 · Plain CSS with custom properties; no utility framework, no CSS-in-JS**
Tokens are defined once in `src/styles/tokens.css`; Astro scopes component styles natively, which removes the problem CSS frameworks exist to solve. Zero dependencies, zero build cost.
*Revisit if* the component count makes scoped styles genuinely unmanageable.

**D-004 · Content as Markdown in Astro Content Collections, validated with Zod**
Typed frontmatter means invalid content fails the build rather than reaching production — the cheapest possible quality gate, requiring no extra tooling. Content stays portable plain Markdown.
*Revisit if* content volume or non-technical editing makes a CMS worthwhile (conditions in `09_Feature_Specification.md`).

**D-005 · Three production dependencies: Astro, TypeScript, `@astrojs/sitemap`**
Every dependency is a maintenance and security surface. Three is what the platform needs.
*Revisit* per dependency, with an entry here justifying the fourth.

---

## 2026-08-12 — Information Architecture

**D-006 · Four destinations: Home, Work, Thinking, Journey — plus a persistent Connect action**
Resolves four competing taxonomies that previously existed across documents. Seven routes plus a 404, three layouts, one model.
*Revisit if* content emerges that genuinely cannot live in an existing destination. A fifth destination is a significant architectural change.

**D-007 · About is not a destination**
The personal narrative opens `/journey` and, condensed, anchors `/`. Both read from `src/data/profile.ts`, so they cannot drift apart. A standalone About page would fragment the narrative and duplicate its source.
*Revisit if* the personal narrative grows beyond what Journey can hold.
*Amended 2026-12-22 by D-056:* `/journey` opens with its own heading and lead, not with the bio of `profile.ts`, which serves the Home. There is still no `/about`.

**D-008 · Experience is not a separate section**
Jobs, education and milestones are all journey entries distinguished by a `kind` field. They are the same kind of thing — moments in an evolution — and separating them would reproduce the résumé the platform explicitly rejects.

**D-009 · Future is a thread, not a section**
Direction and ambition close `/journey` and recur as a lens in Thinking. A dedicated Future section would be a container with no content of its own.
*Amended 2026-12-22 by D-056:* the closing movement of `/journey` is Pidio and AI, what goes on today.

**D-010 · "Connect", not "Contact"**
One name for the action, the page and the footer block. Connect frames a conversation; contact frames a transaction.

**D-011 · A case study is a project written at full depth**
One canonical seven-part narrative with a `depth: 'brief' | 'full'` field, replacing two competing structures (11-section and 9-section) and the implied second page type. There is no case-study route, layout or collection.
*Revisit if* a project needs a fundamentally different structure rather than a longer one.

---

## 2026-08-12 — Design

**D-012 · Single light editorial theme; no dark mode in v1**
Dark-plus-bright-accent is the convention of the developer portfolio the platform is explicitly trying not to be. A considered light editorial surface reads as timeless, scans better for the primary audience, and puts typography in charge of the impression. Tokens are role-named, so a second theme is a change of values.
*Revisit if* the light theme proves limiting.
*Reversed 2026-08-13 by D-034:* the committed theme is dark editorial. The objection to dark-plus-*bright*-accent stands and is honoured by the replacement palette; the role-named token claim above is what made the reversal cheap.

**D-013 · Accent `#1F4B3F`**
A deep green rather than the ubiquitous blue or violet. Distinctive, restrained, and consonant with the platform's growth motif. 9.2:1 against the background — AAA at every size.
*Superseded 2026-08-13 by D-034:* the accent is `#6E97A3`, a muted blue-gray required by the dark ground. The preference for restraint over a saturated hue is unchanged; only the hue and the surface it sits on differ.

**D-014 · Fraunces (display) + IBM Plex Sans (body)**
An editorial serif creates the voice; a clear grotesque carries reading and interface text. Both open-source, both self-hosted, three files total. A licensed typeface would introduce a cost the platform does not need.
*Superseded 2026-12-09 by D-044:* the faces are Instrument Serif for display, Geist for text and Geist Mono for labels and data, in four files (D-052). Both remain open-source and self-hosted; D-015 is unchanged.

**D-015 · Fonts self-hosted, not loaded from a third-party CDN**
Removes a third-party request, its latency and its privacy implications.

**D-016 · Token scale trimmed: 8 type levels, 3 breakpoints, 3 radii, 2 elevations, no semantic colours**
The original system specified values with no consumer — four elevation levels in a system that avoids shadows, semantic colours with no feature to colour. Tokens are added when a component needs them.
*Revisit* per token, individually, when something consumes it.
*Amended 2026-12-09 by D-044 and D-052:* the eight type levels are replaced by an eight-role scale (D-052); radii are 0–4px and there are no shadows, so the larger radii and the elevations go (D-044). Breakpoints stay at three. The rule that a token exists only when something consumes it stands.

---

## 2026-08-12 — Scope

**D-017 · Thinking is built in v1, published only with two strong pieces**
The routes cost little; the content costs everything. An empty or thin Thinking section damages the platform more than its absence. If the bar is unmet, the route is not generated and the destination is omitted from navigation, with no redesign needed later.
*Amended 2026-12-23:* v1 launches without Thinking, signed by Guillermo. Its routes, index and article layout are not built in v1 and come later; only the collection's schema and the navigation entry, which stays hidden until its page exists (D-055), are in the code. Two strong pieces remain the condition to build it.

**D-018 · No contact form**
A form requires a backend, spam handling and an email service to do less than a direct email link. Settled, not deferred.
*Revisit if* a direct email link demonstrably loses contacts.

**D-019 · No analytics in v1**
No specific question currently needs measuring, and the platform's success criteria are qualitative. Avoids a service, a script and a privacy consideration for no present return.
*Revisit if* a specific question emerges. Any analytics must remain free and cookieless.

**D-020 · No automated tests or CI in v1**
v1 has no business logic, no user input and no persistence. Build-time schema validation and `astro check` catch the errors that are actually likely; the rest is visual and manual, which no test suite would cover better. A failed Cloudflare build already blocks deployment.
*Revisit if* real logic appears or a critical journey needs regression protection.

**D-021 · Directories are created when they have an occupant**
`features/`, `services/`, `types/`, `tests/`, `scripts/` and `.github/` are absent by design. Empty structure is a promise the project has not made.

---

## 2026-08-12 — Infrastructure and Cost

**D-022 · Cloudflare Pages, free tier**
A genuinely free tier with unlimited bandwidth, automatic HTTPS, branch previews, and a free path to server rendering if ever needed. Output is a static directory, so migration cost is near zero.
*Superseded 2026-08-13 by D-032:* the hosting product is Cloudflare Workers with static assets. The reasoning above is unchanged and still describes why Cloudflare was chosen.

**D-023 · No custom domain in v1; launch on `*.pages.dev`**
A domain is the only recurring cost the platform would carry, and it blocks nothing. The site URL is read from configuration, so registering one later is a config change and a DNS record.
*Revisit* whenever the brand benefit is judged worth roughly €10/year. This is the most likely first accepted cost.
*Amended 2026-08-13 by D-032:* the launch hostname is `*.workers.dev`. The decision not to register a domain in v1 is unchanged.
*Amended 2026-12-24 by D-061:* the main address is `guillermo.pidio.app`. No domain was registered for the platform: it is a subdomain of one Guillermo already had for Pidio.

**D-024 · Zero recurring cost is a constraint, not an aspiration**
Every technology decision is filtered through it. Accepting a cost requires an entry here.

**D-025 · Deploy from Phase 0**
The platform is live and building before any feature exists, so deployment is never a late-stage risk and every phase is verified against a real production build.

---

## 2026-08-12 — Content and Language

**D-026 · English only; architecture kept i18n-ready at zero cost**
No i18n framework, routing strategy or translation layer. One rule preserves the option: user-facing interface strings live in `src/data/ui.ts` rather than hardcoded in components.
*Revisit if* the audience proves ES-primary.
*Amended 2026-12-25 by D-062:* the site is also in Spanish. The strings of `src/data/` are now written in both languages, and there is still no i18n framework.

**D-027 · Real content precedes finalized templates**
One genuine project is authored end to end in Phase 2, before the templates that display it are finished in Phase 3. Content-shaped layouts designed against placeholders get rebuilt.

**D-028 · Metadata and social previews are foundational, built in Phase 1**
Most visitors arrive at a project page directly from a shared link, so how that link previews is a core requirement rather than a late optimization.

---

## 2026-08-12 — Repository

**D-029 · `3GsO-Platform` is an independent Git repository**
The project previously sat untracked inside a repository rooted at the user's home directory, whose working tree contained credentials and personal data. The documentation — the project's source of truth — was therefore unversioned, and any broad `git add` risked committing secrets.
*Status:* executed 2026-08-13. The repository root is `C:/Users/User/Proyectos/3GsO-Platform`, independent of any parent repository, with the documentation committed in `41bbfe4`.

**D-030 · Working material stays outside the repository**
Source PDFs, the CV, raw screenshots and visual references are inputs to the platform, not part of it.

---

## 2026-08-13 — Framework Version

**D-031 · Astro 7, not Astro 5**
D-001 originally pinned Astro 5, written when that was the current major. It is not: Astro 5 is out of security support, and no fix has been backported to the 5.x line. `npm audit` against a clean install reports 10 advisories on Astro 5.18.2, 5 on Astro 6.4.8 — the line still receives partial backports — and **0 on Astro 7.2.1**.

Actual production exposure on Astro 5 was near zero: seven of the eight Astro advisories require SSR, hydrated islands, view transitions or attacker-controlled input, none of which exist in a static build with no user input. The decisive argument is not present exposure but future exposure — every subsequent advisory would also go unpatched, and the View Transition advisory would activate in Phase 5.

Migration cost was near zero because the repository contained only the scaffold. The documented architecture survives intact: `src/content.config.ts`, `output: 'static'`, `astro/tsconfigs/strict`, `astro:assets` and `@astrojs/sitemap` all carry over unchanged. Three points of the v6/v7 migration touch the platform and are verified in Phase 2 when the first real content is authored: collections must declare a `glob()` loader (recorded in `08_Project_Structure.md`), Markdown is rendered by Astro's native pipeline rather than remark/rehype, and `compressHTML` now defaults to `'jsx'` whitespace handling.

*Revisit* at the next major, on the same test: whether the current line is the one receiving security fixes.

---

## 2026-08-13 — Hosting and Tooling

**D-032 · Cloudflare Workers with static assets, not Cloudflare Pages**
Supersedes the hosting mechanism in D-022 and the launch hostname in D-023. Both remain on record as history.

The platform is deployed at `https://3gso-platform.guilleggo73.workers.dev`. Cloudflare has consolidated static site hosting into Workers with static assets, and that is the product the deployment was created on.

Every property D-022 selected Cloudflare for is unchanged: a genuinely free tier, automatic HTTPS, builds triggered by a push to `main`, per-branch preview deployments, and a path to server rendering that the platform does not need. The build output is still a plain static directory, so the near-zero migration cost D-022 relied on also holds.

What changes is the hostname, and only the hostname. D-023's substance — no custom domain in v1, no recurring cost — stands exactly as written; `*.pages.dev` simply becomes `*.workers.dev`. The site URL is read from `site` in `astro.config.mjs`, so registering a domain later remains a configuration change and a DNS record.

*Revisit* together with D-023, whenever a custom domain is judged worth its cost.
*Amended 2026-12-24 by D-061:* the main address is `guillermo.pidio.app`, on the same Worker. The `*.workers.dev` address keeps answering, and branch previews stay on it.

**D-033 · `@astrojs/check` and `typescript` as development dependencies**
`10_Implementation_Roadmap.md` requires `astro check` as a script in Phase 0, and `11_Technical_Standards.md` requires it to pass before any commit is considered complete. The command does not ship with Astro: it requires `@astrojs/check`, which in turn requires `typescript`.

This does not breach D-005. That rule governs **production** dependencies — the three that reach the build output remain Astro, TypeScript and `@astrojs/sitemap`. `@astrojs/check` is tooling: it runs locally and in CI, never in the output, and adds nothing to what a visitor downloads.

It is recorded anyway, because `11_Technical_Standards.md` requires every added dependency to be recorded, and because a dependency appearing in `package.json` without a stated reason is exactly what D-005 exists to prevent. Note that `typescript` is installed as a development dependency rather than a production one; it is a compile-time tool, and D-005 counts it among the three because the platform is written in it, not because it ships.

*Revisit if* `astro check` stops being the mechanism that satisfies the type-checking requirement.

---

## 2026-08-13 — Visual Direction

**D-034 · Dark editorial theme, reversing D-012 and D-013**
Reverses the committed direction in D-012 and the accent in D-013. Both remain on record as history; the reasoning that produced them is preserved unchanged.

The light editorial direction was reviewed against an actual visual prototype rather than against its description. Seen built, the dark treatment represents the personality and positioning of 3G'sO more accurately: charcoal and warm off-white read as considered and personal where the off-white surface read as merely clean, and the platform's quiet confidence carries better on a recessive ground that lets typography advance.

**This is not a return to the aesthetic D-012 rejected.** D-012's objection was specific — dark background *plus bright accent*, the neon-on-black convention of the developer portfolio. The approved direction keeps the rejection and drops only the background: the accent is a muted blue-gray at low saturation, there is no neon, no glow, no gradient and no glassmorphism. Composition remains typography-led, whitespace remains the primary means of grouping, and colour remains emphasis rather than surface. Every visual rule in `04_Visual_System.md` survives intact; only the ground and the accent hue change.

D-012's structural claim also survives and is what made this affordable: tokens are named by role, so the reversal was a change of seven values rather than a change of code.

Approved palette, implemented in `src/styles/tokens.css`:

| Token | Value |
|---|---|
| `--color-bg` | `#1C1D1F` |
| `--color-surface` | `#23252A` |
| `--color-border` | `#3E6673` |
| `--color-text` | `#F2EEE7` |
| `--color-text-muted` | `#A6A7A4` |
| `--color-accent` | `#6E97A3` |
| `--color-accent-contrast` | `#1C1D1F` |

Two notes the palette carries with it. The accent was verified before adoption: the prototype's `#3E6673` measures 2.69:1 against the background and cannot carry links or focus rings, so `#6E97A3` — 5.32:1, the most restrained value in the family that clears AA — takes the accent role, and `#3E6673` is confined to dividers and subtle structure. That confinement is a constraint, not a preference: at 2.69:1 it sits below the 3:1 required of interface boundaries, which is acceptable for the decorative dividers v1 uses and would not be acceptable for a control. `11_Technical_Standards.md` is unchanged by this decision; its thresholds are theme-independent and the palette was chosen to meet them.

*Revisit if* the dark ground proves limiting, on the same test that produced this entry: reviewing a real build rather than a description.
*Superseded 2026-12-09 by D-044:* the dark identity was rejected on the published page, on the test this entry named. The site is light only: paper, ink, muted, rule and one signal-red accent.

---

## 2026-08-25 — Accessibility

**D-035 · The wordmarks are excluded from the 44×44px touch-target minimum**
Measured, the two wordmark links fall short on one axis only. The header wordmark is 61×37 on desktop and 54×33 at 390px; the footer wordmark is 52×32 and 49×30. Width passes everywhere; height is what misses.

The 44px bar this platform sets is the WCAG 2.5.5 figure, which is a **AAA** criterion — and 2.5.5 carries an equivalence exception: a control may be smaller when another control on the same page meets the size and performs the same function. Both wordmarks satisfy it directly. Each one sits in the same component as a Home link that measures 44×44 and points at the same destination, so the larger equivalent is never more than a few elements away.

All four measurements also clear 2.5.8, the **AA** criterion the platform is actually held to, which requires 24×24.

Forcing the 44px box would cost something real. The footer aligns its wordmark and navigation on `align-items: baseline`, a deliberate typographic alignment; a minimum height turns that row into a box-aligned one and the baseline relationship is lost. The exception buys the alignment at no accessibility cost.

*Revisit if* a wordmark stops having an equivalent Home link inside its own component, or becomes the only route to the Home page — either would remove the basis for the exception.
*Withdrawn 2026-12-09 by D-051:* the Home link this exception relied on no longer exists.

---

## 2026-08-26 — Infrastructure and Distribution

**D-036 · LinkedIn cannot fetch the platform; the preview requirement is verified with another crawler**
LinkedIn's Post Inspector returns "Unable to connect to server. Bad DNS, bad gateway, or invalid server address", and reports a redirect trail whose only entry reads "0 undefined". The result is identical for the clean URL and for a variant carrying a parameter that forces a fresh crawl. This is a connection failure rather than a metadata failure: the crawler never read the document, so it has said nothing at all about the tags.

Measured against clients that do reach the site, the tags are correct. The same URL answers 200 in a browser with caching disabled, and WhatsApp's crawler renders the full card — title, description, host and OG image. Phase 1's exit criterion in `10_Implementation_Roadmap.md` — a shared link previews correctly — is therefore met, verified with a crawler that can fetch the page rather than one that cannot.

The cause is unconfirmed. The likely explanation is Cloudflare's anti-abuse protection on `*.workers.dev` turning away LinkedIn's crawler, but confirming it would require enabling Workers Observability, which is instrumentation the platform has not justified. Registering a custom domain was considered and rejected on the same ground: D-024 fixes zero recurring cost as a constraint, and buying a domain to resolve an unconfirmed cause would be implementing against an inference.

*Revisit if* the hostname changes (D-023, as amended by D-032), or if reach on LinkedIn grows enough to justify enabling observability and confirming the cause.
*Checked again 2026-12-23:* the Post Inspector still answers "Unable to connect to server" for the production URL.
*Amended 2026-12-24 by D-061:* the Post Inspector reads the same site at `guillermo.pidio.app`, and not at `*.workers.dev`. That supports the idea that the hostname was the cause. It is evidence, not proof.
*Checked again 2026-12-25:* LinkedIn shows the image too, at `guillermo.pidio.app`. Guillermo checked it.

**D-037 · Unmatched routes serve the designed 404; SPA fallback rejected**
`wrangler.jsonc` sets `not_found_handling` to `"404-page"`. The default, `"none"`, returns an empty body — which is what production served before `9881d05`, even though Astro was generating `dist/404.html` correctly. The designed page existed the whole time and was simply never reached.

Cloudflare's alternative, the single-page application fallback, was rejected. It serves `index.html` with HTTP 200 for any unmatched route, which tells search engines that every non-existent URL is a real page, and nullifies the designed 404 that `02_Experience_Architecture.md` requires.

It is recorded here because the rejection appears nowhere in the repository: the comment in `wrangler.jsonc` explains the option chosen, not the one discarded.

*Revisit if* the platform comes to need server-rendered routes (D-001), or if the hosting mechanism changes from Cloudflare Workers with static assets (D-032) — either would change how unmatched routes are resolved.

---

## 2026-11-26 — Tooling and Working Method

**D-038 · Design and verification tools run from the terminal; their output stays out of version history**
Impeccable, Emil Kowalski's design skill, Playwright MCP and Figma MCP are used from Claude Code. None of them is a project dependency: `package.json` is unchanged by their adoption, measured against `c006522`. D-005 is untouched.

Impeccable generates `PRODUCT.md` and `.impeccable/`. Both are gitignored. They are derived and regenerable, and versioning them would create a second source of truth beside `docs/`. That has already happened once: `PRODUCT.md` described the platform as mid Phase 1 after Phase 1 had closed.

`PRODUCT.md` is never edited by hand and never cited as authority. If it disagrees with `docs/`, `docs/` wins and `PRODUCT.md` is regenerated. Figma reflects `06_Design_System.md`; it never feeds values back into it.

The visual polish skills come in when the roadmap calls for them: page work in Phase 3, refinement and motion in Phase 5.

*Revisit if* any of these tools needs to become a project dependency, or the content of `PRODUCT.md` needs to be kept in history.

**D-039 · The working method is documented in the repository; work happens on branches with preview builds**
`docs/13_Working_Method.md` owns how work is done: the three roles, the raw output rule, the MEASURED, INFERRED and UNVERIFIED labels, git hygiene, and the footguns observed in this project.

`CLAUDE.md` at the root owns nothing. It only points to where authority lives, so that Claude Code starts every session knowing which document to trust.

Work goes on branches. Cloudflare already builds every non-production branch to its own preview URL; the functional marker is checked there before the branch is merged into `main`.

Guillermo's decisions are recorded literally, with their date, in a signatures log kept outside the repository.

*Revisit if* preview builds stop being available or start to cost, or `CLAUDE.md` begins to accumulate rules of its own — it would then be a second source.

---

## 2026-11-28 — Content

**D-040 · Pidio is the project written at full depth in v1**
`05_Content_Strategy.md` requires at least one project at full depth in v1. Pidio is that project: it is the work with the most ownership, it is in a closed beta on iPhone, and its decisions are recorded with their reasoning, so the Key Decisions section can be written from sources rather than from memory.
*Revisit if* another project overtakes it in relevance.

**D-041 · Project figures are dated measurements of what was built, never usage**
Each figure carries the date it was measured and comes from a recorded query. Usage counts — ratings, users, testers — are not stated in the text while a product is in closed beta. Screenshots show the interface as it is, including any counts it displays; they are not cropped or edited to hide them. Screenshots are taken on purpose from the current build, show only photos taken by Guillermo, and show no other user's name.
*Revisit if* a product leaves closed beta.
*Amended 2026-12-09 by D-046:* photos by other users may appear with their permission, every username becomes @user and the status bar is cropped. This replaces "only photos taken by Guillermo"; the rest of this entry stands.
*Amended 2026-12-21:* two screenshots were edited, an exception to showing the interface as it is. In Fig. 4 the city above the heading was changed to Madrid at Guillermo's request, because the capture was taken in Oviedo; the map shows Madrid. In Fig. 6 another user's name became @user. *Revisit if* the map is captured again in Madrid: the new file replaces the edited one.

**D-042 · Identity copy names the employer, never the client; the public email is used only for the platform**
Identity copy names the employer and never a client. The public email is an address used only for the platform, so the personal inbox is not exposed.
*Revisit if* the employer's policy on public profiles changes.

**D-043 · "What would be done differently" is optional in Learnings**
The canonical narrative required every full-depth project to say what would be done differently. That turns a self-assessment into an obligation on a public page, read first by people evaluating Guillermo. Learnings now requires what was learned and where the work could go next; what would be done differently appears only when Guillermo chooses it for a given project. Pidio does not include it.
*Revisit if* a project's story is incomplete without it.

---

## 2026-12-09 — Visual Identity v2

**D-044 · Visual identity v2: the report**
The site reads as an editorial report: warm paper `#F3F0E8`, ink `#121212`, muted `#6E6A62`, rule `#D9D4C7`, and one accent, signal red `#C4321E`, kept for links, the reading-progress line, focus and crossed-out alternatives. Instrument Serif for display, Geist for text, Geist Mono for labels and data (uppercase, +0.04em); all three under OFL 1.1, self-hosted as Latin woff2. A 12-column grid, 1px rules, no shadows, no gradients, radii 0-4px. Light only. It replaces the dark Fraunces / IBM Plex identity in 04 and 06, which Guillermo rejected on the published page.
*Revisit if* a dark theme is wanted: it would invert the same tokens.
*Amended 2026-12-11 by D-053:* the accent also marks the emphasised word of a project title and the line drawn under it, the annotation on a cover figure (ellipse, leader line and label), the arrow in the figures band, and the line drawn through the emphasised words of the decisions heading. Each points at the page's claim or at its evidence. The accent still never fills a surface and never sets text on ink. The figures band inverts paper and ink inside one section of the project page, as this entry's revisit clause anticipated; the site stays light.
*Amended 2026-12-21:* light only, except the Home, which uses the night palette of D-054. There, the points of light have a soft halo, the one exception to no shadows and no gradients.

**D-045 · A project page is short, scannable and fixed in anatomy**
Order: a title that states the result, with the product as Fig. 1; a facts row (Role, Period, Status, Built with); figures with margin notes; decisions, each beside the alternative it ruled out, crossed out; dated figures with what is built, one learning and what comes next; a close leading to all work and to a contact line. No section numbers and no labels above headings. The narrative of 05 survives as this anatomy, not as section-by-section prose.
*Revisit if* a project cannot be told in this anatomy.
*Amended 2026-12-14:* the facts sit in the title block, as a 2 × 2 grid under the lead beside Fig. 1 (Role, Period / Status, Built with), between a 2px ink rule and a 1px rule, and no longer form a row of their own. Below 900px they come before Fig. 1. The figures become the rules it keeps: a section on paper with a heading and a lead, then each rule the product holds, stated with its reason beside the screen that shows it, with a margin note outside the phone joined to a chalk ring on the screen. Figures are numbered from Fig. 2 as before. Each rule's text opens with a label naming its rule and its figure (Rule 1 · Fig. 2 — Hundred): the one label above a heading on the page, because it ties the rule to its evidence. From 1200px the rules alternate sides and each phone starts half way down the one before it, with each text centred against the half of its phone it sits beside; below, each rule is its text and then its phone, with the note under the caption.
*Amended 2026-12-14 (R11):* from 900px Fig. 1 sits flush with the content's right edge, where the header navigation ends, so the right margin beside it mirrors the left; its label still fits beside it. Below 900px each phone, its caption and its note are centred in the single column; running text stays left-aligned. Guillermo reported both on the 67b8a77 preview: a wide empty strip right of Fig. 1 on a 1920px laptop, and phones sitting left on an iPhone.
*Amended 2026-12-15 (R12):* from 1200px each rule may have a small chalk drawing in the gap between its phone and the content edge, with a label under it: for Pidio, an empty podium with a question mark (No podium with one dish) and a camera (The photo comes first). It is centred in the gap, at most 300px wide and 24px clear on each side: below the margin note on the right, above it on the left. Below 1200px there is no gap and no drawing. Drawing and label are decorative and hidden from screen readers, because the rule's text already says it. Guillermo reviewed 67b8a77 at 1920px and found the gaps beside the staggered phones empty; he signed the drawings and both labels.
*Amended 2026-12-21:* a full-depth project may have one more section, between the decisions and where it stands: a heading and three screens, each with its figure number, a title and one sentence. For Pidio it is "Before, during and after the meal", Fig. 4 to 6. From 900px the three phones run from margin to margin; below, they stack.
*Amended 2026-12-22:* the heading of where it stands is centred, and from 900px its two texts take two equal halves of the grid. No other heading of the page moves.
*Amended 2026-12-22 by D-058:* a brief project may open with a playable test instead of a screenshot. The test, what it showed and where it stands then take the place of its prose body, and its page is centred.

**D-046 · Product screenshots: dark appearance, ink outline, no other user's name**
Screens show the product's dark appearance inside a generic phone outline drawn as a 2px ink line, never a simulated device of a real brand. The status bar is cropped. Photos by other users may appear with their permission; every username becomes @user. This replaces D-041's "only photos taken by Guillermo"; the rest of D-041 stands.
*Revisit if* a user withdraws permission: their photo leaves the page.
*Amended 2026-12-11 by D-053:* the outline is drawn in the text colour of its surface: ink on paper, paper on the figures band.
*Amended 2026-12-21:* the Home shows Pidio's light appearance; project pages keep the dark one. Fig. 4 to 6 of Pidio keep the full-screen ratio, 1170 × 2532, with the status bar covered instead of cropped. The two edited screenshots are recorded in D-041.

**D-047 · Footer: colophon everywhere, case close on project pages, live Madrid time**
Every page ends with a colophon: wordmark and full name, the four destinations, the public email, LinkedIn, GitHub and the current time in Madrid. The time is the footer's only script: a few inline lines using Intl with Europe/Madrid, no dependency, no aria-live; without JavaScript it reads "Madrid". Project pages add a close before it: a link to all work and one line inviting questions by email. Connect stays the page and the name of the action (02).
*Revisit if* the script costs more than it gives.
*Amended 2026-12-21:* the look of the colophon is replaced by D-055; its content and its clock stay.

**D-048 · Motion without a library**
CSS transitions, scroll-driven animations and the View Transitions API only. GSAP, proposed by the design research, is not added; D-005 stays at three production dependencies. Everything honours prefers-reduced-motion.
*Revisit if* a signed interaction cannot be built without it.
*Amended 2026-12-11 by D-053:* a few inline lines of JavaScript may decide when a CSS entrance starts. The motion itself stays CSS. The View Transitions API remains allowed and unused.

**D-049 · Structure kept; Now closes Journey; the CV downloads from Connect**
The four destinations in 02 stay. About is Journey's opening, Now is a short dated block at the end of Journey, and the CV is a PDF downloadable from /connect. This closes the open question on the CV. The published PDF is an output; its source stays in resources/ (D-030).
*Revisit if* Now outgrows a block.
*Amended 2026-12-21:* the CV is published at `/cv/guillermo-guzman-gonzalez-ortiz-cv.pdf`. Until the file exists, no entry and no link to it is built.
*Amended 2026-12-22 by D-056:* there is no Now block; the lines without an end on the map, and Pidio and AI at the end of the page, say what is current. The CV is published since 2026-12-22.
*Amended 2026-12-25 by D-062:* there are two PDFs, one for each language, and each page links to its own.

**D-050 · v1 content: positioning line, no availability status, two projects**
The Home leads with "I know how systems work inside, and use it to decide what is worth building." No availability line while Guillermo is employed. Work holds Pidio at full depth (D-040) and UniTogether, his bachelor's thesis, as a brief entry. The DORA work belongs to the Deloitte journey entry, told by method and scope without naming the entity (D-042). English only stands (D-026). This closes the open question on the v1 projects.
*Revisit if* the employment situation changes.
*Amended 2026-12-21:* UniTogether has no page and no screenshot in this version. It appears on the Home and on /work as a heading, a label and a text. It does not count as a published project for 09.
*Amended 2026-12-22 by D-057:* on /work UniTogether has a headline, a note and a drawing of its own. It still has no page and no link.
*Amended 2026-12-22 by D-058:* UniTogether has a page, at brief depth, and the Home, /work and /journey link to it. It counts as a published project for 09.
*Amended 2026-12-25 by D-062:* the site is no longer in English only. The Home's sentence has a signed Spanish version.

**D-051 · The wordmark links carry the full name and meet the 44px minimum; D-035's exception is withdrawn**
The header and footer no longer carry a Home link: the wordmark is the only route home inside each component, the condition D-035 named for revisiting it. Each wordmark link now wraps the wordmark and the full name beneath it, so the target is the whole identity block and meets 44×44px without an exception. Its accessible name is its visible text (WCAG 2.5.3). Home remains one of the four destinations of 02; the wordmark is its link.
*Revisit if* the full name leaves the identity block.

**D-052 · Design system v2 scale**
The v2 identity gets a recorded scale so 06 can enforce it. Breakpoints stay 640, 900 and 1200; layouts on the 12-column grid collapse to one column below 900. Type becomes a role scale (display, section, item, figure, lead, body, small, label) that replaces D-016's levels: headline figures use the display face, and labels and tabular data use Geist Mono. Section spacing uses tokens, not raw values. Font files rise to four (Instrument Serif regular and italic, Geist, Geist Mono), and only the display regular is preloaded. Radii of 0–4px apply to the interface; the phone outline is a drawn device illustration and is exempt. Links inside a sentence use WCAG 2.5.5's inline exception to the 44px minimum.
*Revisit if* a page needs a level the scale does not have.
*Amended 2026-12-21:* four roles are added. The hero, 52 to 120px, is used only by the Home h1. Destination, nav and contact serve D-055, and destination also sets the tree's names. The drawn cards join the phone outline as exempt from the interface radii.
*Amended 2026-12-22 by D-057:* the hero role serves the h1 of the Home, /work and /connect. A thirteenth role, `--text-email`, is sized from its container, so that the address reaches both margins.
*Amended 2026-12-23 by D-060:* the sizes of the scale are those of a screen over 820px high. On a shorter one, from 900px wide, the root is 80% or 70% and the roles follow, with floors for running text, labels and the menu. The links among the leaves of the Home's tree are 28px high there, from 1200px wide: a second exception to the 44px minimum.

---

## 2026-12-11 — Motion

**D-053 · Motion layer v1: visible, CSS-first, once**
Guillermo signed, on 11 December 2026, a motion layer more visible than the "restrained" motion of 09, on the existing pages, before the Home is designed. That brings part of Phase 5 ahead of Phase 3 (10). It has five parts. Title entrance: the words of the project title enter one by one; the emphasised word arrives last, in the accent, and a drawn line underlines it. Annotated Fig. 1: an ellipse marks the evidence on the cover screenshot, with a leader line and a label. Ink band: the figures sit in a full-bleed band that inverts paper and ink; it opens on first view, the phones rise into place, and an arrow joins the Fig. 2 note to what it describes. Decisions and figures: the decisions rise row by row as their crossed-out alternatives are struck, and the standing figures count up once. Hovers: pointer-only hovers on navigation, phone figures and email links.
The motion is CSS. JavaScript only decides when an entrance starts: an inline line in `<head>` marks `<html>` with `motion` where IntersectionObserver exists, and an inline observer adds `is-in` to each marked element once and stops watching it. Every starting state is written under `html.motion`, so without JavaScript, or if the script fails, the page is in its final state; printing removes the class too. Scroll-driven timelines were rejected for entrances: they scrub and reverse when the visitor scrolls back. Counters animate a registered integer property into a CSS counter whose alternative text is empty; the real number stays in the DOM for screen readers, search and visitors without JavaScript.
Only `transform`, `opacity`, `clip-path`, `stroke-dashoffset`, colour, for the alternatives turning muted, and, for the strike, `background-size` animate. The last is the one property that draws across an inline element's wrapped lines in sequence; it repaints and never moves layout. It is painted with a single-colour `linear-gradient`, a flat fill and not a visible gradient. With reduced motion, entrances become 200 ms opacity fades, with no transform, clip or drawing, and counters show their final values. Annotations are overlays positioned in the screenshot's own pixels; the image files are not edited (D-041). GSAP is not added: nothing signed needs it, D-048 stands, and D-005 stays at three. The new tokens are listed in 06.
*Revisit if* entrance motion pushes LCP past 2.0 s, or there is any layout shift caused by motion, or CLS above the 0.05 budget of 11, on a production build, or a signed effect cannot be built in CSS. That would go through D-048's revisit, with its own entry.
*Amended 2026-12-14:* the marks drawn on screenshots (the loop, its leader and connecting lines, underlines) are drawn in red chalk: an SVG filter displaces the stroke with fractal noise and masks it with a grain. The chalk has its own token, `--color-chalk` `#DD4A32`, lighter than the accent and with no halo: 3.75:1 and 3.78:1 on the dark screens (`#2A2320`, `#28231F`), where the accent gives 2.81:1 and 2.83:1, and 3.62:1 on paper where a connector leaves the phone. Labels and margin notes stay in the accent, in Geist Mono, without chalk. The case close becomes one row between two thin rules, where a line drawn once from the left runs from All work until it points at the contact line; with reduced motion it fades in, and on hover it changes colour without moving. The ink band is removed: the rules section (D-045, amended) sits on paper, and nothing on the project page inverts paper and ink. The inverse colour tokens, the band's motion tokens (`--figure-offset`, `--rise-band`, `--tilt-figure`, `--band-inset`), the arrow from a margin note and the notes' measure, `--measure-note`, go with it; `--phone-width-band` becomes `--phone-width-rule`. Each rule rises once when it enters, its text then its phone, and its chalk marks then draw once over `--duration-draw`, followed by its note. With reduced motion nothing moves, clips or draws: entrances, marks and notes appear by 200 ms opacity fades, and hovers change colour only.
*Amended 2026-12-14 (R11):* each mark has its own chalk filter, whose region is the mark's path box plus 24 source pixels on every side, instead of one filter of 2400 × 2800 source pixels shared by every mark. The region stays in the screenshot's user space, so the noise and the look are unchanged: within 1 channel level on at most 48 pixels per figure (measured 2026-12-14, WebKit). On an iPhone-sized WebKit, the shared region stalled frames for about 800 ms while the rules entered; per-mark regions remove every frame over 50 ms. Lighthouse and Chromium with 4× CPU slowdown showed neither. A static filtered layer revealed by a mask was measured and rejected: it gained nothing on top of the tight region and changed how the loop's tail draws in. *Revisit if* a mark's stroke or displacement grows beyond what 24 source pixels hold.
*Amended 2026-12-15 (R12):* the counter resets to `calc(var(--count))`, because WebKit interpolates the registered integer as a fraction, which makes `counter-reset` invalid, so the figures read 0 until the count ended: an iPhone-sized WebKit showed 0 of 25 frames between zero and the final values before and 12 of 25 after, on the build (13 in the injected test), against 13 in Chromium (measured 2026-12-15).
*Amended 2026-12-15 (R12, drawings):* a rule's chalk drawing (D-045, amended) draws once over `--duration-draw`, after its rule's marks and note, and its label then fades in; with reduced motion both appear by a 200 ms opacity fade. Each drawing has its own chalk filter, fitted as a mark's is. The chalk itself never animates: the same strokes, in the paper's colour and three strokes wide, lie over it and withdraw along their paths, uncovering it. Animating the filtered strokes dropped frames in WebKit at 2× pixel density: 7 over 50 ms while they drew at 1920 × 1080, the worst about 110 ms. With the cover the median run has none and a worst frame of about 50 ms, and the finished drawing is the same (measured 2026-12-15, Playwright WebKit on Windows). A mask over static chalk was measured and rejected: in WebKit it was no faster. *Revisit if* a drawing ever sits on anything but flat paper.
*Amended 2026-12-21:* on the Home, the tree, the phone and the cards loop instead of playing once. Guillermo signed continuous motion there. WCAG 2.2.2 requires a way to pause movement that starts by itself and lasts more than five seconds, so there is one control at each place the motion needs it, with one shared state: any of them pauses or resumes every loop, all show the same label and icon, and the choice is kept for the visit. From 1200px that is one button, fixed in the right margin, always in view. Below 1200px the margin is too narrow for it, and the phone and the cards are far from the top of the page, so there are two: one beside Journey and one beside the Selected work heading. A loop also stops while its block is off screen. With reduced motion or without JavaScript there are no loops and no button, and every block shows its final state. Elsewhere, entrances still run once.
*Amended 2026-12-22:* the loop's chalk on the Home's phone is redrawn on every cycle. In WebKit at 1440 and 2× its frames have a median of about 41 ms while it draws and fades out, against 16 ms for the rest of the loop; at 390 no frame passed 50 ms (measured 2026-12-22, Playwright WebKit on Windows; a real iPhone is unverified). An opacity fade and the paper cover were measured. The fade loses the drawing; the cover shows as dark strokes, because this chalk lies on a light screen. Guillermo keeps the drawing. Guillermo saw the Home on his iPhone on 2026-12-22 and reported no stutter; it was not measured there. *Revisit if* it stutters on a real iPhone.
*Amended 2026-12-22 by D-056:* the stage drawings play once when they enter the view, all within five seconds, and again on hover or tap. In them the ink is drawn above the paper cover, so the cover hides only the chalk. The accent and the chalk also mark what 06 lists for /journey, /work and /connect.

---

## 2026-12-21 — The Home, and the Site Around It

**D-054 · The Home: one sentence, a tree, selected work, on a night ground**
Signed by Guillermo on 16 and 21 December 2026. The Home opens with the sentence of D-050 as its h1, with "worth" in the accent and underlined in chalk. That underline is the trunk of a tree with three branches: Journey, Connect and Work. A bio and one line on AI follow the sentence. Selected work shows Pidio, with a phone that alternates two light screenshots, and UniTogether, with three drawn cards. It has no evidence of growth beyond the Journey branch, which is plain text until /journey exists.
The Home, with its header and footer, uses a night palette: ground `#121110`, text `#EDEAE3`, muted `#A9A49A`, tree line `#5A544A`, hairline `#34302A`, accent `#E5452E`, light `#FF6A4D`, with an outline `#8C877D` and a card surface `#1A1816`. Every other page stays on paper. The tree line gives 2.52:1 and is decorative: headings and lists carry the same structure. The cards are drawings, exposed as one image with one label, and are exempt from the interface radii and from the rule against boxes, as the phone outline is.
The tree, the phone and the cards move in continuous loops of 6.5, 10 and 15 seconds, with a control at each place the motion needs it, sharing one state, that pauses them all (D-053, amended). This order replaces the narrative order of 05 for this page only.
*Revisit if* /journey ships, the loops cost frames in WebKit, or LCP passes 2.0 s.
*Amended 2026-12-22:* below 1200px UniTogether leaves the tree's indent, because the line ends at the phone; below 900px, where its cards stack, its intro is centred.
*Amended 2026-12-22 by D-056 and D-049:* /journey and the CV exist, so the Journey branch is a link and the Connect branch gains a CV leaf. The degree reads Computer Science Engineering. Nothing else on the Home moves.
*Amended 2026-12-23:* Pidio shows its app icon and its name in the display face, as on /work, instead of its wordmark. Guillermo did not like the wordmark and left the choice to Claude. The light in the wordmark's O goes with it; the icon and the name do not move.
*Amended 2026-12-23 by D-060:* on short screens the sentence, the tree, the phone and the cards are smaller, so that the sentence and the start of its bio fit a laptop's first screen. From 1200px wide the leaves of Connect and Work are 28px high instead of 44, because CV ran into Work. The forks keep their shape.

**D-055 · Header and footer A; navigation lists only pages that exist**
Signed by Guillermo on 16 and 21 December 2026, for the whole site. The header keeps the identity block on the left and sets the navigation on the right in Instrument Serif, 24 to 26px, vertically centred with it. The footer sets the identity and the navigation at 30 to 40px, a thin rule, the public email at 18 to 34px with its chalk underline drawn, then LinkedIn, GitHub and the time in Madrid. Below 900px the navigation sits under the identity, and the rows spread from margin to margin. Hover, for a precise pointer, sets the accent and draws a chalk underline in 380 ms; the current page keeps its underline. Each underline has its own chalk filter (D-053). This replaces the previous header and the look of the D-047 colophon. Its content, its clock, the 44px targets and the accessible names of D-051 stay.
The navigation lists only destinations whose page exists. `src/data/nav.ts` decides it at build time from the files in `src/pages/`, and every internal link to a destination asks it. The four destinations of 02 do not change.
*Revisit if* a destination needs to exist without being listed.

**D-056 · Journey: a map drawn from dates, then the way**
Signed by Guillermo on 22 December 2026. From 900px a map opens the page, its lines computed at build time from the entries' dates; each name links to its stage. Below it, one line runs through the stages, forks into three projects and ends in Pidio and AI. Below 900px there is no map: the stages are a list, newest first, each opening in place. Opening a stage keeps its row where it was activated, as far as the page can scroll. Both layouts are one DOM; the desktop order is reversed in CSS, an exception to 06. AI has no dates, so it is not an entry. There is no Now block. Drawings play once, and again on hover or tap.
*Accepted consequence:* the map's "today" is the date of the last build.
*Revisit if* a stage no longer fits its lane, or the reversed order causes a reported problem.

**D-057 · Work and Connect: centred, from margin to margin**
Signed by Guillermo on 22 December 2026. Both open with a centred h1 in the hero role. Work shows Pidio and UniTogether as two equal halves and closes towards Journey. Connect leads with the email from margin to margin, then LinkedIn, the CV and GitHub, four languages, and courses. The email has its own type role. The 404 rows run from margin to margin.
*Revisit if* a third project is published, or the email changes length.
*Amended 2026-12-22 by D-058:* UniTogether has a page, so its half on /work links to it, as Pidio's does. It counts as a published project.

**D-058 · UniTogether: a page that opens with its test**
Signed by Guillermo on 22 December 2026. UniTogether has a page at brief depth, on the one route and layout of every project. In the place of Fig. 1 it opens with its usability test, for the visitor to take: rate a subject, take a seat, report without a name. The controls are native and work without JavaScript, and nothing on the page moves when a value changes. A chalk tick marks each task done and withdraws if it is undone. What the test showed follows, in two drawings, then where it stands. Everything is centred, from margin to margin. The figures in the three screens are examples, and the page says so.
*Revisit if* UniTogether goes live, a second project wants a test, or a browser that visitors use lacks `:has()`.
*Amended 2026-12-23:* Guillermo saw the first drawing of what the test showed on his iPhone on 2026-12-22, and it runs smoothly. The WebKit frame of 55 to 84 ms measured while it draws is accepted.

---

## 2026-12-23 — Launch

**D-059 · How the site looks when it is shared, and its security headers**
Signed by Guillermo on 22 and 23 December 2026. Four social images, 1200 × 630, in the Home's night palette: the site's own, which the Home, /work, /connect and the 404 use, and one each for /journey, Pidio and UniTogether. Their addresses are new on purpose, because apps cache the old one; the image of the previous identity is deleted. Every page states its image's size, type and alt, and the alt is only what the image says. An image that names a file that does not exist fails the build (`BaseLayout.astro`).
Titles are built in one place: the Home is "<name> · 3G'sO" and every other page, the 404 included, is "<page> · <name>". The visible h1 does not change.
The icon is 3G'sO over its red chalk line, on black: an SVG, with an ICO for browsers that do not take it and a 180px PNG for Apple devices.
`public/_headers` sends four headers on every path: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a `Content-Security-Policy` that closes `base-uri`, `object-src`, `frame-ancestors` and `form-action`. It has no `script-src` or `style-src`: the site has inline scripts and styles, and a list of their hashes would break silently at the next change.
*Accepted consequence:* at 16px the icon is recognised by its black and its red line, not read. The policy does not limit which scripts run. A new project needs its own image, or it shares the site's.
*Revisit if* the site takes a form, an embed or a script from elsewhere, or the pages pass ten (09).
*Amended 2026-12-25 by D-062:* there is a fifth image, for /es/trayectoria/. The site's own, Pidio's and UniTogether's serve both languages, because their words are names. The site now has twelve pages, past the ten of 09, but only five images, so they are still made by hand.

**D-060 · Short screens, and no scrollbar**
Signed by Guillermo on 23 December 2026. The design was signed at 1440 × 900, but a common laptop shows about 645 to 790px of page. The type read the width of the screen and never its height, so there everything was too large and the Home's sentence did not fit.
From 900px wide, the height sets the root's size: 80% up to 820px high, 70% up to 700px. The display type and the distances follow it. Running text is set back to 16 and 15px, small text to 13 and labels to 12. The drawings and the phones have their own smaller sizes. All of it is tokens, in three blocks at the end of `tokens.css`; the values are in 06.
Two floors were found while checking it, on the same day. A phone is not narrower than its caption, because its outline stretched and the chalk loop left the score it circles. The menu is 23px and not 22, because "Work" is narrower than its 44px target: at 22px the gaps between the links differed by 5px, at 23px by about 3px.
The links among the leaves of the Home's tree are 28px high from 1200px wide and up to 820px high. It is an exception to the 44px of this site, and above the 24px of WCAG 2.5.8 AA.
The scrollbar is hidden on every page. The page still scrolls by wheel, touch, keyboard and anchor.
*Accepted consequence:* with zoom on a desktop the page steps down before it grows. At 1920 × 950, body text is at 132% of its size at a zoom of 150%, 176% at 200% and 250% at 250%. Without a scrollbar nothing shows how long a page is, except the progress line of the project pages.
*Revisit if* visitors do not find what is below the first screen, or a text or a caption changes the two floors.

---

## 2026-12-24 — Address

**D-061 · The main address is guillermo.pidio.app**
Signed by Guillermo. The site's main address is `https://guillermo.pidio.app`, a subdomain of `pidio.app`, a domain he already has and pays for because Pidio uses it. It adds no cost, so D-024 stands. He connected it to the Worker on 23 December 2026, in the Cloudflare dashboard.
LinkedIn reads the site at this address, and could not at the old one (D-036).
The old `*.workers.dev` address keeps answering. The canonicals, the sitemap and the social tags name the new one, on both and on the branch previews.
The domain stays out of `wrangler.jsonc`: with `routes` in that file `workers_dev` defaults to false, which turns off the old address and can take the branch previews with it.
The Home and /work have new descriptions, because LinkedIn asks for at least 100 characters. The six pages now pass that length.
*Accepted consequence:* the address says pidio before his name, and it depends on that domain, which expires on 2027-11-25.
*Revisit if* he takes a domain with his own name, or if Pidio and that domain part ways.

---

## 2026-12-25 — Spanish

**D-062 · The site in Spanish, under /es/**
Signed by Guillermo on 25 December 2026, with every Spanish text. The same site is at `/es/`, `/es/proyectos/`, `/es/proyectos/pidio/`, `/es/proyectos/unitogether/`, `/es/trayectoria/` and `/es/contacto/`. English stays at `/`, is the main language, and keeps its addresses.
Nothing chooses the language for the visitor: no redirect by the browser's language, no cookie and no stored choice. The header has a control, "ES / EN", a plain link to the same page in the other language. It is not a destination, so D-006 stays at four. On a 404 it leads to the other 404.
A text is a pair, `{ en, es }`, wherever it lives, and a fact is written once. A page under `src/pages/es/` only names the page it shows; the address says the language. A text without its Spanish fails the build, and never falls back to English. Separate Spanish entries were discarded: they need a merge by position and a check that every repeated fact agrees. Astro's i18n settings were discarded too: they would only repeat what the first part of the address says, and the sitemap's option pairs pages by equal paths, which ours are not.
Thinking has no Spanish name and stays hidden. If its page is added without one, the build fails.
The Home's sentence in Spanish is "Conozco los sistemas por dentro, y lo uso para decidir qué merece la pena construir." Its emphasis is three words, kept on one line. On a phone they are not on the last line, so below 35em the last word is set on a line of its own, and the tree's line leaves the chalk at its left end and runs down the margin beside that word. The break and the line are one rule, so they cannot disagree.
On the map of Journey a name takes only the room up to the next name in its lane, and a second line when it does not fit: "Brazo robótico" ran into "UniTogether" from 900 to 960px.
There are two CVs, one for each language (D-049), and a fifth social image, for /es/trayectoria/ (D-059).
*Accepted consequence:* every new text is written twice, or nothing is published. From 513 to 559px wide the Spanish sentence takes five lines where four would fit.
*Revisit if* a third language is wanted, or if one of the two is no longer kept up to date.

---

## Open Questions

Questions not yet decided are listed here, so they are not mistaken for oversights. None is listed now: the last one, whether Thinking would be ready before launch, closed on 2026-12-23 (D-017, amended).
