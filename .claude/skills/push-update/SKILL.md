---
name: push-update
description: The only way to push in this repo. Checks the build, updates the submission files (FEATURES.md, this laptop's devlog, README), commits and pushes so Netlify redeploys. Use when the user says /push-update, "push", "deploy", "ship it" or "commit this".
---

# Push with submission files kept current

## 0. Which laptop
Laptop A or B decides the devlog file. If this session doesn't know yet, ask once: "Dev A or Dev B?".

## 1. Build must pass
Run `npm run build`. If it fails, fix it (or ask the user) before anything else. Never push a broken build: Netlify would keep the last good deploy and the live link would go stale.

## 2. Update the submission files
- **`docs/FEATURES.md`**: from the specs (`docs/spec/00-sitemap.md`, `docs/spec/screens/*.md`) and the code, make sure every screen, shared component and interaction in the specs has a row, with an honest status (✅ / 🟡 / ❌). Update "Known gaps".
- **`docs/devlog-<A|B>.md`**: append one line: `HH:MM | stage | what changed | problem hit (if any)`. Use the local time (`date +%H:%M`). Stage from the timeline in `docs/PROCESS.md` (S1–S5). Problems are worth recording: the report's "challenges" section comes from them.
- **`README.md`** (only on laptop A, so the two laptops never conflict there):
  - "Features implemented": short bullets grouped by screen, from FEATURES.md (✅ and 🟡 only).
  - Live demo URL: if still a placeholder, ask the user for the Netlify URL once and fill it in.

- **`docs/REPORT.md` + `docs/REPORT.pdf`** (laptop A): if the push adds or changes a visible feature, section, colour, font or animation, update the matching part of REPORT.md (design system, order of building, React Bits components, animations and dynamics, challenges). Keep it brief and written for the judges. Then regenerate the PDF with `node scripts/report-pdf.mjs` and read page 1 to check it rendered.
  - **Never** mention images, photos, screenshots of the reference, or any sources we were given, in the report or in any doc in the repo. Describe what was built and in what order, not how we learned what to build.

## 3. Commit and push
```bash
git add -A
git commit -m "<stage>: <short summary>"
git pull --rebase
git push
```
- Netlify deploys cost credits: only push when there is a visible change worth deploying (about every 15 minutes), otherwise commit and push with the next batch.
- On a rebase conflict: devlog files never conflict (one per laptop). For FEATURES.md, keep both sides' rows. For code, keep the owner's version of shared files (CLAUDE.md ownership) and tell the user what you resolved.
- Don't commit `.env`, `node_modules`, `dist`.

## 4. Report
Two lines: the commit summary, and "Netlify deploys in ~1 min: check <live URL>/<route just changed>".
