---
Document Version: 2.0
Status: Approved
Purpose: Define the concrete design tokens, component rules and responsive behaviour of the 3G'sO platform.
Last Updated: 2026-12-16
---

# Design System

This document owns **every concrete visual value**. Direction and intent are owned by `04_Visual_System.md`.

Tokens are implemented as CSS custom properties in `src/styles/tokens.css`. Components consume tokens; components never define raw values.

---

## Theme

**One light theme: the report** (D-044). Warm paper, ink, one accent. No dark theme in v1.

Tokens are named by role, not by appearance, so a second theme is a change of values rather than a change of code. A dark theme, if one is ever wanted, inverts the same tokens (D-044).

---

## Colour Tokens

Seven tokens. Every value below is final (D-044, D-053).

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#F3F0E8` | Paper: the page |
| `--color-text` | `#121212` | Ink: text, 2px rules, the phone outline |
| `--color-text-muted` | `#6E6A62` | Secondary text, labels, captions, crossed-out alternatives |
| `--color-rule` | `#D9D4C7` | 1px rules and the reading-progress track — decorative only |
| `--color-accent` | `#C4321E` | Signal red: links, the reading-progress line, focus, the line through a crossed-out alternative |
| `--color-accent-contrast` | `#F3F0E8` | Text on accent: `::selection`, the skip link |
| `--color-chalk` | `#DD4A32` | Red chalk: marks drawn on screenshots — graphics only, never text (D-053) |

### Verified Contrast

Measured 2026-12-09 with the WCAG relative-luminance formula, to the thresholds in `11_Technical_Standards.md`.

| Pair | Ratio | Result |
|---|---|---|
| `--color-text` on `--color-bg` | 16.45:1 | AAA |
| `--color-text-muted` on `--color-bg` | 4.73:1 | AA |
| `--color-accent` on `--color-bg` | 4.82:1 | AA |
| `--color-accent-contrast` on `--color-accent` | 4.82:1 | AA |
| `--color-rule` on `--color-bg` | 1.30:1 | Decorative only |
| `--color-chalk` on `--color-bg` | 3.62:1 | Graphics only, never text |
| `--color-chalk` on the dark screens (`#2A2320`, `#28231F`) | 3.75:1, 3.78:1 | Graphics only, never text |

The chalk rows were measured on 2026-12-14. The accent on the same screens gives 2.81:1 and 2.83:1, which is why the chalk is lighter.

`--color-text-muted` must stay at or above 4.5:1 on paper: it carries labels at 12px. It is for secondary content only, never for primary reading text.

**`--color-rule` is not an accessible foreground colour.** It draws 1px rules and the progress track, which WCAG treats as decorative. It never carries text, an icon that conveys meaning, a focus indicator or the boundary of a control.

### Colour Rules

- The accent is kept for links, the reading-progress line, focus, crossed-out alternatives, and the drawn marks of D-053 (title emphasis and its underline, annotation labels and margin notes, the drawn strike). Marks drawn on screenshots, and the drawings beside a rule's phone, are red chalk, in `--color-chalk`. Nothing else is red.
- No gradients. No shadows. The drawn strike is painted with a single-colour gradient, a flat fill (D-053).
- Semantic colours (success, warning, error) are not defined in v1; no feature consumes them.
- New colours require a recorded reason in `12_Decision_Record.md`.

---

## Typography Tokens

Three families, four files (D-044, D-052). Self-hosted `woff2`, latin subset, in `public/fonts/`, `font-display: swap`. Only the display regular is preloaded. All three are under SIL OFL 1.1; the licence texts sit beside the files.

| Role | Family | Files | Token |
|---|---|---|---|
| Display: headings, figures, the wordmark | **Instrument Serif** | regular, italic | `--font-display` |
| Text: body, interface | **Geist** (variable) | one | `--font-body` |
| Labels and tabular data | **Geist Mono** (variable) | one | `--font-mono` |

Instrument Serif ships one weight. Its italic marks one word of emphasis in a heading, never a whole line.

### Type Scale

Eight roles (D-052). The display-face roles are fluid via `clamp()`: the minimum holds below about 375px and the signed desktop value from about 1270px. The text roles are fixed.

| Token | Min → Max | Family | Line height | Tracking | Used for |
|---|---|---|---|---|---|
| `--text-display` | 48 → 88px | display | 1.00 | −0.02em | The page title (`h1`) |
| `--text-figure` | 40 → 56px | display | 1.00 | 0 | Headline figures, the case close link |
| `--text-section` | 36 → 52px | display | 1.05 | −0.02em | Section headings (`h2`), the wordmark |
| `--text-item` | 26 → 34px | display | 1.15 | −0.01em | Item headings (`h3`), the learning, a date figure |
| `--text-lead` | 20 → 24px | body or display | 1.40 | 0 | The lead; a crossed-out alternative (display) |
| `--text-body` | 17px | body | 1.55 | 0 | Running text, facts, navigation |
| `--text-small` | 13px | body or mono | 1.60 | 0 | The full name, the footer email |
| `--text-label` | 12px | mono, uppercase | 1.40 | +0.04em | Labels, captions, `dt` |

The wordmark sets at `--leading-mark` (0.9) so it sits tight to the name beneath it.

Headline figures use the display face with `font-variant-numeric: tabular-nums`. Labels and tabular data use Geist Mono.

### Typography Rules

- No arbitrary font sizes. A size needed twice is a role; a size the scale lacks is a recorded decision (D-052).
- Never use `--text-label` for running text.
- Text is stored in natural case; uppercase is set with `text-transform`.
- Long-form content keeps to a measure: `--width-reading` (68ch) for prose, `--measure-lead` (42ch), `--measure-reason` (44ch).

---

## Spacing Tokens

4px base, ten steps.

`--space-1: 4` · `--space-2: 8` · `--space-3: 12` · `--space-4: 16` · `--space-5: 24` · `--space-6: 32` · `--space-7: 48` · `--space-8: 64` · `--space-9: 96` · `--space-10: 128`

Section spacing uses named tokens, not raw values (D-052):

| Token | Mobile → from 900px | Use |
|---|---|---|
| `--space-section` | 72 → 120px | Between the sections of a page |
| `--space-close` | 96 → 160px | Before the case close, and between the close and the footer |
| `--space-block` | 56px | Between the lead and the facts in the title block |
| `--space-figures` | 48px | From 1200px, between a rule's phone and the centre of the grid |
| `--space-row-start`, `--space-row-end` | 32px, 36px | Inside a decision row |
| `--space-stack` | 20px | Between stacked text in one column |
| `--space-caption` | 14px | Between a figure and its caption |
| `--space-header-start`, `--space-header-end` | 22px, 18px | The header row |
| `--space-footer-start`, `--space-footer-end` | 28px, 24px | The footer's first row |

Spacing communicates relationship first. Rules mark the structure spacing alone cannot carry: the top and bottom of a facts row, decision rows, the case close, the header and the footer.

---

## Layout Tokens

A 12-column grid (D-044).

| Token | Value | Use |
|---|---|---|
| `--grid-columns` | `12` | Columns |
| `--grid-gutter` | `24px` | Between columns |
| `--page-margin` | `clamp(1.25rem, 4vw, 4rem)` | Side margins of every page, header and footer included |
| `--width-reading` | `68ch` | Long-form prose |

Below 900px every grid layout stacks to one column (D-052).

### Layout Rules

- Maintain consistent alignment points across sections; the grid columns are those points.
- Visual order matches source order.
- Never exceed the reading width for running text.

---

## Breakpoints

Three. Mobile-first (D-052).

| Token | Value | Change |
|---|---|---|
| `--bp-sm` | `640px` | Kept by D-052; no v2 layout changes at it yet |
| `--bp-md` | `900px` | The 12-column grid; desktop section spacing |
| `--bp-lg` | `1200px` | The display roles reach their maximum near here |

No other breakpoints without a recorded reason.

---

## Rules and Radius

`--rule-thin: 1px` in `--color-rule` — dividers between rows.
`--rule-thick: 2px` in `--color-text` — the top of a facts row, the first decision row, the header's base, the footer's top, the phone outline.
`--rule-drawn: 3px` in `--color-accent` — drawn underlines, strikes and annotations (D-053).

Marks drawn on screenshots (the loop, its leader and connecting lines, underlines) are drawn in red chalk: `--rule-drawn` in `--color-chalk`, through an SVG filter from `ChalkFilter.astro` (feTurbulence 0.22 displacing the stroke by 11 source pixels, then a grain from feTurbulence 0.3 masked through feColorMatrix). Each mark has its own filter, `chalk-<kind>-<hash>`, whose region is the mark's path box plus 24 source pixels on every side, in the screenshot's user space, so the noise is unchanged and only the area computed shrinks (D-053, amended). No halo: the chalk token is light enough to hold 3:1 on the dark screens and on paper. The filter's values are SVG attributes in source-image pixels, the one place visual values live outside `tokens.css`. Labels and margin notes beside the marks stay in `--color-accent`, Geist Mono, without chalk.

**Chalk drawings** (`ChalkDrawing.astro`; D-045, D-053, amended 2026-12-15): `podium` and `camera`, one per rule at most, from 1200px, in the gap between the phone and the content edge. `--drawing-width` 300px is the most a drawing takes; in a narrower gap it takes the gap less `--space-5` on each side. One viewBox unit is one source pixel of the marks, so the stroke and the filter are theirs; a drawing shown smaller than that scale shrinks its stroke and grain with it. The chalk is static; what animates is a cover over it, the same strokes in `--color-bg` at three times the width, so a drawing must sit on flat paper. Its label sits `--space-2` under it, in the label role and `--color-text-muted`. Drawing and label are `aria-hidden`.

`--radius-sm: 4px` — the only interface radius (D-044: 0–4px). Most surfaces are square.

**The phone outline is exempt** (D-052): it is a drawn device illustration, not interface. Its geometry is tokenised: `--phone-width` 282px, `--phone-ratio` 1170 / 2402, `--phone-padding` 7px, `--phone-radius` 46px, `--phone-screen-radius` 37px. In the rules section, `--phone-width-rule` 320px applies from 1200px, where each phone starts half way down the one before it (D-045, amended 2026-12-14). It is a generic outline, never a simulated device of a real brand (D-046).

## Elevation

None. No shadows (D-044).

---

## Motion

No library (D-048): CSS transitions, scroll-driven animations and the View Transitions API only. An inline observer decides when an entrance starts; every entrance runs once per page load (D-053).

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | `120ms` | Colour, opacity, small state changes |
| `--duration-base` | `200ms` | Hover, focus, the close arrow |
| `--duration-slow` | `320ms` | Entrances, larger movements |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `--ease-out-strong` | `cubic-bezier(0.23, 1, 0.32, 1)` | The close arrow |
| `--nudge` | `8px` | How far the close arrow moves; a phone figure's hover lift |
| `--duration-entrance` | `900ms` | Title words, the phone of Fig. 1 |
| `--duration-reveal` | `700ms` | Rows, the lead, a rule's text |
| `--duration-draw` | `600ms` | Underlines, strikes, annotations, chalk drawings |
| `--duration-count` | `1600ms` | The standing figures counting up |
| `--stagger-word` | `60ms` | Between title words |
| `--stagger-figure` | `200ms` | Before Fig. 1 enters; between a rule's text and its phone |
| `--stagger-row` | `350ms` | Between decision rows |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Title words: overshoot, then settle |
| `--ease-in-out-strong` | `cubic-bezier(0.77, 0, 0.175, 1)` | Clip reveals and drawn lines |
| `--rise-text` | `12px` | How far the lead rises |
| `--rise-row` | `28px` | How far a decision row rises |
| `--rise-figure` | `48px` | How far Fig. 1 and a rule's phone rise |
| `--word-start` | `70%` | Where a title word starts, below its line |
| `--tilt-word` | `7deg` | A title word's starting tilt |
| `--pop-from` / `--pop-peak` | `0.6` / `1.12` | The emphasised word's scale pop |
| `--zoom-hover` | `1.04` | A screenshot's zoom on hover |
| `--press` | `0.97` | An email link when pressed |

The reading-progress line on project pages is a scroll-driven animation of `transform: scaleX`, with no JavaScript; where `animation-timeline` is unsupported it is hidden.

`prefers-reduced-motion: reduce` is honoured globally: entrances and drawn marks become 200ms opacity fades; no transform, clip or drawing; hovers change colour only; counters show their final values. Without JavaScript every element is in its final state (D-053). No information depends on motion.

---

## Interaction States

Required for every interactive element: **default, hover, focus, active** — plus **current** for navigation.

**Focus** — `outline: 2px solid var(--color-accent); outline-offset: 2px`, applied via `:focus-visible`. Focus is never removed.

**Hover** — only under `(hover: hover) and (pointer: fine)`. Colour, a small translation, a growing underline or a 1.04 image zoom inside its frame; never a shadow or a layout shift.

**Current destination** — underlined in the accent, 1.5px, offset 5px.

**Touch targets** — minimum 44×44px. The wordmark links wrap the wordmark and the full name, and meet the minimum on their own (D-051). Links inside a sentence use WCAG 2.5.5's inline exception (D-052).

---

## Component System

Components are built from tokens and stay minimal.

**Header** — the wordmark and full name, linking home (D-051); Work, Thinking, Journey and Connect; on project pages only, the reading-progress line.

**Footer** — the colophon (D-047): wordmark and full name, the same four links, the public email, LinkedIn, GitHub and the time in Madrid.

**Project page** — the anatomy of D-045: title block with Fig. 1 and the facts, the rules it keeps, each beside the screen that shows it (D-045, amended 2026-12-14), decisions with crossed-out alternatives, where it stands, case close.

**Phone outline** — a figure: the screenshot inside a 2px ink outline (D-046), with its caption in the label style; a rule's figure adds its margin note in the accent. From 900px Fig. 1 sits flush with the content's right edge, where the navigation ends. Below 900px every phone, its caption and its note are centred in the column; running text stays left-aligned (D-045, amended).

**Links** — clearly identifiable in prose: accent and underline.

**Forms** — none in v1.

---

## Accessibility

Built into components, not added afterwards: sufficient contrast, semantic hierarchy, keyboard navigation, visible focus, accessible labels, adequate touch targets, reduced-motion support and readable typography.

The conformance target and its verification are defined in `11_Technical_Standards.md`.

---

## Design System Rules

- Use a token wherever a recurring value exists.
- No arbitrary visual values.
- Do not create a component without a clear purpose.
- Avoid unnecessary component variants.
- Preserve hierarchy across responsive states.
- Components support the experience; they never become it.
- Adding a token, role, breakpoint or colour is a decision to be recorded, not a convenience.
