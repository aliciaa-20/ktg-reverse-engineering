# KTG UI Reverse Engineering Challenge

We recreate a reference website **from spoken descriptions only**, 10:00–3:00 on event day, and submit a repo link, a Netlify link, screenshots and a short report. The full process is in [docs/PROCESS.md](docs/PROCESS.md).

## Team and laptops
- **Describer**: sits at the viewing laptop (organiser-locked fullscreen session). Describes; never codes.
- **Dev A**: this laptop. Owns the shared files (see Ownership).
- **Dev B**: second laptop. Owns the screens assigned to B in `docs/spec/00-sitemap.md`.

Every Claude Code session should know which laptop it is on. If you don't know, ask "Dev A or Dev B?" once, before the first push.

## Judging (what we optimise for)
| Criterion | % |
|---|---|
| Visual similarity + functionality features | 40 (tie-breaker) |
| Layout + component accuracy | 20 |
| Functional accuracy | 15 |
| Responsiveness | 10 |
| Typography, colours, spacing | 10 |
| Code quality | 5 |

Priority when time is short: **every screen exists > looks right > interactions work > responsive polish**. A rough screen beats a missing one.

## Hard rules
- **Never** open, fetch, scrape or inspect the reference site from a dev laptop, and never try to reach it from code or tools. Build only from `docs/spec/`. (Event rules 1, 4, 7: breaking this disqualifies us.)
- No pre-built templates or clones of the target site. Writing our own components from the spec is the whole point.
- If the spec doesn't say something, don't invent detail: build the obvious default, mark it `{/* TODO(spec): question */}`, and list the question for the describer.
- No secrets in the repo.
- **Never mention images, photos, screenshots or sources** we were given anywhere in the repo (report, README, docs, devlogs, commit messages). Describe what was built, not how we learned what to build.

## Stack and layout
Vite + React 19 + React Router + Tailwind v4 (`@tailwindcss/vite`). Netlify deploys automatically from `main` (`netlify.toml`).

```
src/index.css        design tokens in @theme (colours, fonts, radius, shadow): from docs/spec/01-tokens.md
src/App.jsx          routes
src/routes.json      {path, name} per route: used by the screenshot script; keep in sync with App.jsx
src/components/      shared UI: Layout (nav/footer), Button, Card, Modal…: one component per file
src/screens/         one file per screen, named after the spec file (pricing.md -> Pricing.jsx)
src/data/            mock content as JS arrays/objects; components map over them
docs/spec/           sitemap, tokens, screens/<screen>.md, diffs/<screen>.md
docs/FEATURES.md     checklist the judges' criteria map to: kept current by /push-update
docs/devlog-A.md, devlog-B.md   one line per push, per laptop
```

## Code conventions (code quality is 5%; keep it cheap)
- Use token classes (`bg-primary`, `text-muted`, `rounded-card`, `font-heading`), not raw hex in components. A colour that isn't a token yet is added to `@theme` first.
- Tailwind's default spacing/type scale for sizes; arbitrary values (`text-[44px]`) only when the spec demands them.
- Mobile-first responsive classes (`md:`, `lg:`). Every screen must not overflow sideways at 375px.
- Reuse a component the second time a pattern appears, not before.
- Interactions use React state; no extra libraries unless one saves real time (ask first).
- Images: use neutral placeholders (`https://placehold.co/600x400`) or inline SVG/emoji icons matching the description.

## Ownership (avoids merge conflicts)
- Dev A only: `src/App.jsx`, `src/routes.json`, `src/index.css`, `index.html`, `src/components/Layout.jsx`, shared components, `README.md`.
- Dev B: their screens in `src/screens/` and components used only by those screens.
- Dev B needing a route or token: tell Dev A (one line in chat), or add it in a commit of its own that touches nothing else.

## Git workflow
- `git pull --rebase` before starting work and before every push.
- Push only through `/push-update`. It builds, updates FEATURES.md, the devlog and README, then pushes.
- **Netlify deploys cost credits** (the first team ran out after ~20 deploys). Batch work: push about every 15 minutes, not after every small fix. Doc-only pushes are skipped by the `ignore` rule in `netlify.toml`.
- At the freeze (2:20) Dev A runs `/final-submit`.

## Skills
Our workflow:
- `/build-screen <screen>`: build or update a screen from its spec and diff notes.
- `/push-update`: build check, update the submission files, commit, push.
- `/final-submit`: screenshots, REPORT.md + PDF, submission checklist.

Design skills (`frontend-design` plugin, `ui-ux-pro-max`, `unslop`, `apple-design`, `transitions-dev`, `transitions-polish`): **the spec always wins.** We score on matching the reference, not on good taste. These skills want to pick their own palettes, fonts, copy and motion; never let them change anything the describer described. Use them only to fill gaps the spec leaves open:
- hover/focus/press states, transitions and modal/drawer motion that the describer could only roughly describe (`apple-design`, `ui-ux-pro-max --stack react`)
- `transitions-dev`: the first choice when the describer reports a dropdown, modal, accordion, toast, tabs, tooltip or toggle animating. Pick the recipe that matches what they saw, then adjust its timing to their description ("slow fade", "snappy")
- the inferred mobile layout when zoom isn't allowed (`ui-ux-pro-max`)
- a polish pass on code quality and consistent spacing in our own components (`frontend-design`)
- `unslop`: only for its spacing and alignment checks on our code. Never its colour, type, copy or visual passes, and **never** its `snapshot.mjs` (it fetches a live site; pointing it at the reference breaks the event rules).
