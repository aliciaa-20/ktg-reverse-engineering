# Nexora: Implementation Report

**KTG UI Reverse Engineering Challenge** · Team: _team name and members_

**Live demo:** https://ktg-reverse-engineering.netlify.app/ · **Repository:** https://github.com/antiiiiny/ktg-reverse-engineering

Nexora is a recreated e-commerce storefront for smartphones, laptops, headphones, smartwatches, tablets and accessories. It has a cinematic dark landing page, light content sections and heavy motion design, built as a single-page React app.

## 1. Technologies and tools

| Tool | Used for |
|---|---|
| React 19 + Vite 7 | Component-based single-page app, fast dev server and production build |
| React Router 7 | Routes for Home, the Shop catalogue (categories, brands, New In and search as query filters), product pages, PC Builder, Offers, Cart, Wishlist, Sign in and Register |
| Tailwind CSS v4 | Styling through a central design-token theme (`@theme` in `src/index.css`) |
| GSAP + ScrollTrigger | Scroll-linked animation: pinned horizontal carousel, word-by-word text reveal, count-up stats |
| Lucide React | Icon set (navigation, product actions, perks, contact) |
| Custom spring physics (`src/lib/spring.js`) | Ring rotation, magnetic buttons and card tilt (damping/response springs) |
| Canvas 2D | Interactive particle field in the hero |
| Three.js | 3D model of the custom PC build, with an exploded "open up" view |
| Playwright | Automated screenshots and interaction checks during development |
| Netlify | Continuous deployment from GitHub |
| Claude Code | AI coding assistant for implementation, refactoring and debugging |
| Git + GitHub | Version control across two development laptops |

## 2. Design system

**Colour palette** (tokens in `src/index.css`)

| Role | Value |
|---|---|
| Page background (dark) | `#07070A` |
| Light sections | `#F3F3F5` |
| Primary text / ink | `#F5F5F7` on dark, `#0B0B0F` on light |
| Muted text | `#8A8A96` / `#B4B4BC` |
| Brand accent | `#5E61FF` |
| Brand gradient (scroll bar, footer line) | `#5E76FF → #B3B5FF → #FFC533`, 90° |
| Category colours | Smartphones `#5E61FF` · Laptops `#4089FF` · Headphones `#FFCC4A` · Smartwatches `#6DBD73` · Tablets `#D180BB` · Accessories `#61DFFF` |

The category colours carry through the whole experience: the hero label, the CTA arrow, the active card border, the platform glow, the tab progress line and the tinted holographic sheen on the department cards.

**Typography**
- **Inter** (600, tight tracking −0.045em) for headlines, section titles, stats and the marquee
- **Instrument Serif Italic** for contrast words such as *flagships*, *actually*, *held.* and *your first device.*
- **JetBrains Mono** (uppercase, wide tracking) for eyebrow labels ("—— THE EDIT"), counters, specs and meta text

**Shape and spacing:** large rounded cards (1.5–2.25rem radius), pill buttons and chips, a consistent `px-5 / md:px-8` page gutter, generous 6–9rem vertical rhythm between sections, and hairline dividers.

## 3. Order of building

1. **Foundation.** Vite + React + Tailwind scaffold, Netlify config, design tokens, Google Fonts, shared product catalogue, router with all five routes.
2. **Layout shell.** Announcement bar, navbar (logo, Shop mega-menu, links, search with `/` shortcut, wishlist and bag counters, Sign in), footer, bag and wishlist state (React context).
3. **Hero.** A 3D ring of product cards on a glowing platform, category copy that swaps with each item, category tabs, and the auto-advance timer.
4. **Content sections, top to bottom.** Perks marquee → "Why Nexora" statement with stats → Departments bento grid → The Edit (tabbed products) → Spotlight carousel → Launch offer → Perks row → Authorised partners → Customer testimonials.
5. **Colour and type pass.** Final palette, per-category colours, section label style, font weights matched across hero, marquee and stats.
6. **Interactions and dynamics.** Cursor follower with contextual labels, magnetic buttons, card tilt and lift, image swaps, holographic sheen, slot-machine countdown, copy-to-clipboard code, auto-hiding navbar.
7. **Motion refinement.** Spring physics, interruptible and flickable ring, anchored menus, press feedback (Apple fluid-interface principles).
8. **Performance and stability.** Paused off-screen animation loops, cheaper reflections, cached measurements, crash fixes on route changes.
9. **Inner pages.** Shop catalogue with filters (New In reuses it), Offers page with promo codes, and the PC Builder: parts data with compatibility rules first, then the step list, part cards and live price summary, then the Three.js model with its exploded view.
10. **Shopping flow.** One catalogue page driven by query filters with pagination; product detail pages; a bag that keeps colour, variant and quantity per line; the cart with promo codes, bundle saving and GST; wishlist; sign in, reset password and create account, all kept in the browser between visits.
11. **Final pass.** Fresh product and category visuals across the home page in the same moody, product-first style; an accessibility pass for reduced motion and reduced transparency; press feedback on every control.

## 4. React Bits components

These components follow React Bits patterns. We re-implemented each in-house so it fits our design tokens and stays light on performance:

| React Bits component | Where it is used |
|---|---|
| **Magnet** | Hero CTA, Sign in, newsletter submit and section CTAs drift toward the cursor and spring back |
| **Circular Carousel** | Hero: six product cards on a 3D ring set left of centre, so cards orbit behind the headline; only the front card stays in focus (the rest blur with distance); the camera tilts from level to top-down as the page scrolls |
| **Reflective Card** | Hero cards: a sheen that follows the cursor, plus mirror reflections on the platform |
| **Particles** | Hero background: a depth-layered particle field with cursor parallax |
| **Holo Card** | Department cards: gentle tilt with a holographic sheen tinted in each category's colour |
| **Footer (outlined wordmark)** | Outlined "nexora" wordmark behind the hero ring, and the gradient wordmark in the footer |

## 5. Animations and dynamics

- **Hero ring:** advances every 7 s with a progress line on the active tab, can be dragged, and a flick carries momentum. It pauses while hovered or dragged, and the copy swaps with a soft blur and rise.
- **Cursor:** a dot with a trailing ring that grows into a labelled circle: *EXPLORE* (departments), *VIEW* (products), *OPEN* (spotlight).
- **Scroll-linked:** a glowing gradient progress bar, a pinned horizontal Spotlight strip with its own progress bar, word-by-word text reveal and count-up stats.
- **Marquees:** two-direction perks ticker with star separators; a brand marquee that pauses on hover and fills the hovered brand.
- **Micro-interactions:**
  - The Shop mega-menu grows out of its trigger with a live preview card.
  - Product cards lift, tilt and crossfade to a second image, and "+" expands to "Add".
  - Perk icons spin 360° on hover; the "Browse all" link has an animated underline.
  - Countdown digits roll like a slot machine; the offer code copies to the clipboard.
  - The navbar hides on scroll down and returns as a light bar on scroll up.
  - The logo's N tile fills with the accent colour from the bottom on hover and drains back down on leave.
  - Shop menu icons carry each category's colour; Sign in turns blue on hover.

## 6. Responsiveness and code quality

- **Accessibility:** respects the system's reduced-motion setting (tilt, lift and magnetic pull switch off; animations stop) and reduced-transparency setting (blurred bars become solid); every control responds the moment it is pressed.
- **Layout:** mobile-first. Grids collapse to one or two columns, the Spotlight becomes a swipe carousel, the navbar collapses to a menu, and pointer-only effects switch off on touch devices.
- **Structure:**
  - One component per file in `src/components/`.
  - Screens in `src/screens/` and data in `src/data/`.
  - Reusable hooks and helpers in `src/lib/`.
  - All colours and fonts come from shared design tokens.

## 7. Challenges faced

| Challenge | How we handled it |
|---|---|
| The page felt laggy with many effects running at once | One animation loop for the hero that pauses off-screen and when the tab is hidden; no layout reads per frame; cheaper reflections instead of `box-reflect`; frame-rate-independent motion |
| Matching exact colours, fonts and spacing by eye | Centralised design tokens, then repeated fidelity passes section by section |
| Pinned scroll section crashed React when leaving the home page | Wrapped the pinned section and moved GSAP setup and cleanup into a layout effect, so the pin is undone before React removes the DOM |
| A blank screen in development | Traced to an effect returning `window.scrollTo`'s result as its cleanup; fixed and re-tested across every route |
| Hosting deploy limits | Added a build-skip rule for documentation-only commits and batched deployments |
| Keeping a custom PC build valid | Every part carries its specs (socket, memory type, size, wattage); each choice is checked against the parts already picked, clashing parts are dimmed with the reason, and checkout stays disabled until all eight parts fit together |
| A 3D model without slowing the site | Three.js loads only on the PC Builder page, and the scene redraws only while something is moving |
| Category links that felt like separate pages | Moved every filter into the address query of a single catalogue page, so switching category keeps scroll position and search text and never reloads the page |
| Two developers editing one codebase | File ownership rules, per-laptop dev logs and rebase-before-push |
