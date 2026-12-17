# Studio Halden — Next.js sample architecture portfolio

A sample portfolio for an architecture practice: a quiet hero, a six-project
index, a pointer-following preview on desktop, project sheets in a native
dialog, studio statement, process and contact. It is a **portfolio template** —
the practice is fictional, and the photography is reference imagery.

- Sector: Portfolio / architecture practice
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 + shadcn/ui, Motion for scroll-driven animation. No webfonts, no CDN, no runtime external requests.
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles, images)
- Local dev: `npm install` then `npm run dev` at <http://localhost:3000/studio-halden/>
- Build: `npm run build` (runs `next build` with static export, writes `out/`, then publishes the exported files to this folder's root for GitHub Pages)

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Studio Halden |
| One-liner | Buildings that hold their silence. |
| Audience | Private clients with a site, and municipalities commissioning small public buildings. |
| Tone | Unhurried, exact, allergic to adjectives. Says "we" rarely and "the site" often. |
| Palette | Bone `#EDEADF`, ink `#15150F`, muted `#6C6A5E`, olive `#3F4436` |
| Type | Helvetica Neue in UI; Iowan Old Style / Palatino for display |
| Shape | Square plates, 1px rules, no shadows except the dialog backdrop |

### Screen inventory

1. **Header** — serif wordmark with a small "Architecture · Oslo" line, four section links.
2. **Hero** — practice statement, photographed church, coordinates.
3. **Selected works** — index of six projects (number, name, type, place, year); rows open project sheets; hover preview on desktop.
4. **The studio** — model-making photograph, statement, four facts (founded, people, studios, awards).
5. **Process** — four numbered stages in four columns.
6. **Contact** — email, two addresses and the kind of work taken.
7. **Project dialog** — title, meta, brief, five facts, honest "reference imagery" footnote.

### Sample projects

| # | Project | Type | Place | Year | Area |
| --- | --- | --- | --- | --- | --- |
| 01 | Church in Voise | Cultural | Voise | 2019 | 420 m² |
| 02 | House on the Hill | Residential | Ålesund | 2022 | 210 m² |
| 03 | Atelier Nord | Workspace | Oslo | 2024 | 860 m² |
| 04 | Library at Eid | Public | Eid | 2021 | 1,450 m² |
| 05 | Pavilion for a Fjord | Installation | Geiranger | 2023 | 60 m² |
| 06 | Halden Tower | Adaptive reuse | Oslo | 2026 | 3,200 m² |

Studio facts: founded 2014, seven people, Oslo and Ålesund, Norsk Arkitekturpris 2021 and Treprisen 2024.

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, favicon and global CSS import. |
| `app/page.jsx` | Renders the Studio Halden app. |
| `app/icon.svg` | Favicon. |
| `next.config.mjs` | Static export, `/studio-halden` base path and unoptimized images. |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin. |
| `components.json` | shadcn/ui configuration. |
| `components/ui/button.jsx` | shadcn/ui Button, used for project rows, the menu button and the dialog close button. |
| `components/magicui/count-up.jsx` | Motion count-up for the founded year and process numbers. |
| `lib/utils.js` | shadcn/ui `cn` helper. |
| `app/src/App.jsx` | Client state: project dialog, hover preview, local gallery link. |
| `app/src/components/` | Header, hero, work index, studio, process, contact, footer, hover preview, dialog, drafting rail and section rule. |
| `app/src/content.js` | Project sheets and process steps. |
| `app/src/styles.css` | All page styles, Tailwind/shadcn theme tokens and motion states. |
| `app/src/assets/` | Source photographs. |

`next.config.mjs` sets `output: "export"` and the `/studio-halden` base path so
the static export works at the GitHub Pages project URL. `scripts/publish.mjs`
copies the exported files from `out/` into the repo root. Those root files are
generated — edit `app/` instead. Keep the exported root files committed so
GitHub Pages continues to serve the site directly from `main`.

## Motion

The scroll layer uses Motion and respects `prefers-reduced-motion` strictly:

- A drafting rail tracks scroll progress with a spring.
- The hero photograph has a scroll-linked parallax and a clip-path reveal; it still tilts toward a fine pointer.
- The work index header pins under the header while the rows scroll, and a scroll-linked rule fills across the index.
- Project rows and process steps wipe in with clip-path reveals, not simple fades.
- Section rules draw from left to right.
- The studio photograph sticks beside the studio copy and reveals with a clip-path.
- The founded year and process numbers count up when they enter view.
- The project sheet opens and closes with a short scale/slide transition in its native `<dialog>`.

Reduced motion removes the rail, parallax, clip reveals, count-ups and hover
preview; the page stays fully readable without them.

## What to show it for

Pitch this at architects, photographers and design studios: it demonstrates
restrained editorial layout, an index that stays legible on a phone, a native
`<dialog>` project sheet with keyboard support, a hover state that degrades away
on touch and under reduced motion, and photography that does not pretend to be a
rendering.

## Make it yours

- Projects: edit the objects in `app/src/content.js`; each needs `title`, `kind`, `place`, `year`, `meta`, `copy`, `image`, `alt` and `facts`.
- Photography: replace the files in `app/src/assets/` and update the imports in `app/src/content.js` and `app/src/components/Hero.jsx`; keep the `.plate` wrappers and their aspect ratios. Credits are in `ASSETS.md`.
- Brand: the wordmark, `.mark-sub`, the palette tokens in `app/src/styles.css` and the title in `app/layout.jsx`.
- Dialog: it uses `showModal()`, so Escape and focus return come for free; do not swap it for a `<div>` without reimplementing both.
- Deploy: run `npm run build`, then commit the source and the generated root export. GitHub Pages serves the root.

## Photography

The site uses eight locally hosted Pexels photographs, all free under the Pexels
license. Source pages, photographers and crops are listed in
[`ASSETS.md`](ASSETS.md). Studio Halden is fictional; the photographs are
reference architecture, not built work by the studio.

## Limits

No CMS, no routing per project, no image pipeline, no contact form (email only).
The hover preview is desktop-only by design, and the photographs are reference
imagery — replace them with the practice's own work before a real pitch.
