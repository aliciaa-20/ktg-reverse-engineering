---
name: final-submit
description: Produce the final submission. Screenshots of every route at 3 widths, docs/REPORT.md and REPORT.pdf, README with screenshots, and the submission checklist. Use at the 2:20 freeze, or when the user says /final-submit, "prepare submission" or "make the report".
---

# Final submission

Run on laptop A. Tell Dev B to push their last change with `/push-update` first and to stop pushing afterwards.

## 1. Sync and build
`git pull --rebase`, then `npm run build`. Fix errors first.

## 2. Screenshots
- Check `src/routes.json` lists every route in `src/App.jsx`; add any missing.
- Start the preview in the background: `npm run preview` (port 4173), then `node scripts/screenshots.mjs`.
  If the preview can't start, use the live site instead: `node scripts/screenshots.mjs <netlify-url>`.
- Stop the preview server. Files land in `docs/screenshots/<route>-<desktop|tablet|mobile>.png`.
- Look at 2–3 of them (Read the PNG) to check nothing is blank or broken. Fix anything broken and redo.

## 3. REPORT.md
`docs/REPORT.md` already exists and is kept current by `/push-update`: update it rather than rewriting from scratch (live URL, team, any features added since). **Never** mention images, photos, screenshots of the reference, or sources we were given.

Write `docs/REPORT.md`, **brief** (aim for 1–2 pages of text plus screenshots). Sources: `docs/devlog-A.md`, `docs/devlog-B.md`, `docs/FEATURES.md`, `docs/PROCESS.md`, `package.json`.

```
# <Site name> Recreation: Implementation Report
KTG UI Reverse Engineering Challenge · Team: <ask user for team name and members once>
Live demo: <url> · Repository: https://github.com/antiiiiny/ktg-reverse-engineering

## Technologies and tools
Table: tool, used for. (Vite, React 19, React Router, Tailwind CSS v4, Netlify, Playwright for screenshots, Claude Code as the AI coding assistant, Git/GitHub.)

## Development approach
How we worked under the rules: one locked viewing laptop, a describer, written specs (sitemap, tokens, per-screen), two devs in parallel with file ownership, diff passes against the live build.

## Development steps
Stage by stage (S1–S5) with times, drawn from both devlogs. A few bullets each.

## Key features implemented
From FEATURES.md, grouped by screen; include interactions and responsive behaviour. Say honestly what is partial.

## Challenges faced
From the "problem" column of the devlogs plus the structural ones (no DevTools on the viewing laptop, estimating colours/fonts/spacing by eye, responsive behaviour inferred because the session is locked to fullscreen, keeping two laptops in sync). Each with how we handled it.

## Screenshots
Desktop screenshot of each screen, plus one mobile, with image links: `![Home – desktop](screenshots/home-desktop.png)`.
```

Then `node scripts/report-pdf.mjs` → `docs/REPORT.pdf`. Open-check it by reading page 1.

## 4. README
Replace the "Screenshots" placeholder with desktop + mobile images of the main screens (`docs/screenshots/...`). Make sure the live URL, the features list and the report link are current.

## 5. Push
Commit and push as in `/push-update` (devlog line: `S5 | final submission files`). Wait for the deploy and confirm the live URL returns the new build (`curl -sI <url>` → 200).

## 6. Checklist for the user
Print this, filled in:
```
SUBMIT BEFORE 3:00
[ ] GitHub repo:      https://github.com/antiiiiny/ktg-reverse-engineering   (is it public? check in an incognito window)
[ ] Live demo:        <netlify url>     (open on a phone)
[ ] Screenshots:      docs/screenshots/ (<n> files), also in README
[ ] Report:           docs/REPORT.pdf   (and docs/REPORT.md)
```
Remind them: the repo must be **public** (or shared with the judges) before submitting.
