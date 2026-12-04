# Handoff
Last updated: 2026-12-04 · branch `main` · last commit `77d6437` (13 commits ahead of origin, NOT pushed; see Netlify below)

## State in one paragraph
KTG UI Reverse Engineering Challenge (event day 10:00–3:00, freeze 2:20). We are recreating "Nexora", a dark, motion-heavy electronics storefront, in Vite + React 19 + Tailwind v4 + GSAP.
- **Home page (`/`) is complete through to the footer** and has had many fidelity passes; the section order is in `docs/spec/screens/home.md`.
- **Shop (`/shop`, `/shop/:category`), New In, PC Builder and Offers are still title-only stubs** in `src/screens/`. This is the biggest scoring gap.
- The implementation report exists: `docs/REPORT.md` + `docs/REPORT.pdf`.

## Done this session (verified)
- **Home sections:** hero 3D ring, perks marquee, Why Nexora, Departments bento, The Edit, Spotlight, Launch offer, perks row, partners, testimonials, footer. Each was checked with Playwright screenshots at 1440/1920/mobile.
- **Crash fixes:** black screen (an effect returned `window.scrollTo`'s Promise as its cleanup), GSAP pin unmount crash (wrapper div + `useLayoutEffect` in `Spotlight.jsx`), and rAF loops touching detached refs. Verified by clicking through every route twice with zero console errors.
- **Performance pass:**
  - hero rAF loop pauses off-screen
  - Magnet caches its rect
  - cheap mirror reflections
  - card blur set per step
  - fewer particles
- `npm run build` passes.

## In flight / not verified
- **Uncommitted, not mine:** `src/components/Navbar.jsx` makes the navbar light on every route except `/`. It builds. Ask the user whether to commit it.
- **Lag:** the user reported lag. Dev server (:5173) vs production preview (:4173) was explained, but the user hasn't confirmed whether the preview feels smooth.
- Two background servers may still be running: `npm run dev -- --host` (:5173) and `vite preview` (:4173).

## Next steps (ordered)
1. **Netlify:** the original team ran out of deploy credits, so production deploys are paused. The user must import the public repo on a teammate's Netlify account. Then push all local commits in one go, and update the live URL in `README.md` and `docs/REPORT.md` (regenerate the PDF with `node scripts/report-pdf.mjs`).
2. **Build the four stub pages** with the existing pieces: `ProductCard` (`src/components/ProductCard.jsx`), catalogue helpers `byCategory`/`byTag`/`categoryName` (`src/data/products.js`) and `pcImage`. Brand filter links already go to `/shop?brand=x`. Match reference notes if the user sends them; otherwise build sensible versions in the same style.
3. Fill in the team name and members in `docs/REPORT.md`, then run `/final-submit` (screenshots, report PDF, checklist) before the deadline.

## User decisions and preferences to respect
- **Never mention images, photos, screenshots or sources** in anything in the repo: docs, report, devlogs, commit messages, this file. Describe what was built, not how we learned it. The rule is in `CLAUDE.md` and the skills.
- **Batch pushes:** each Netlify deploy costs credits, so push about every 15 minutes or at milestones. `netlify.toml` skips doc-only builds.
- **Match the reference; don't "improve" it.** The design skills (`unslop` etc.) only fill gaps (see `CLAUDE.md`).
- Category colours: phones `#5e61ff`, laptops `#4089ff`, headphones `#ffcc4a`, watches `#6dbd73`, tablets `#d180bb`, accessories `#61dfff`.
- Cursor labels: EXPLORE (departments), VIEW (The Edit cards), OPEN (Spotlight); buttons opt out with `data-cursor=""`.
- The hero auto-advances every 7 s (not scroll-driven). The stage sits left of centre, with only the front card in focus.
- Launch offer "Start shopping" uses a hover underline, not Magnet. Perk icons all spin when the perks card is hovered.

## Watch out for
- **GSAP pins:** wrap pinned sections in a plain div and use `useLayoutEffect`, or route changes crash.
- **Effects:** never write `useEffect(() => someCall())`; use braces.
- **rAF loops:** bail out if their refs are null.
- **Tailwind v4:** use the `@theme` tokens in `src/index.css` (`bg-paper`, `text-ink`, `text-accent`, `font-drama`, etc.).
- **Dev B** has not pushed anything; check `git pull` before editing shared files.
