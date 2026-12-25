---
Document Version: 2.0
Status: Approved
Purpose: Define the concrete design tokens, component rules and responsive behaviour of the 3G'sO platform.
Last Updated: 2026-12-25
---

# Design System

This document owns **every concrete visual value**. Direction and intent are owned by `04_Visual_System.md`.

Tokens are implemented as CSS custom properties in `src/styles/tokens.css`. Components consume tokens; components never define raw values.

---

## Theme

**The report** (D-044): warm paper, ink, one accent, on every page but the Home. **Night** (D-054): the same roles on a dark ground, on the Home only, its header and footer included. A page asks for it with the `theme` prop of `BaseLayout`, which sets `data-theme="night"` on `<html>`. There is no switch.

Tokens are named by role, not by appearance, so night is a change of values rather than a change of code.

---

## Colour Tokens

Eleven tokens. Every value below is final (D-044, D-053, D-054). A dash means the role has no use on paper.

| Token | Paper | Night | Use |
|---|---|---|---|
| `--color-bg` | `#F3F0E8` | `#121110` | Paper: the page |
| `--color-text` | `#121212` | `#EDEAE3` | Ink: text, 2px rules |
| `--color-text-muted` | `#6E6A62` | `#A9A49A` | Secondary text, labels, captions, crossed-out alternatives |
| `--color-rule` | `#D9D4C7` | `#34302A` | 1px rules and the reading-progress track — decorative only |
| `--color-accent` | `#C4321E` | `#E5452E` | Signal red: links, the reading-progress line, focus, the line through a crossed-out alternative |
| `--color-accent-contrast` | `#F3F0E8` | `#121110` | Text on accent: `::selection`, the skip link |
| `--color-chalk` | `#DD4A32` | `#E5452E` | Red chalk: marks drawn on screenshots — graphics only, never text (D-053) |
| `--color-outline` | `#121212` | `#8C877D` | The phone outline; the outline of the drawn cards |
| `--color-surface` | — | `#1A1816` | Inside a drawn card; the pause button |
| `--color-tree` | — | `#5A544A` | The tree's lines, and the thin lines inside the cards — decorative only |
| `--color-light` | — | `#FF6A4D` | Points of light: the tree's nodes, its pulse, the lit points of the cards — graphics only |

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

On the night ground, measured 2026-12-21:

| Pair | Ratio | Result |
|---|---|---|
| `--color-text` on `--color-bg` | 15.70:1 | AAA |
| `--color-text-muted` on `--color-bg` | 7.60:1 | AAA |
| `--color-accent`, `--color-chalk` on `--color-bg` | 4.69:1 | AA |
| `--color-accent-contrast` on `--color-accent` | 4.69:1 | AA |
| `--color-light` on `--color-bg` | 6.67:1 | AA |
| `--color-outline` on `--color-bg` | 5.28:1 | AA |
| `--color-tree` on `--color-bg` | 2.52:1 | Decorative only: headings and lists carry the same structure |
| `--color-rule` on `--color-bg` | 1.44:1 | Decorative only |
| `--color-text`, `--color-text-muted` on `--color-surface` | 14.74:1, 7.14:1 | AAA |
| `--color-accent` on `--color-surface` | 4.40:1 | Graphics only, never text |
| `--color-chalk` on the light screens (`#FEF9F2`, `#F2EEE6`) | 3.84:1, 3.48:1 | Graphics only, never text |

`--color-text-muted` must stay at or above 4.5:1 on its ground: it carries labels at 12px. It is for secondary content only, never for primary reading text.

**`--color-rule` is not an accessible foreground colour.** It draws 1px rules and the progress track, which WCAG treats as decorative. It never carries text, an icon that conveys meaning, a focus indicator or the boundary of a control.

### Colour Rules

- The accent is kept for links, the reading-progress line, focus, crossed-out alternatives, and the drawn marks of D-053 (title emphasis and its underline, annotation labels and margin notes, the drawn strike), the navigation and email underlines of D-055, and on `/journey`, `/work` and `/connect` (D-056, D-057) the lines and points of what goes on today, the lit line of the map, the open stage, the accent marks of the drawings, the underline under a "Read the case" link, the greetings and hovers, and in UniTogether's test (D-058) the word that stands for the name once it is not saved. Marks drawn on screenshots, the drawings beside a rule's phone, the chalk of the stage drawings and the light that runs down the line of `/journey` are red chalk, in `--color-chalk`; so are, on UniTogether's page, the title's underline, the ticks, the strike, and the fills of the visitor's rating, their seat and the switch that is on. Nothing else is red.
- No gradients. No shadows. The halo of the Home's points of light is the one exception (D-044, amended): it is drawn once and only its opacity changes. The drawn strike is painted with a single-colour gradient, a flat fill (D-053).
- Semantic colours (success, warning, error) are not defined in v1; no feature consumes them.
- New colours require a recorded reason in `12_Decision_Record.md`.

---

## Typography Tokens

Three families, four files (D-044, D-052). Self-hosted `woff2`, latin subset, in `public/fonts/`, `font-display: swap`. Only the display regular is preloaded. All three are under SIL OFL 1.1; the licence texts sit beside the files.

`--font-display-held` is the display family with a fallback in between, Georgia narrowed to the width of Instrument Serif (`size-adjust` in `base.css`). A centred title uses it, so it takes the same lines before and after the font arrives and nothing under it moves (D-058). Where Georgia is not installed, as on Android, the plain fallback applies.

| Role | Family | Files | Token |
|---|---|---|---|
| Display: headings, figures, the wordmark | **Instrument Serif** | regular, italic | `--font-display` |
| Text: body, interface | **Geist** (variable) | one | `--font-body` |
| Labels and tabular data | **Geist Mono** (variable) | one | `--font-mono` |

Instrument Serif ships one weight. Its italic marks one word, or one short fragment, of emphasis in a heading, never a whole line.

### Type Scale

Thirteen roles (D-052, amended). The display-face roles are fluid via `clamp()`: the minimum holds below about 375px and the signed desktop value from about 1270px. The four roles added on 2026-12-21 run from 390px to 1440px instead. The text roles are fixed. On short screens every role but the email, the small text and the labels has another size (Short Screens, below; D-060). `--text-email` follows its container (D-057).

The words inside a stage drawing are sized in the units of the drawing (`--letter-*`), so they scale with it; at every width they stay at 12px or more on screen (D-056).

| Token | Min → Max | Family | Line height | Tracking | Used for |
|---|---|---|---|---|---|
| `--text-hero` | 52 → 120px | display | 0.96 | −0.025em | The `h1` of the Home, `/work` and `/connect` |
| `--text-email` | 12.4 → 7.1cqi | display | 1.05 | −0.02em | The email on `/connect`, a share of its container: three lines below 900px, from margin to margin above |
| `--text-display` | 48 → 88px | display | 1.00 | −0.02em | The page title (`h1`); Pidio's name on the Home; from 1200px, the greetings on `/connect` |
| `--text-figure` | 40 → 56px | display | 1.00 | 0 | Headline figures, the closing rows, the projects on `/work`, the ways on `/connect` |
| `--text-section` | 36 → 52px | display | 1.05 | −0.02em | Section headings (`h2`), the wordmark |
| `--text-destination` | 30 → 40px | display | 1.10 | −0.01em | The footer navigation, the names in the tree |
| `--text-item` | 26 → 34px | display | 1.15 | −0.01em | Item headings (`h3`), the learning, a date figure |
| `--text-contact` | 18 → 34px | display | 1.15 | 0 | The public email in the footer |
| `--text-nav` | 24 → 26px | display | 1.10 | 0 | The header navigation |
| `--text-lead` | 20 → 24px | body or display | 1.40 | 0 | The lead; a crossed-out alternative (display) |
| `--text-body` | 17px | body | 1.55 | 0 | Running text, facts |
| `--text-small` | 13px | body or mono | 1.60 | 0 | The full name, the footer's profiles and clock |
| `--text-label` | 12px | mono, uppercase | 1.40 | +0.04em | Labels, captions, `dt` |

The wordmark sets at `--leading-mark` (0.9) so it sits tight to the name beneath it.

Headline figures use the display face with `font-variant-numeric: tabular-nums`. Labels and tabular data use Geist Mono.

### Typography Rules

- No arbitrary font sizes. A size needed twice is a role; a size the scale lacks is a recorded decision (D-052).
- Never use `--text-label` for running text.
- Text is stored in natural case; uppercase is set with `text-transform`.
- Long-form content keeps to a measure: `--width-reading` (68ch) for prose, `--measure-lead` (42ch), `--measure-reason` (44ch), `--measure-bio` (52ch, the Home's texts), `--measure-project` (26ch, a project's headline on the Home), `--measure-title` (12.5em, a centred project title).

---

## Spacing Tokens

4px base, ten steps, in `rem`: on short screens they shrink with the root (Short Screens, below; D-060).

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
- Visual order matches source order. One exception: from 900px the stages of `/journey` are shown oldest first, though the source has the newest first (D-056). `reading-flow` makes the reading order follow, where it is supported.
- Never exceed the reading width for running text.

---

## Breakpoints

Three. Mobile-first (D-052).

| Token | Value | Change |
|---|---|---|
| `--bp-sm` | `640px` | Kept by D-052; no v2 layout changes at it yet |
| `--bp-md` | `900px` | The 12-column grid; desktop section spacing |
| `--bp-lg` | `1200px` | The display roles reach their maximum near here |

Two heights besides, 820px and 700px, from `--bp-md` (D-060). No other breakpoints without a recorded reason.

### Short Screens

From 900px wide, the height of the page area sets the root's font size, and with it the display type and every distance in `rem` (D-060). The values in this document are those of a taller screen; the ones below replace them.

| Token | Up to 820px high | Up to 700px high |
|---|---|---|
| Root | 80%, 12.8px | 70%, 11.2px |
| `--text-hero`, at most | 96px | 84px |
| `--text-display`, at most | 70px | 62px |
| `--text-body` | 16px | 15px |
| `--text-small`, `--text-label` | 13px, 12px | 13px, 12px |
| `--text-nav` | 23px | 23px |
| `--phone-width`, from 1200px | 232px | 222px |
| `--phone-width`, from 900 to 1199px | 236px | 236px |
| `--phone-width-rule` | 264px | 236px |
| `--phone-radius`, `--phone-screen-radius` | 38px, 31px | 36px, 29px |
| `--drawing-width`, `--drawing-max` | 250px, 430px | 220px, 380px |
| `--card-height`, `--map-height`, `--test-screen` | 216px, 560px, 330px | 200px, 490px, 300px |
| `--letter-average` | 76px | 66px |
| `--tree-node`, `--tree-halo`, `--tree-tick` | 12px, 36px, 14px | 11px, 32px, 12px |
| `--tree-width` | 336 units | 250px |
| `--tree-leaf-target`, from 1200px | 28px | 28px |

Two floors, because labels stay at 12px and targets at 44px:

- A phone is never narrower than its caption, up to 254px with the outline. If it were, the outline would stretch away from the screen, and the marks would leave what they point at.
- The menu is not under 23px. "Work" is narrower than its 44px target, so the smaller it is, the wider the gap after it: at 23px the gaps between the links differ by about 3px, at 22px by 5px.

---

## Rules and Radius

`--rule-thin: 1px` in `--color-rule` — dividers between rows.
`--rule-thick: 2px` in `--color-text` — the top of a facts row, the first decision row, the header's base, the footer's top, the phone outline.
`--rule-drawn: 3px` in `--color-accent` — drawn underlines, strikes and annotations (D-053).

Marks drawn on screenshots (the loop, its leader and connecting lines, underlines) are drawn in red chalk: `--rule-drawn` in `--color-chalk`, through an SVG filter from `ChalkFilter.astro` (feTurbulence 0.22 displacing the stroke by 11 source pixels, then a grain from feTurbulence 0.3 masked through feColorMatrix). Each mark has its own filter, `chalk-<kind>-<hash>`, whose region is the mark's path box plus 24 source pixels on every side, in the screenshot's user space, so the noise is unchanged and only the area computed shrinks (D-053, amended). No halo: the chalk token is light enough to hold 3:1 on the dark screens and on paper. The filter's values are SVG attributes in source-image pixels, the one place visual values live outside `tokens.css`. Labels and margin notes beside the marks stay in `--color-accent`, Geist Mono, without chalk.

**Chalk drawings** (`ChalkDrawing.astro`; D-045, D-053, amended 2026-12-15): `podium` and `camera`, one per rule at most, from 1200px, in the gap between the phone and the content edge. `--drawing-width` 300px is the most a drawing takes; in a narrower gap it takes the gap less `--space-5` on each side. One viewBox unit is one source pixel of the marks, so the stroke and the filter are theirs; a drawing shown smaller than that scale shrinks its stroke and grain with it. The chalk is static; what animates is a cover over it, the same strokes in `--color-bg` at three times the width, so a drawing must sit on flat paper. Its label sits `--space-2` under it, in the label role and `--color-text-muted`. Drawing and label are `aria-hidden`.

`--radius-sm: 4px` — the only interface radius (D-044: 0–4px). Most surfaces are square.

**The drawn cards of the Home are exempt** (D-054): `--radius-drawing` 18px, a 2px outline in `--color-outline`, on `--color-surface`.

**The three screens of UniTogether's test are exempt** (D-058): `--radius-drawing`, on `--color-bg`. In `tokens.css` under their own heading: `--test-node` 44px, the numbered points; `--test-screen` 384px, a screen's least height; `--test-width` 460px, the most it takes where they stack; `--test-button` 260px, the most its button takes; `--letter-average` 92px; the switch, `--switch-width` 60px by `--switch-height` 34px. `--letter-grown` 130px is the lettering that grew, in the drawing of what the test showed.

**The phone outline is exempt** (D-052): it is a drawn device illustration, not interface, in `--color-outline`. Its geometry is tokenised: `--phone-width` 282px, `--phone-ratio` 1170 / 2402, `--phone-ratio-full` 1170 / 2532 for a screenshot whose status bar is covered rather than cropped (`PhoneFigure` picks it from the image's own size, and any other size fails the build), `--phone-padding` 7px, `--phone-radius` 46px, `--phone-screen-radius` 37px. In the rules section, `--phone-width-rule` 320px applies from 1200px, where each phone starts half way down the one before it (D-045, amended 2026-12-14). It is a generic outline, never a simulated device of a real brand (D-046).

**The drawings of the Home** (D-054), in `tokens.css` under their own heading: `--tree-unit`, a 120th of `--text-hero`, scales the forks with the sentence; `--tree-width` 336 units, from the tree's line to the content's right edge; `--tree-line` 1.25px, and `--tree-light` 3.5px for the light that runs along it; `--tree-dim` 0.22 for the other branches' lines while one is hovered; nodes 14px, leaves 4px, halos 44px at `--halo-rest` 0.45; ticks 18px; `--tree-indent` 32px; `--tree-gap` 48px between branches. In the cards, `--card-height` 256px at least, `--seat` 18px, `--radius-drawing-inner` 10px. The forks' curves are SVG paths in `HomeTree.astro`, as the chalk drawings' are in theirs. The underline of "worth" is the chalk underline at 4.5 to 7px.

## Elevation

None. No shadows (D-044). The halo of the Home's points of light is a glow, not elevation.

---

## Motion

No library (D-048): CSS transitions, scroll-driven animations and the View Transitions API only. An inline observer decides when an entrance starts; every entrance runs once per page load (D-053). On the Home three blocks loop, and a control pauses them (D-053, amended). The stage drawings play once when they enter the view, and again on hover or tap (D-056).

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | `120ms` | Colour, opacity, small state changes |
| `--duration-base` | `200ms` | Hover, focus, the close arrow |
| `--duration-slow` | `320ms` | Entrances, larger movements |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `--ease-out-strong` | `cubic-bezier(0.23, 1, 0.32, 1)` | The close arrow |
| `--nudge` | `8px` | How far the close arrow moves; a phone figure's hover lift |
| `--duration-underline` | `380ms` | The chalk underline of a navigation link, on hover |
| `--loop-tree` | `6.5s` | The light that runs through the Home's tree |
| `--loop-phone` | `10s` | The Home's phone, from Fig. 1 to Fig. 2 |
| `--loop-cards` | `15s` | The three drawn cards, 5s each |
| `--tree-step` | a 24th of `--loop-tree` | The time the light takes to cross one stretch of the tree |
| `--delay-tree` | `1150ms` | When the tree starts to grow out of the sentence's emphasis |
| `--delay-loop-tree` / `--delay-loop-phone` | `2350ms` / `1200ms` | When those loops start, after the entrances |
| `--stagger-line` / `--stagger-branch` | `90ms` / `140ms` | Between the lines of the Home's sentence; between the tree's branches |
| `--duration-entrance` | `900ms` | Title words, the phone of Fig. 1 |
| `--duration-reveal` | `700ms` | Rows, the lead, a rule's text |
| `--duration-draw` | `600ms` | Underlines, strikes, annotations, chalk drawings |
| `--duration-count` | `1600ms` | The standing figures counting up; the ring that leaves the points of today |
| `--beat` | `400ms` | The unit of a stage drawing: its parts start and last in beats |
| `--duration-light` | `3500ms` | The light that runs down the line of `/journey`, once |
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

`prefers-reduced-motion: reduce` is honoured globally: entrances and drawn marks become 200ms opacity fades; no transform, clip or drawing; hovers change colour only; counters show their final values. Without JavaScript every element is in its final state (D-053). On the Home, reduced motion shows the final states at once. Loops do not run in either case, and their pause control is not shown. A block marked `data-loop` runs only while it is on screen and the visit is not paused (`base.css`, `PauseMotion.astro`). No information depends on motion.

---

## Interaction States

Required for every interactive element: **default, hover, focus, active** — plus **current** for navigation.

**Focus** — `outline: 2px solid var(--color-accent); outline-offset: 2px`, applied via `:focus-visible`. Focus is never removed.

**Hover** — only under `(hover: hover) and (pointer: fine)`. Colour, a small translation, a growing underline or a 1.04 image zoom inside its frame; never a shadow or a layout shift.

**Current destination** — keeps its chalk underline drawn (D-055).

**Touch targets** — minimum 44×44px, `--target-min`. The wordmark links wrap the wordmark and the full name, and meet the minimum on their own (D-051). Links inside a sentence use WCAG 2.5.5's inline exception (D-052). One exception by size: from 1200px wide and up to 820px high, the links among the leaves of the Home's tree are 28px high, `--tree-leaf-target` (D-060).

**Scrollbar** — hidden, on every page (D-060). Scrolling itself is untouched.

---

## Component System

Components are built from tokens and stay minimal.

**Header** — the wordmark and full name, linking home (D-051); the destinations that exist, in Instrument Serif, vertically centred with them (D-055); the language control; on project pages only, the reading-progress line. Below 900px the destinations take their own row, spread from margin to margin.

**Language control** (`LanguageLink.astro`, D-062) — ES / EN, always in that order, in Geist Mono at `--text-small`. The current language is ink at weight 500, and not a link; the other is muted, and the accent on hover. From 900px it follows the menu, behind a thin rule 24px high with `--space-6` on each side. Below, it is at the top right, level with the wordmark. The link's target is 44×44px, invisible and centred on its letters; the focus ring stays close to them. The header is as high as without it.

**Footer** — the colophon (D-047, D-055): wordmark and full name, the same links, a thin rule, the public email with its chalk underline drawn, LinkedIn, GitHub and the time in Madrid. Below 900px its two rows of links spread from margin to margin.

**Chalk underline** (`ChalkUnderline.astro`) — a stroke under a link or a word, through its own chalk filter. A label has no fixed width, so the drawing stretches along its length only; its height, and so its stroke, is fixed.

**Home** (D-054) — the sentence and the tree, Pidio with its app icon, its name and its phone, UniTogether with its cards. From 1200px the tree stands to the right of the sentence; below, it runs down the left margin.

The emphasis of the sentence can be a phrase, as in Spanish (D-062). It is kept on one line, over a chalk drawn for its width: 565px, against 232px for one word. Below `35em` a phrase takes a line of its own, and the last word goes under it. There the tree's line leaves the left end of the chalk, runs down 7px to the left of that word and bends into the tree's line at the bio. It is the tree's first stretch, so the light crosses it first.

**Journey** (D-056) — from 900px the map, whose lines are computed from the entries' dates at build time, then the way: a line down the centre with the drawing on one side and the text on the other, forking into three cards and ending in two halves. On the map a name takes the room up to the next name in its lane, less `--space-2`, and a second line when it does not fit (D-062). Below 900px, a list of `<details>`, one open at a time, then Pidio and AI. The branches of a fork are drawn by the cards they reach, so they land at any width.

**Stage drawing** (`components/drawings/`) — one image with one name. The chalk is static under a cover in the paper's colour that withdraws, with the ink drawn on top (D-053, amended).

**Work and Connect** (D-057) — a centred title in the hero role, then blocks that run from margin to margin: two halves on `/work`; the email, three ways, four languages and the courses on `/connect`.

**App icon** (`AppIcon.astro`) — a product's icon beside its name, sized by the name: `--icon-size` 0.95em, `--icon-radius` 0.2em. On the Home, `/work` and `/journey`. It takes the widest it is shown, so its file is never enlarged.

**Closing row** (`ClosingRow.astro`) — a link to the next page, whose line runs to the right margin.

**Pause control** — a 44px round button on `--color-surface`: from 1200px one, fixed in the right margin; below, one beside Journey and one beside Selected work, sharing one state (D-053, amended).

**Project page** — the anatomy of D-045: title block with Fig. 1 and the facts, the rules it keeps, each beside the screen that shows it (D-045, amended 2026-12-14), decisions with crossed-out alternatives, optionally three screens of it in use (D-045, amended 2026-12-21), where it stands, case close. A brief project may open with a playable test in the place of Fig. 1; its page is then centred, title, facts and close included, except that from 900px the close keeps its columns (D-058).

**Playable test** (`UniTogetherTest.astro`, D-058) — three drawn screens under three numbered points, each with a native control: a radio group, a checkbox shown as a button and a switch. No script: `:has()` draws every state from the inputs. Texts that change are stacked in one cell the size of the largest, so nothing moves; only the current one is visible, and so exposed to assistive technology. Each value is its own live region.

**Chalk tick** (`ChalkTick.astro`, D-058) — static chalk over a numbered point, under a cover in the paper's colour that withdraws when the task is done and returns if it is undone. Instant with reduced motion.

**Phone outline** — a figure: the screenshot inside a 2px ink outline (D-046), with its caption in the label style; a rule's figure adds its margin note in the accent. From 900px Fig. 1 sits flush with the content's right edge, where the header ends. Below 900px every phone, its caption and its note are centred in the column; running text stays left-aligned (D-045, amended), except on a page that opens with a test (D-058).

**Links** — clearly identifiable in prose: accent and underline.

**Forms** — none in v1. The controls of the playable test send nothing and keep nothing (D-058).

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
