# Studio Halden — Next.js sample architecture portfolio

A restrained portfolio for an architecture practice: a fixed slim side rail,
a masked-type hero, a filterable six-project index with a hover preview and
in-place expansion, a studio section with a proximity-weighted statement, a
four-stage process drawn by a scroll beam, and a contact/footer with a short
enquiry form. It is a **portfolio template** — the practice and projects are
fictional sample data, and the photography is reference imagery.

- Sector: Portfolio / architecture practice
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 + shadcn/ui, Motion, GSAP + ScrollTrigger, Animate UI primitives, React Bits, Magic UI, Aceternity UI
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles, images)
- Local dev: `npm install` then `npm run dev` at <http://localhost:3000/studio-halden/>
- Build: `npm run build` (runs `next build` with static export, writes `out/`, then publishes the exported files to this folder's root for GitHub Pages)
- No external requests: fonts are system stacks plus one self-hosted variable font (`app/src/assets/roboto-flex.woff2`); photography is local WebP.

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Studio Halden |
| One-liner | Buildings that hold their silence. |
| Audience | Private clients with a site, and municipalities commissioning small public buildings. |
| Tone | Unhurried, exact, allergic to adjectives. Says "we" rarely and "the site" often. |
| Palette | Paper `#F4F1E9`, stone `#E9E4D7`, stone-2 `#DDD7C8`, ink `#171712`, ink-soft `#3E3C32`, muted `#666153`, line `#C9C2B1`, timber `#8A7A62`, timber-deep `#6C5D48`, moss `#3F4436` |
| Type | Helvetica Neue in UI; Iowan Old Style / Palatino for display; ui-monospace for coordinates and captions; self-hosted Roboto Flex for VariableProximity |
| Shape | Square plates, 1px hairlines, no glass, no glow, no shadows |

### Screen inventory

1. **Side rail** — fixed slim desktop rail with wordmark, Works / Studio / Process / Contact, and Oslo coordinate. Becomes a top bar under 960px.
2. **Hero** — MaskedHeading with the church photograph through the type, slow clip-path uncover and scale, scroll parallax, DiaTextReveal eyebrow and intro, static mono caption with reference coordinate `58°09′N 8°01′E`, and a hairline "Index" cue.
3. **Selected works** — six-row FlowingMenu index, filters (All, Houses, Churches, Public), year sort, fixed hover/focus preview with image, coordinates and photographer credit, GSAP row hairlines, and one-at-a-time Motion in-place expansion. Rows carry name, place, year, type, status and coordinates in mono.
4. **The studio** — "Small on purpose." with VariableProximity, pinned-caption ParallaxImage by Ron Lach, Motion Grid entrance, four hairline facts rows with linked awards, and a flagged people list.
5. **Process** — TracingBeam down the left margin; four stages light as the beam reaches them; no fake drawings or photos.
6. **Contact** — large serif email with hover underline and copy button, Oslo and Ålesund addresses and phones, and an underline-field enquiry form with validation and an honest success state.
7. **Footer** — giant outlined "HALDEN" TextHoverEffect, large email and copy button, both studio addresses and coordinates, copyright, and photography credits.

### Sample projects

| # | Project | Filter | Type | Place | Year | Status | Area |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Church in Voise | Churches | Church | Voise | 2019 | Completed 2019 | 420 m² |
| 02 | House on the Hill | Houses | House | Ålesund | 2022 | Completed 2022 | 210 m² |
| 03 | Atelier Nord | All only | Workspace | Oslo | 2024 | Completed 2024 | 860 m² |
| 04 | Library at Eid | Public | Library | Eid | 2021 | Completed 2021 | 1,450 m² |
| 05 | Pavilion for a Fjord | Public | Pavilion | Geiranger | 2023 | Temporary, 2023 | 60 m² |
| 06 | Halden Tower | Public | Adaptive reuse | Oslo | 2026 | In progress, 2026 | 3,200 m² |

Studio facts: founded 2014, seven people including two model-makers, Oslo and Ålesund. Awards: Norsk Arkitekturpris 2021 (links to Church in Voise) and Treprisen 2024 (links to Atelier Nord).

## Components installed

| Library | Component | Where it is used |
| --- | --- | --- |
| React Bits | `FlowingMenu` | Selected works index rows, liquid band, static touch thumbnails, row hover/focus hooks. Patched for project numbers, hover callbacks and semantic classes. |
| React Bits | `MaskedHeading` | Hero headline "Buildings that hold their silence." |
| React Bits | `ScrollFloat` | Section headings for Works, Process and Contact; accepts `id` for `aria-labelledby`. |
| React Bits | `VariableProximity` | Studio headline "Small on purpose."; patched to use the local Roboto Flex font. |
| React Bits | `LineSidebar` | Fixed side rail; patched for controlled active index and accessible buttons. |
| React Bits | `ScrollStack` | Installed, not used: Process uses TracingBeam because the stages have no real model photography. |
| React Bits | `ChapterRail`, `StrokeText` | Installed, not used: LineSidebar won for navigation; MaskedHeading stayed legible. |
| Magic UI | `DiaTextReveal` | "Est. 2014, Oslo, Norway" and hero intro paragraph, stone/timber colour band. |
| Magic UI | `KineticText`, `PixelImage`, `ScrollBasedVelocity` | Installed, not used: no brief section needed their motion, and generic kinetic/velocity effects would fight the restraint. |
| Aceternity UI | `TracingBeam` | Process section; patched to a solid scroll-drawn hairline with a stone/ink palette. |
| Aceternity UI | `ParallaxScroll` | Studio photograph via added single-image `ParallaxImage` export with pinned caption. |
| Aceternity UI | `TextHoverEffect` | Footer "HALDEN"; patched to serif, stone/timber gradient and reduced-motion final state. |
| Aceternity UI | `SvgMaskEffect` | Installed, not used: no real plan drawing exists; skipped rather than faking one. |
| Aceternity UI | `Compare` | Installed, not used: no model/built photo pair of the same project exists. |
| Animate UI | `MotionGrid` + `MotionGridCells` | Studio facts entrance; loops twice then freezes on the final plan-like frame. |
| Animate UI | `SplittingText` | Hero scroll cue "Index". |
| Animate UI | `PinnedList` | Installed, not used: single-open expansion uses Motion `AnimatePresence` + `layoutId`. |
| Animate UI | `PageTransition` | Installed, not used: there are no separate project routes; expansion is in place with a Motion image morph. |
| GSAP | `gsap`, `@gsap/react`, `ScrollTrigger` | Registered in `app/src/gsap.js`; hero uncover/parallax, kicker hairlines, index row dividers, background stone scrub, process stage lighting. |
| Motion | `motion` | Preview crossfade, filter underline, expansion presence/layout, image `layoutId` morph, `MotionConfig reducedMotion="user"`. |

### Process: TracingBeam, not ScrollStack

TracingBeam was chosen because the four stages have no real model or site
photography. Stacked cards would need imagery to feel honest; the beam draws a
single line and lets the stage titles light as it reaches them. ScrollStack is
installed and available if real model photographs are added later.

## Data honesty

- The six projects, studio, awards and clients are the source template's fictional sample data; no new projects, awards, clients or statistics were invented.
- `Visitors 112,000` and `Carbon 61%` from the old draft are removed.
- Site notes are missing for all six projects and flagged in each expanded row.
- No plan drawing exists, so the church does not use SvgMaskEffect and the gap is flagged.
- No model/built photo pair exists, so Compare is skipped and flagged.
- Partner and model-maker names are not in the source data; the four people rows are flagged "Name not recorded — data needed." with a note that there are seven people.
- Ålesund phone is not recorded and is flagged; Oslo phone `+47 22 44 18 30` and both addresses are shown.
- The awards in the Studio facts link to the project row they were for (`#work-voise`, `#work-atelier`).
- Coordinates are town coordinates, not surveyed site coordinates; this is stated in expansions and the footer.
- The enquiry form is a client-side demo: it validates, shows an honest success message and sends/stores nothing. Copy email uses the clipboard API with a plain-text fallback message.
- Hero reference coordinate `58°09′N 8°01′E` appears once on the page; project rows and previews use their own town coordinates.

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, tiny `js` class boot script for the no-JS fallback, global CSS import. |
| `app/page.jsx` | Renders the Studio Halden app. |
| `app/icon.svg` | Favicon. |
| `next.config.mjs` | Static export, `/studio-halden` base path and unoptimized images. |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin. |
| `components.json` | shadcn/ui configuration with Magic UI, Aceternity, React Bits and Animate UI registries. |
| `components/` | Installed React Bits components and patched Aceternity components. |
| `components/ui/` | Installed Magic UI and Aceternity components. |
| `lib/utils.js` | shadcn/ui `cn` helper. |
| `app/src/App.jsx` | Page shell, background stone scrub, fixed rail, active-section observer. |
| `app/src/components/` | Header, Hero, WorkIndex, HoverPreview, WorkExpansion, StudioSection, ProcessSection, ContactSection, SiteFooter, Kicker, SectionHeading, CopyEmail, EnquiryForm. |
| `app/src/content.js` | Six projects, studio facts, partners, addresses, awards, process steps, notes. |
| `app/src/gsap.js` | Registers GSAP `ScrollTrigger` and exports `useGSAP`. |
| `app/src/styles.css` | All page styles, tokens and responsive/reduced-motion rules. |
| `app/src/assets/` | Source photographs and Roboto Flex. |

`next.config.mjs` sets `output: "export"` and the `/studio-halden` base path so
the static export works at the GitHub Pages project URL. `scripts/publish.mjs`
copies the exported files from `out/` into the repo root. Those root files are
generated — edit `app/` instead. Keep the exported root files committed so
GitHub Pages continues to serve the site directly from `main`.

## No-JavaScript behaviour

The static export prerenders all six project rows as real anchor links. Without
JavaScript, a row opens its project detail through CSS `:target` from a hidden
fallback article below the index. With JavaScript, the inline boot script adds
`html.js`, the fallbacks stay hidden, and the same anchors open the Motion
expansion. Filters, sort, form and rail navigation require JavaScript.

## Motion and reduced motion

- Hero: clip-path uncover over 1.8s, image scale 1.06 → 1, scrubbed parallax, static caption.
- Index: FlowingMenu band with slow marquee, GSAP row hairline draw-in, Motion preview crossfade with slight scale, Motion `layoutId` image morph into the expansion.
- Studio: VariableProximity weight 350 → 560 within a 170px radius; ParallaxImage; MotionGrid entrance stops on its final frame.
- Process: TracingBeam line draws with scroll; stages light from 0.28 to 1 opacity.
- Footer/contact: email underline scaleX on hover/focus; submit fill sweep; HALDEN stroke gradient reveal on hover.
- Background: pale stone layer opacity scrubbed over the page.
- `prefers-reduced-motion: reduce`: no clip/parallax/scrub/pin, no liquid band or hover preview, final grid frame, static thumbnails, fully readable rows and working expansion, instant transitions.

## Make it yours

- Projects and studio data: edit `app/src/content.js`. Replace the flagged `null` fields with real site notes, a plan image, partner names and the Ålesund phone; add `plan` and use SvgMaskEffect only when a real drawing exists.
- Photography: replace files in `app/src/assets/`, update imports in `app/src/content.js`, and update credits in `ASSETS.md`, `content.js` and the footer summary.
- Palette and type: tokens at the top of `app/src/styles.css`.
- Deploy: run `npm run build`, then commit the source and the generated root export. GitHub Pages serves the root.

## Photography

Eight locally hosted Pexels photographs, all free under the Pexels license.
Source pages, photographers and crops are listed in [`ASSETS.md`](ASSETS.md).
Studio Halden is fictional; the photographs are reference architecture, not built
work by the studio.

## Limits

No CMS, no routing per project, no real form backend, no analytics. The hover
preview and liquid band are pointer-and-desktop enhancements; touch and reduced
motion use thumbnails. Replace the reference photographs and flagged fields with
real practice material before a real pitch.
