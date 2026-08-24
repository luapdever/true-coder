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
