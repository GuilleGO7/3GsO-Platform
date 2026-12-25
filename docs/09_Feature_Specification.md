---
Document Version: 2.0
Status: Approved
Purpose: Define the functional scope of the 3G'sO platform and the exact boundaries of v1.
Last Updated: 2026-12-25
---

# Feature Specification

This document owns **what the platform does in v1 and what it deliberately does not**.

The destinations are defined in `02_Experience_Architecture.md`. The build sequence is defined in `10_Implementation_Roadmap.md`.

---

## Product Scope

3G'sO is a long-term professional platform and digital identity. Its first version:

- Presents Guillermo's professional identity.
- Communicates his journey and evolution.
- Shows meaningful projects with real depth.
- Shares ideas and perspectives.
- Provides a clear path to a professional conversation.
- Establishes a foundation that can evolve.

Depth and clarity, not feature quantity.

---

## v1 Scope

Everything listed here ships in the first public version.

### Routes

Five of the seven routes in `02_Experience_Architecture.md`: `/`, `/work`, `/work/[slug]`, `/journey` and `/connect`, and a designed `404`. The other two, `/thinking` and `/thinking/[slug]`, are not in v1 (D-017, amended).

Each one is in English and in Spanish (D-062): twelve pages and two 404s. Every page links to itself in the other language.

### Content at Launch

- **2–3 projects**, at least one written at full depth.
- **Journey** populated with real education, projects and experience, ending in Pidio and AI (D-056).
- **Profile** copy written for the Home.

### Home

Establishes identity, positioning, personality and current direction; presents selected work; gives a reason to continue. It does not attempt to contain the platform.

It opens with one sentence, whose underline is the trunk of a tree with the destinations as branches; a bio follows, then Pidio and UniTogether as selected work (D-054). The tree, the phone and the drawn cards move in loops the visitor can pause (D-053, amended).

### Work

A curated index of projects, and a project page that works with no prior context — because most visitors will arrive at one directly (`03_User_Journey.md`).

Each project follows the canonical narrative in `05_Content_Strategy.md` at either brief or full depth. UniTogether's page opens with a usability test the visitor can take (D-058).

### Journey

Education, projects and experience presented as an evolution rather than a résumé: from 900px a map drawn from the dates and a line through the stages; below, a list whose stages open in place. It ends in Pidio and AI. There is no Now block (D-056).

### Thinking — Not in v1

v1 launches without Thinking, signed on 2026-12-23 (D-017, amended). Its routes, index and article layout are not built, and the navigation does not list it. Only the collection's schema and a hidden navigation entry exist.

**Condition to build it: at least two genuinely strong pieces.** It then appears in a later release with no redesign and no architectural change.

This is a content standard, not a technical limitation. An empty or thin Thinking section damages the platform more than its absence.

### Connect

The email from margin to margin, LinkedIn, the CV as a one-page PDF in the language of the page (D-049, D-062) and GitHub, then languages and courses (D-057).

**No contact form.** The controls of UniTogether's test are not one: they send nothing (D-058). A form would require a backend, spam handling and an email service to do less than a direct email link already does. This is settled, not deferred pending review.

### Cross-Cutting

- **Responsive** across three breakpoints, adapt-by-default per `02_Experience_Architecture.md`.
- **Accessible** to WCAG 2.2 AA, verified per `11_Technical_Standards.md`.
- **Fast**, against the measured budget in `11_Technical_Standards.md`.
- **Discoverable** — per-page title, description, canonical URL, its address in the other language, Open Graph and Twitter tags, static social preview images, the icons (D-059), `sitemap-index.xml`, `robots.txt`.

Metadata is foundational, not an optimization step: the project-driven journey depends entirely on how a shared link previews.

### Motion

Visible, purposeful motion built in CSS (D-053): one entrance per element per page load, drawn marks that point at evidence, and hover, focus and press feedback. On the Home three blocks loop, with a control to pause them (D-053, amended). All of it honours `prefers-reduced-motion`, and the page is complete without JavaScript. Motion never carries information.

---

## Not in v1

Removed or deferred, each with the condition that would bring it back.

| Not built | Revisit when |
|---|---|
| Search | Content exceeds roughly 20 entries |
| Tag or filter pages | More than 10 projects or 15 articles |
| Contact form | A direct email link demonstrably loses contacts |
| Analytics | A specific question needs measuring; must remain free and cookieless |
| A domain with Guillermo's own name | Worth the recurring cost, or Pidio and `pidio.app` part ways (D-061) |
| Theme switching | The report, with its night ground on the Home (D-044, D-054), proves limiting |
| Thinking | Two genuinely strong pieces exist (D-017, amended) |
| RSS | Ships alongside Thinking |
| MDX | A project page genuinely needs components inline |
| UI framework islands | A genuinely interactive feature appears |
| View transitions | A signed effect needs them; D-048 allows them, and they are unused |
| Automated tests, CI | Real logic or a critical journey earns it |
| Dynamic OG image generation | More than ~10 images are tedious to make by hand. There are five, for twelve pages (D-059, amended) |
| CMS | Content becomes hard to manage manually, publishing frequency rises, non-technical editing matters, or contributors join |
| Semantic colour tokens | A component consumes one |
| Loading / success / error states | Asynchronous UI exists |
| Authentication, accounts, community, APIs | A real product requirement emerges |

**A future possibility does not create an obligation to build it.**

---

## Content Management

The repository is the content system. Content is written as Markdown and committed.

This costs nothing, keeps content portable, versions every change, and validates structure at build time. It is sufficient for the volume v1 will hold.

---

## Accessibility

Accessibility is a functional requirement: keyboard navigation, semantic HTML, visible focus, sufficient contrast, accessible labels, adequate touch targets, reduced-motion support and screen-reader compatibility.

Considered from the first component. Verified against `11_Technical_Standards.md` before launch.

---

## Performance

Performance is part of the product: fast loading, optimized images, efficient assets, minimal JavaScript, stable layout.

The stack makes this the default rather than a project. Visual effects never justify degrading it.

---

## Feature Prioritization

Every proposed feature is evaluated on:

**Value** — does it meaningfully serve the visitor or 3G'sO?
**Alignment** — does it reinforce the platform's purpose and identity?
**Complexity** — what does it cost to build and maintain?
**Necessity** — is it needed at this stage?

High value and low complexity is built. Low value and high complexity is rejected. Everything else is postponed with a condition attached.

---

## Definition of v1 Complete

v1 is complete when **all** of the following are true:

1. All five routes and the `404` render with real content — no placeholder text anywhere.
2. At least two projects are published, at least one at full depth. A project without its own page does not count. Pidio and UniTogether both have one (D-050, amended by D-058).
3. Journey is populated with real entries and ends in Pidio and AI (D-056).
4. Thinking is cleanly absent: no route, no link and no mention in the navigation (D-017, amended).
5. Every performance and accessibility target in `11_Technical_Standards.md` passes on a production build.
6. Every internal and external link resolves. *Met: checked by Guillermo on 25 December 2026.*
7. Every page has complete, correct metadata and a working social preview. *Met: checked by Guillermo on 25 December 2026.*
8. The platform is deployed and publicly reachable.

This replaces any judgement-based completion criterion. v1 is done when the list is done.

---

## Feature Rules

- Every feature must have a clear purpose.
- Do not add functionality because it is common elsewhere.
- Prefer the simplest implementation that meets the requirement.
- Prioritize meaningful content over technical novelty.
- Keep recurring cost at zero.
- Do not add a dependency or service to satisfy a theoretical requirement.
- Do not build future functionality prematurely.
- Features are accessible and performant by default.
- Anything deferred carries the condition that would bring it back.
