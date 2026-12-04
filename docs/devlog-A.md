# Dev log: laptop A

One line per push: `HH:MM | stage | what changed | problem hit (if any)`

11:00 | S2 | Tokens (Midnight Ember preset: Inter/Playfair/JetBrains Mono), navbar, footer, bag/wishlist store, home hero product wheel (GSAP pinned scroll), product data, stub routes for B screens | none
11:03 | S2 | Hero wheel: 6 items with final copy + colours, mixed sans/serif headlines, Explore cursor; accent -> #5e61ff | 'font change' per item turned out to be a sans/serif mix within each headline
11:16 | S2 | Rebuilt home: dark theme, announcement bar, new navbar, 3D draggable product ring hero with tabs, perks marquee, manifesto scroll reveal + stats, full footer; Instrument Serif; blue cursor | first pass was light-themed with a flat wheel; reworked to the 3D ring and dark theme
11:46 | S3 | Diff pass: hero now timed (7 s per category, tab progress line) instead of scroll-pinned; bigger headline, full-width layout (smaller left margin), square logo, manifesto weight matches hero | had assumed scroll-driven from first description
11:56 | S3 | Cursor: replaced blue arrow with dot + chasing ring follower (rAF lerp), native cursor kept | first version used a coloured arrow; replaced with the follower
11:58 | S2 | Departments bento section (6 category cards, counts, icons), cursor EXPLORE state over cards, MagSafe image for accessories | none
12:01 | S3 | Diff: EXPLORE circle 64->80px; departments description left-aligned in the right column | none
12:16 | S3 | Fidelity pass: bigger ring + outlined NEXORA behind it, spread tabs, animated scroll line, Shop mega menu (white navbar), marquee/stats at hero weight, thin star separators, accent left-aligned section labels, footer icons + copyright + back to top | none
12:39 | S3 | Hero: scroll camera tilt, cursor parallax, particle canvas, reflective sheen, mirrored platform, centred outline wordmark, equal-width tabs, white CTA arrow; Magnet buttons; WHY NEXORA two-column with dividers; holo department cards | own implementations of React Bits-style effects (no copied library code) |
12:44 | S2 | The Edit section (3 tabs, 4 product cards, wishlist, + to Add to bag, see-all CTA); product catalogue rebuilt with brand/rating/MRP/tags; reusable ProductCard | none
12:51 | S3 | Diff: animated underline on Browse all categories, larger marquee text, holo foil uses each category's colour instead of rainbow | none
13:00 | S3 | Performance + apple-design pass: single paused rAF loop for hero, spring ring (grab mid-spin, flick momentum, 10px threshold), timer pauses on hover, cheap reflections, cached magnet rects with spring return, spring holo tilt, anchored shop menu, press feedback, time-based cursor/particles | site felt laggy: 5 always-on rAF loops, per-frame layout reads, box-reflect + blend modes on 3D cards
13:05 | S2 | Spotlight section (pinned scroll-driven horizontal carousel, 6 flagship cards with specs), glowing gradient scroll-progress bar, gradient footer line | grid 1fr column took the track's min-content width and collapsed the left column, which also made the pin distance 0; fixed with minmax(0,1fr)
13:08 | S2 | Launch offer section: dark card, live countdown, copy NEXORA10 code, Start shopping; SectionLabel light tone | none
13:15 | S3 | Diff: Spotlight cards enlarged to reference size, intro column scrolls with the strip, liquid-glass category pill, bottom progress bar | none
13:25 | S2 | Launch offer restyled (navy gradient, rolling digits, divider), perks row, partners marquee, testimonials, auto-hiding light navbar | none
13:35 | S3 | Departments ~15% taller; Edit cards lift/tilt/shadow and swap to a second image; up-right CTA arrow; shared useTilt hook; aligned price rows | cards without MRP misaligned the add buttons; reserved the MRP line
13:36 | S3 | Cursor label generalised via data-cursor: VIEW on Edit cards, OPEN on Spotlight cards | none
13:39 | S3 | Diff: Edit product tile is one white card (image + details + add) that lifts/tilts together; buttons opt out of the VIEW cursor | none
13:49 | S3 | Diff: Edit card transparent at rest, whole card lifts white on hover with Add revealed; perk icons spin 360 on hover; more spacing around partners + customers | none
13:53 | S3 | Netlify team ran out of deploy credits (~20 deploys); added build-skip rule for doc-only pushes and push-batching rule; moving the site to a teammate's Netlify account | Netlify credits exhausted, production deploys paused
13:58 | S4 | Fixed black screen + navigation crashes: effect returned scrollTo's Promise as cleanup; GSAP pin-spacer vs React unmount (wrapper div + layout effect); rAF loops touching detached refs | dev server showed a black screen; found via Playwright console capture
14:22 | S4 | Lag pass 2: hero card blur set per step with CSS fade instead of per-frame filters; title shadow moved out of the re-animating copy; fewer particles. Quote icon static + bigger | dev server is much slower than the production build; judge speed on npm run preview
15:05 | S4 | Offers page (Deals & Promotions, two promo cards with copy code); PC Builder (8 steps, compatibility rules, live power + price, Start again, Three.js model with open-up slider, zoom/reset); Shop catalogue with filters, New In -> filtered shop; light navbar on inner pages | 3D library doubled the bundle; lazy-loaded it on the PC Builder page only
15:17 | S4 | Product detail page; cart (filled/empty/placed) with promo codes, bundle saving and GST; wishlist; sign in, reset password, register; one shop page with query filters and pagination; navbar heart/bag/sign-in/search wired; logo slide-up hover | dev server served a stale stylesheet (new colour token missing); verified on a fresh production build
