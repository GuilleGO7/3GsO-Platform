---
Document Version: 2.0
Status: Approved
Purpose: Define the visual direction and intent of the 3G'sO platform.
Last Updated: 2026-12-23
---

# Visual System

This document owns **visual direction and intent** — what the platform should feel like and why.

All concrete values (colour, type scale, spacing, breakpoints, radius, elevation, motion timing) are owned by `06_Design_System.md`. Brand principles are owned by `01_Brand_Identity.md` and are not restated here.

---

## Visual Direction

3G'sO should feel premium, refined, modern and intentional.

It should communicate ambition and potential without visual excess or obvious displays of sophistication. It should feel closer to a premium digital product than a personal website, while balancing technology, strategy, business, engineering and personal identity.

The visual language should feel mature enough for senior professionals and ambitious organizations while remaining personal and distinctive.

It must not look like a generic developer portfolio, a corporate consulting site or a personal-branding template.

### Committed Direction

**The report** (D-044). The site reads as an editorial report: warm paper, ink, a muted grey for what is secondary, a pale rule for structure, and one accent, signal red.

A report is read, not browsed. Its authority comes from what it states and how precisely it is set: a serif that carries the voice, a plain sans that carries the reading, and a mono that carries labels and data. Rules divide what belongs apart; whitespace groups what belongs together.

The accent is kept for links, the reading-progress line, focus, the line through an alternative that was ruled out, and the drawn marks that point at a page's claim or its evidence (D-044, as amended by D-053). Nothing else is red, so red always means something.

Light, except the Home, which sets the same roles on a night ground (D-054). There are no shadows, no gradients and no glassmorphism, and radii stay between 0 and 4px. The one exception is the soft halo of the Home's points of light. Colour tokens are role-named, so the night palette is a change of values, not of code. D-044 records why the earlier dark identity (D-034) was replaced.

---

## Visual Principles

**Purpose over decoration** — every element has a reason to exist. Visual complexity is introduced only when it improves understanding, hierarchy or impact.

**Restraint** — premium perception comes from precision, consistency and execution, not visual noise.

**Contrast** — differentiate levels of information through scale, spacing, typography and composition before reaching for colour.

**Hierarchy** — important information is immediately recognizable. Typography and spacing guide attention; UI elements do not.

**Consistency** — new pages and components feel like natural extensions of the same system.

**Character** — enough personality to be recognizably 3G'sO, never interchangeable with another personal site.

**Timelessness** — decisions prioritize long-term coherence over short-lived trends.

---

## Colour Direction

Paper and ink carry almost the whole interface. Muted grey marks what is secondary: labels, captions, metadata. The rule colour draws structure and never carries meaning.

The accent, signal red, is limited to links, the reading-progress line, focus, crossed-out alternatives and the drawn marks of D-053 (D-044, as amended by D-053). It is a signal, not a surface.

Large areas of saturated colour are avoided. Colour supports hierarchy and meaning, never decoration.

Semantic colours (success, warning, error, information) are **not defined in v1** — no feature consumes them. They will be added when one does.

---

## Typography Direction

Typography carries the platform. It should communicate confidence, clarity and sophistication, prioritizing readability while allowing strong editorial moments.

Three roles, three families (D-044):

- **Display — Instrument Serif.** Titles, section headings, figures and the wordmark. Its italic marks one word, or one short fragment, of emphasis inside a heading.
- **Text — Geist.** Body copy, interface text and facts.
- **Labels and data — Geist Mono.** Uppercase with +0.04em tracking, in muted grey: labels, captions, figure references.

Body text prioritizes comfortable line length and never feels dense or compressed. Hierarchy comes from size, face, spacing and position — not from an accumulation of weights and styles. The scale has thirteen roles (D-052, amended); its values are owned by `06_Design_System.md`.

---

## Layout & Composition

The layout system creates structure while preserving freedom for expressive composition.

**Grid** — twelve columns with a 24px gutter (D-044), less on short screens (D-060). Titles, notes, figures and decisions sit on its columns; below 900px everything stacks to one column (D-052).

**Alignment** — major elements share alignment points. Intentional deviation is allowed when it strengthens composition.

**Composition** — layouts balance structure and asymmetry. Not every section is a row of identical cards. Rhythm comes from variation within a consistent system.

**Rules** — 1px rules divide rows; 2px ink rules open a structure, such as a facts row, the decisions, the header's base and the footer's top. Rules carry structure that spacing alone cannot; they never decorate.

**Content width** — long-form content uses a controlled reading width. Large visual sections may extend beyond it when this creates meaningful impact.

---

## Spacing

Spacing is part of the visual language, not a byproduct of it.

Generous whitespace creates focus, hierarchy, calmness and separation between ideas. Spacing groups; rules divide. Containers and boxes are not used to group content.

Major sections have enough vertical space to feel independent while maintaining a coherent rhythm.

---

## Imagery

Imagery reinforces the narrative rather than decorating it.

**Photography** — authentic, high-quality, intentional. Generic stock photography is avoided.

**Project imagery** — real interfaces, meaningful product states, diagrams, architecture, artifacts and results. Screenshots are evidence, not decoration. Product screens show the product's dark appearance, or its light one on the Home, inside a generic phone outline drawn as a 2px ink line, never a simulated device of a real brand (D-046).

**Treatment** — restrained. Effects and overlays are used only when they support the narrative or improve readability.

---

## Iconography

Iconography stays minimal and functional, sharing a consistent stroke weight, proportion, scale and geometry.

Icons never replace clear text when text communicates better. Decorative icons are not used.

---

## Motion

Motion is subtle, purposeful and responsive.

It may establish hierarchy, guide attention, communicate relationships, reinforce transitions, provide feedback or create continuity.

It never exists to demonstrate technical capability. Transitions are fast enough to preserve momentum and slow enough to be perceptible.

Interactive elements respond through restrained changes in position, opacity, scale or colour. Motion uses CSS transitions, scroll-driven animations and the View Transitions API only, with no library (D-048). Reduced-motion preferences are always respected.

---

## Components

Components are designed as part of one system rather than as isolated elements: navigation, buttons, links, cards, project previews, project sections, tags, metadata, content blocks and footer elements.

Components should have clear purposes, reuse established patterns, remain visually consistent, adapt naturally across screen sizes and avoid unnecessary variants.

---

## Responsive Visual System

The visual system adapts intelligently rather than scaling down.

**Desktop** — the broadest canvas: large typography, editorial composition, generous whitespace, subtle motion.

**Tablet** — preserves hierarchy while adapting grid and spacing.

**Short screens** — the same composition, one or two steps smaller, so that a page opens on its whole statement and not on part of it. Running text and labels hold their size better than titles and distances do (D-060).

**Mobile** — readability, clear hierarchy, touch-friendly interaction, efficient vertical space.

The adapt-by-default rule and its two permitted exceptions are defined in `02_Experience_Architecture.md`.

---

## Accessibility

Accessibility is part of the visual system, not a separate technical requirement: sufficient contrast, readable typography, clear and visible interactive states, accessible motion, touch-friendly targets and semantic hierarchy.

Visual sophistication never reduces usability. Measurable targets are defined in `11_Technical_Standards.md`.

---

## Visual Rules

- Never add decoration without purpose.
- Never sacrifice readability for visual impact.
- Avoid generic portfolio aesthetics.
- Avoid gradients, shadows, glassmorphism and visual effects. The halo of the Home's points of light is the one exception (D-044, amended).
- Group with whitespace; divide with rules; never box content in containers. The drawn cards on the Home are drawings, not containers (D-054).
- Maintain strong typographic hierarchy.
- Keep the accent to links, reading progress, focus, crossed-out alternatives and the drawn marks of D-053 (D-044, as amended by D-053).
- Prefer real project evidence over decorative mockups.
- Use motion to enhance meaning, not to demonstrate ability.
- Prefer timeless decisions over short-lived trends.
