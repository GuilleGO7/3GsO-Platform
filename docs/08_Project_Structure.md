---
Document Version: 2.0
Status: Approved
Purpose: Define the Astro repository structure, content model and naming conventions of the 3G'sO platform.
Last Updated: 2026-12-25
---

# Project Structure

This document owns the **repository layout, content model and naming conventions**, expressed for the confirmed Astro + TypeScript stack (`07_Technology_Architecture.md`).

The structure follows Astro's conventions rather than a generic framework layout. Where a generic structure and an Astro convention disagree, the Astro convention wins.

---

## Repository

The project identity is **`3GsO-Platform`**. The word "portfolio" is not used.

`3GsO-Platform` is an **independent Git repository**. It is not nested inside any other repository.

---

## Structure

This is the target structure for v1. What does not exist yet is created when it is first needed, not before — see Directories Deliberately Absent.

```
3GsO-Platform/
├── docs/                       Project documentation (source of truth)
├── public/                     Served verbatim, referenced by absolute URL
│   ├── fonts/                  Self-hosted woff2
│   ├── og/                     Static social preview images, 1200 × 630 (D-059)
│   ├── cv/                     The published CV, one PDF for each language (D-049, D-062)
│   ├── _headers                Security headers; read by Cloudflare, not served (D-059)
│   ├── favicon.svg             The icon
│   ├── favicon.ico             The same at 16, 32 and 48px
│   ├── apple-touch-icon.png    The same at 180px
│   └── robots.txt
├── src/
│   ├── assets/                 Processed and optimized by Astro
│   │   ├── images/
│   │   └── icons/
│   ├── components/             Reusable interface elements
│   │   ├── drawings/           The stage drawings, the CV's page and what a test showed (D-056, D-058)
│   │   └── sections/           Page-level composed blocks
│   ├── layouts/                BaseLayout, ProjectLayout
│   ├── pages/                  File-based routes
│   ├── content/                Markdown collections
│   │   ├── projects/
│   │   └── journey/
│   ├── data/                   Typed singletons and UI strings
│   ├── lib/                    Shared helpers
│   ├── styles/                 tokens.css, base.css, prose.css
│   └── content.config.ts       Collection schemas
├── .vscode/                    Editor recommendations, versioned on purpose
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── package-lock.json
├── wrangler.jsonc
├── .gitignore
├── CLAUDE.md
└── README.md
```

### `public/` vs `src/assets/`

This distinction is binding, because getting it wrong silently forfeits image optimization.

- **`public/`** — files served exactly as they are, referenced by absolute path: fonts, the icons, `robots.txt`, static social images, the published CV. The one exception is `_headers`, which Cloudflare reads and does not serve. The social images, `favicon.svg` and `apple-touch-icon.png` carry Content Credentials (C2PA), so they are never recompressed.
- **`src/assets/`** — anything Astro should process: all project imagery and photography, imported into components and rendered through `astro:assets`.

Project images always live in `src/assets/images/`. They are never placed in `public/`.

### Routes

`src/pages/` maps directly to the information architecture in `02_Experience_Architecture.md`:

```
src/pages/
├── index.astro                 /
├── work/
│   ├── index.astro             /work
│   └── [slug].astro            /work/[slug]
├── journey.astro               /journey
├── connect.astro               /connect
├── 404.astro
└── es/                         The same pages in Spanish (D-062)
    ├── index.astro             /es
    ├── proyectos/
    │   ├── index.astro         /es/proyectos
    │   └── [slug].astro        /es/proyectos/[slug]
    ├── trayectoria.astro       /es/trayectoria
    ├── contacto.astro          /es/contacto
    └── 404.astro
```

Five routes plus a designed `404`, in two languages, over two layouts (`BaseLayout`, `ProjectLayout`): twelve pages and two 404s. No route exists that is not in this list.

A file under `es/` only imports its page and shows it: the address gives the language. To add a page, add its file, the one under `es/`, and its pair of addresses in `src/data/nav.ts`. The build fails if one is missing.

Thinking is not in v1 (D-017, amended). When it is built it adds `src/pages/thinking/`, for `/thinking` and `/thinking/[slug]`, an article layout and `src/content/thinking/`.

### Directories Deliberately Absent

Each of these is created when its first real occupant exists, and not before:

| Absent | Why | Created when |
|---|---|---|
| `src/features/` | No feature is complex enough to isolate | A feature outgrows a component |
| `src/services/` | No external service is integrated | An integration exists |
| `src/types/` | Zod infers content types; other types live beside their use | Shared types exist that belong nowhere else |
| `tests/` | Nothing beyond presentation to test | Real logic or an e2e journey earns it |
| `scripts/` | No automation needed | A real script exists |
| `.github/` | Cloudflare builds on push; a failed build blocks deploy | A check is needed that the build does not perform |

`src/lib/` is created with its first genuinely shared helper, not preemptively.

---

## Content Model

Three collections, defined and validated in `src/content.config.ts`. Invalid content fails the build.

Each collection declares a `glob()` loader pointing at its directory under `src/content/`, alongside its Zod schema. The Content Layer API requires an explicit loader per collection; there is no implicit directory-to-collection mapping.

One entry holds both languages (D-062). In the lists below, `text` is a pair, `{ en, es }`, and both are required. `{ text, em? }` is a pair of those, and each `em` must occur in its own text. Everything else is a fact, written once. Inside braces, a field with words in it, such as `label`, `alt` or `title`, is a `text` too. A pair cannot be left half written. The limit is a new field: typed as a plain string, it counts as a fact and nothing asks for its Spanish. The files of `src/data/` go through `texts()` in `src/lib/lang.ts`, which asks for a pair everywhere except in the fields it is told are facts.

### `projects`

A discriminated union on `depth`. Both depths share:

```
title            string
summary          text, max 160     — search results and link previews
headline         { text, em? }     — em must occur in text
lead             text
role             text
period           { start: date, end?: date }
status           text
tech             string[]          — display names, shown as "Built with"
depth            'brief' | 'full'
featured         boolean
order            number
links            { live?, repo?, doc? }
cover            image()           — Fig. 1; required, unless a brief project opens with a test
coverAlt         text              — required with the cover
coverCaption     text              — required with the cover
coverMark        { box, leaderY, label }?  — the chalk loop on Fig. 1 (D-053)
icon             image()?          — the app icon, beside the name (D-057)
drawing          string?           — a stage drawing, on /work
note             text              — the line under the headline on /work
ogImage          string?           — social preview, a 1200 × 630 PNG in public/og/ (D-059)
draft            boolean
updated          date?
```

`depth: 'brief'` adds (D-058):

```
test             { screens: 'unitogether', heading: { text, em? }, lead,
                   tasks: { title, text }[3],
                   findings: { heading: { text, em? }, lead,
                               items: { title, text, drawing }[2] } }?
                                  — instead of the cover, never with it
standing         { measured: date, figures: { label, value }[],
                   halves: { title, text }[2] }?
```

`depth: 'full'` adds:

```
rulesLead        text              — the lead under "The rules it keeps"
rules            { label, rule, why, image: image(), alt, caption, note,
                   ring: { box, leaderY }, underline?,
                   drawing?: { kind: 'podium' | 'camera', label } }[]  — Fig. 2 onwards
decisions        { title, reason, figures?: number[],
                   ruledOut: { label, alternative } }[]       — figures must exist
standing         { measured: date,
                   figures: { label, value }[],
                   built, learning: { text, em? }, next }
inUse            { heading: { text, em? },
                   screens: { label, title, text, image: image(), alt }[3] }?
                                  — numbered after the rules' figures
```

The page follows the anatomy in `05_Content_Strategy.md` (D-045). A project is composed entirely from frontmatter and **must have an empty body**, at either depth, because a body is Markdown in one language only (D-062): `src/pages/work/[slug].astro` fails the build otherwise. Headings that every project page shares live in `src/data/ui.ts`.

**`depth` is the only difference between a project page and a case study.** There is no case-study collection, route or layout.

`coverAlt` is required by the schema wherever there is a cover, which makes missing alt text a build failure rather than an audit finding.

### `thinking`

Its schema is defined and it has no entries: Thinking is not in v1 (D-017, amended). Until its directory exists, the build prints one warning about it.

```
title            string
description      string
publishDate      date
updated          date?
tags             string[]
draft            boolean
```

### `journey`

```
title            text
kind             'education' | 'experience' | 'project' | 'milestone' | 'turning-point'
role             text
start            date
end              date?             — none while it goes on
precision        'month' | 'year'  — how its dates are shown
summary          text              — what it was
lesson           text              — what it taught
drawing          string            — one of the stage drawings
lane             integer           — its line on the map: 0 the degree, above or below it
place            'way' | 'fork' | 'close'  — on the line, in the fork of three, or at its end
relatedProjects  string[]          — project slugs
```

The order is the order of the dates. The map is computed from them (`src/lib/journey.ts`, D-056), and so is the room each name has on it (D-062).

`relatedProjects` powers contextual navigation as data rather than hardcoded links.

### `src/data/`

Typed singletons — not collections, because there is exactly one of each:

- **`profile.ts`** — name, the sentence, bio and AI line of the Home, location, email.
- **`journey.ts`** — the heading, lead and map name of `/journey`, and its AI block, which has no dates (D-056).
- **`connect.ts`** — the lead, the ways, the languages and the courses of `/connect` (D-057).
- **`home.ts`** — the Home's own strings: the leaves of its Journey branch, the heading of the selected work, the phone's captions, alts and mark (D-054).
- **`links.ts`** — external profiles.
- **`contact.ts`** — the ways to get in touch, as the Home's tree lists them: email, profiles and, once published, the CV.
- **`nav.ts`** — the destinations, with their name and their address in each language. It is the only place that pairs two addresses (D-062). Which ones exist is decided in `src/lib/published.ts`, which reads the files in `src/pages/` at build time (D-055).
- **`cv.ts`** — the path of the published CV in each language, or nothing while its PDF is not in `public/cv/` (D-049).
- **`unitogether.ts`** — what UniTogether's entry cannot own: its label and text on the Home, and the words inside its three cards and inside the three screens of its test (D-054, D-058).
- **`ui.ts`** — user-facing interface strings, kept out of components, in both languages.

Every text in these files is a pair, `{ en, es }` (D-062).

### Absent Content Types

`experience/` and `about/` do not exist. Experience and education are `journey` entries distinguished by `kind`; the About narrative lives in `profile.ts`. This resolves the taxonomy definitively — see `02_Experience_Architecture.md`.

---

## Naming Conventions

| Kind | Convention | Example |
|---|---|---|
| Components, layouts | PascalCase `.astro` | `ProjectCard.astro` |
| Routes | lowercase, kebab-case | `src/pages/work/[slug].astro` |
| Content entries | kebab-case `.md`, filename = URL slug | `unitogether.md` → `/work/unitogether` |
| Data, helpers | camelCase `.ts` | `profile.ts`, `formatPeriod.ts` |
| CSS custom properties | kebab-case, role-named | `--color-text-muted` |

Component names describe responsibility: `ProjectCard`, not `Card`. Folder names describe responsibility, not implementation.

One convention per category, applied consistently.

---

## Component Structure

Astro components are single-file: markup, scoped `<style>` and any component script live together. **No separate stylesheet file per component** — this resolves the previous ambiguity between global and co-located styles.

Global tokens and base styles live in `src/styles/`. Everything else is scoped to its component.

A component gets its own directory only if it genuinely splits into multiple files. Most will not.

### Component Rules

- One clear responsibility.
- Consume tokens; never define raw visual values.
- Accessible by construction.
- No unrelated data access or business logic.
- Reusable where reuse is real, not anticipated.

---

## File Organization

Files are organized by responsibility, not convenience.

**Locality** — strongly coupled code stays together. Code is promoted to a shared location when it is genuinely reused, not when it might be.

**Duplication** — duplication is not automatically removed. An abstraction must earn its existence through real reuse or real consistency benefit.

---

## Separation of Concerns

The repository maintains clear separation between presentation, content, configuration and infrastructure.

A component does not reach into content directly when a layout or page can pass it. Content carries no presentation markup. Configuration stays out of components.

This separation is pragmatic. It is not an architectural constraint for its own sake.

---

## Configuration

`astro.config.mjs`, `tsconfig.json`, `package.json`, `package-lock.json` and `wrangler.jsonc` live at the repository root.

Secrets are never committed. None exist in v1. If one is needed, it lives in an environment variable, never in the repository. `.env` is gitignored.

---

## Documentation

Project documentation lives in `docs/` and is version-controlled with the project:

```
docs/
├── 00_Project_Vision.md
├── 01_Brand_Identity.md
├── 02_Experience_Architecture.md
├── 03_User_Journey.md
├── 04_Visual_System.md
├── 05_Content_Strategy.md
├── 06_Design_System.md
├── 07_Technology_Architecture.md
├── 08_Project_Structure.md
├── 09_Feature_Specification.md
├── 10_Implementation_Roadmap.md
├── 11_Technical_Standards.md
├── 12_Decision_Record.md
└── 13_Working_Method.md
```

Working material that is not documentation — source PDFs, the CV, raw screenshots, visual references — stays outside the repository or is gitignored. It is not part of the platform. The one exception is the published CV, the two PDFs in `public/cv/` (D-049); their source stays outside.

---

## Structure Rules

- `3GsO-Platform` is the project identity; "portfolio" is not used.
- The repository is independent and standalone.
- Application code lives in `src/`.
- Content lives in `src/content/` as Markdown, separate from presentation.
- Optimized assets in `src/assets/`; verbatim files in `public/`.
- Follow Astro conventions rather than generic framework conventions.
- One naming convention per category.
- Create a directory when a real responsibility arrives, never in advance.
- Avoid unnecessary nesting and unnecessary abstraction.
- Never commit secrets.
- Let the structure evolve as the platform grows.
