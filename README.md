# Fresnel AGLOSSI — one-page portfolio

A single 100svh stage that evolves as you scroll. The portrait is the constant;
sections arrive, leave and rearrange around it, and a thought bubble reacts to
whatever the visitor is pointing at.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP + ScrollTrigger ·
`lucide-react` (UI icons) + `react-icons` (brand marks). No emoji anywhere.

## How the scroll works

`PortfolioScene` pins one stage and drives a single scrubbed GSAP timeline.
The timeline is laid out in abstract *units* before anything animates:

```
scene i:  starts[i] ── hold ──▶ ends[i] ── exit ─▶
                                    └─ HANDOVER ─▶ starts[i+1]
```

- `UNIT_VH` converts one unit into scroll distance (0.85 × viewport height).
- Every scene exits while the next enters, so the two overlap for a beat.
- Because it is one scrubbed timeline, **every transition plays in reverse for
  free** when the visitor scrolls back up.
- Scenes are stacked absolutely and toggled with `autoAlpha`, so a hidden scene
  is also out of the tab order and the accessibility tree.

### Declaring an entrance

Scenes contain no animation code. Elements opt in with a data attribute:

```tsx
<p data-a="up">…</p>       // up · down · left · right · fade · scale · orbit · reveal · mask
```

`ENTRANCES` in `PortfolioScene.tsx` maps each keyword to a from/to pair, and the
timeline staggers whatever it finds in DOM order.

### The projects sub-timeline

`projects` holds a longer slice of the timeline (`1 + projects.length * 0.62`).
Inside that window the scroll position maps to an active project index, and
`ProjectsScene` plays a small case-study animation on each change.

## Themes

Two keys, both drawn from the same source palette:

|  | paper | ink | accent |
| --- | --- | --- | --- |
| light | `#fafafa` | `#121212` | `#244228` |
| dark | `#0f100f` | `#e9e5db` | `#07bc0c` |

Dark mode is the previous portfolio's own identity handed back: near-black
paper, warm sand type, and `#07bc0c` doing the talking.

Everything is CSS custom properties overridden under `[data-theme='dark']`, so
Tailwind utilities re-theme without any duplicated markup. A `dark:` variant is
registered against the attribute (not `prefers-color-scheme`) for the handful of
cases that need more than a colour swap — the portrait halo switches to
`mix-blend-screen` so it reads as emitted light, and project screenshots get a
`--shot-treatment` filter so bright product UIs don't glare.

### The switch

`ThemeToggle` reveals the incoming theme through a circle growing from the
button itself, so the change feels caused by the click:

- **Preferred** — `document.startViewTransition()` plus a `clip-path: circle()`
  keyframe (`--switch-x/y/r` are set from the button's rect). The whole page,
  portrait included, is wiped in place.
- **Fallback** — no View Transition API: GSAP paints the incoming background
  over the page from the same origin, swaps underneath, then dissolves. Same
  gesture, same origin, no API dependency.
- **Reduced motion** — swaps instantly.

The character reacts either way: the thought bubble picks up a line about the
new mode for a couple of seconds before handing back to the scene.

The choice persists in `localStorage`, falls back to `prefers-color-scheme`, and
is applied by an inline script in `index.html` before first paint so there is no
flash. That script mirrors `resolveTheme()` — keep the two in sync.

## The character

There is a single portrait asset, so "expressions" are played as micro-postures
— a tilt, a lift, a shift in contrast, and a wider or tighter plinth. See
`postures` in `components/Portrait.tsx`. Hovering any section, technology,
degree, experience or project sets a `Focus` on `StageContext`, which drives
both the posture and the thought bubble.

## Editing content

All copy and data live in `src/data/` and are free of UI:

| File | Holds |
| --- | --- |
| `profile.ts` | name, role, positioning, links, about copy, contact copy |
| `education.ts` | the two degrees, their status, annotation and thought |
| `experiences.ts` | Kea Medical / Open SI, plus `formatPeriod` |
| `skills.ts` | frontend, backend and engineering practices, each with a thought |
| `projects.ts` | featured case studies + the client-work list |
| `scenes.ts` | scene order, scroll weight, default thought, and where the portrait and bubble sit in each scene (desktop + compact) |

`scenes.ts` is the layout dial: `portrait` / `bubble` are desktop placements,
`portraitCompact` / `bubbleCompact` the mobile ones.

### Period display

`formatPeriod` renders `2025 → NOW` while the engagement is running and
`2025 → 2027` once the horizon has passed, with `Planned through 2027` shown as
a quiet annotation. Nothing to update by hand.

## Responsive

- **Desktop (≥1024px)** — full composition; the section index lives in a right
  gutter reserved by `lg:pr` on the scene shell.
- **Compact (<1024px)** — three fixed bands: content, thought bubble, character.
  `COMPACT_BAND` (in `components/Scene.tsx`) reserves the bottom, so nothing can
  ever land on the portrait. The section index collapses to one progress
  hairline; the floating navigation becomes a two-column list on the intro.

## SEO

> **Change the domain in three places** if this deploys anywhere other than
> `fresnel-aglossi.netlify.app`: the `<link rel="canonical">`, `og:url` /
> `og:image` / `twitter:image` in `index.html`, and `public/sitemap.xml` +
> `public/robots.txt`.

- Descriptive `<title>` and meta description carrying the positioning and the
  named technologies.
- Open Graph (`profile` type) and Twitter `summary_large_image`, pointing at
  `public/og-image.jpg` (1200×630, generated from the portrait and the same
  typefaces).
- `schema.org/Person` JSON-LD: job title, employers, `alumniOf`, `knowsAbout`,
  `knowsLanguage`, and `sameAs` for GitHub and LinkedIn.
- `robots.txt` and `sitemap.xml`.
- One `<h1>` (the intro name, with the role appended for screen readers) and an
  `<h2>` per scene. Where a label is rendered twice for wide/compact layouts,
  the duplicate is `aria-hidden` and the heading is declared once.
- `<noscript>` carries the essential content — the experience itself needs JS,
  and a crawler that does not execute it still gets the profile, the two roles,
  the stack and the contact links.

## Assets

- `public/portrait.png` — the cut-out portrait, carried over from the previous
  portfolio. It has a hard bottom crop, softened at runtime with a `mask-image`
  gradient.
- Typefaces are **Josefin Sans** and **Josefin Slab**, the same pair as the
  previous site, self-hosted via `@fontsource` so nothing waits on a CDN.
- Colours are the previous palette flipped to a light key: `#121212` ink,
  `#3f4e4f` soft ink, `#dcd7c9` sand, `#244228` accent, `#fafafa` paper.
- `public/projects/*.jpg` — screenshots captured from the live products.

### Known gaps in the screenshots

Two client sites no longer show the delivered work, so they are listed under
**Client work** rather than given a case study:

- `africainnov.netlify.app` now serves an internal ERP login, not the showcase
  site that was built.
- `refi.bj` is in maintenance mode.

Drop a real screenshot into `public/projects/` and move the entry from
`clientWork` into `projects` in `src/data/projects.ts` to promote it.
