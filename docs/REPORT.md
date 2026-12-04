# Nexora: Implementation Report

**KTG UI Reverse Engineering Challenge** · Team: _team name and members_

**Live demo:** https://ktg-reverse-engineering-43n5.netlify.app/ · **Repository:** https://github.com/antiiiiny/ktg-reverse-engineering

Nexora is a full e-commerce storefront for smartphones, laptops, headphones, smartwatches, tablets and accessories. It pairs a cinematic, motion-heavy dark landing page with clean light shopping pages: a filterable catalogue, product pages, a cart with promo codes and tax, a wishlist, sign-in and registration, a deals page, and a PC Builder with compatibility rules and a live 3D model. We built it as a single-page React app in one event day.

![Nexora home page: the 3D product ring](report/home-hero.png)

> ### Our head start: a design language we already knew
> We identified Nexora's typography and styling within minutes because our team lead, Antony, had already built **[desantsai.com](https://desantsai.com/)** with the **same design skill** and the same visual language:
> - **Inter** headlines with very tight tracking
> - **Instrument Serif** italic accent words mixed into the headlines
> - **JetBrains Mono** uppercase labels with wide tracking
> - a near-black canvas with light content sections
> - large rounded cards, pill buttons and generous spacing
>
> We already knew these fonts, weights, tracking values and spacing rhythm from building that site. So we set the whole design system (fonts, colour tokens, type scale, radii, easing) in the first minutes of the event instead of approximating it, and spent the rest of the day on layout fidelity, interactions and pages.

## Summary for evaluators

A complete, working recreation of the Nexora storefront, scored here against each judging criterion. Every number below was measured with an automated Playwright audit on the production build.

- **Visual similarity and functionality (40%):** every page of the site exists and works, with no placeholders. All 11 home sections were built in order and refined section by section for layout, spacing, colour and motion fidelity. The site is a full e-commerce flow end to end: browse → filter → product detail → add to cart → promo code → GST → checkout → order confirmation, plus wishlist, account sign-in/registration, a deals page and a PC Builder with a live Three.js 3D model.
- **Layout and component accuracy (20%):** 9 screens on 10 routes; 26 reusable components (one per file) for the shared navbar, mega menu, footer, product cards, carousels and forms, so every page stays consistent.
- **Functional accuracy (15%):** 42 working interactions, including URL-driven shop filters with sort and pagination, cart maths (bundle saving, promo minimums, 18% GST), PC part compatibility rules (socket, memory type, form factor, GPU clearance, cooler capacity, PSU headroom), copy-to-clipboard codes, a live countdown, authentication with validation, and a wishlist and bag saved in browser storage.
- **Responsiveness (10%):** a mobile-first layout tested at 1280, 768 and 375 px, with **0 horizontal overflow across 36 page/width checks**. On mobile the carousels become swipeable, the navbar collapses into a menu and the shop filters stack above the results. Pointer-only effects switch off on touch devices.
- **Typography, colours and spacing (10%):** a token-driven design system (Tailwind v4 `@theme`) with the exact hex palette, six category colours, a three-stop brand gradient, and the Inter / Instrument Serif / JetBrains Mono type system with size-dependent tracking, consistent page gutters and section rhythm.
- **Code quality (5%):** React 19 function components and hooks, data-driven rendering (no hard-coded lists), no raw colours in components, effects that clean up after themselves, a lazy-loaded 3D bundle, and animation loops that pause off-screen. The build passes with **0 console errors** and **41 of 41 internal links resolving**.
- **Accessibility and performance (beyond the brief):** support for reduced-motion and reduced-transparency settings, labelled icon buttons, `aria-pressed` on toggles, visible focus rings, frame-rate-independent spring physics, and the 3D scene redrawing only while something moves.

## At a glance

![Build process: nine stages from setup to submission](report/build-flow.png)

| | |
|---|---|
| Pages and routes | 9 screens on 10 routes: Home, Shop (one page for all products, each category, New In, brand and search filters), Product detail, PC Builder, Offers, Cart, Wishlist, Sign in, Create account |
| Home sections | 11: hero ring, perks marquee, Why Nexora, Departments, The Edit, Spotlight, Launch offer, perks row, Authorised partners, Customers, footer |
| Components | 26 reusable components, 3 motion helpers (`spring.js`, `useTilt.js`, `motion.js`), 5 data modules (catalogue, hero items, category icons, PC parts, deals) |
| Interactions | 42 working interactions plus 1 partial, each listed in `docs/FEATURES.md` |
| Verified | 12 page views × 3 widths (1280 / 768 / 375): 0 console errors, 0 horizontal overflow, 0 failed asset loads, 41 of 41 internal links resolve |

## 1. Technologies and tools

| Tool | Used for |
|---|---|
| **React 19** | Component-based UI, state with hooks and context (bag, wishlist, account) |
| **Vite 7** | Dev server with hot reload, optimised production build, code splitting |
| **React Router 7** | All routes; query-string filters (`/shop?category=laptops&brand=apple`) so every filter is a shareable URL |
| **Tailwind CSS v4** | Utility styling driven by one design-token theme (`@theme` in `src/index.css`) |
| **GSAP + ScrollTrigger** | Pinned horizontal Spotlight strip, word-by-word scroll reveal, count-up stats |
| **Three.js** | Interactive 3D PC model in the PC Builder (lazy-loaded so the home page stays light) |
| **Lucide React** | Consistent stroke icon set across navigation, products, perks, cart and contact |
| **Canvas 2D** | Depth-layered particle field in the hero |
| **Custom spring physics** (`src/lib/spring.js`) | Damping/response springs for the ring, magnetic buttons, card tilt and press feedback |
| **Google Fonts** | Inter, Instrument Serif, JetBrains Mono |
| **Playwright** | Automated screenshots, interaction tests, console-error and overflow audits, PDF export of this report |
| **Netlify** | Continuous deployment from GitHub with SPA routing and doc-only build skipping |
| **Git + GitHub** | Version control across two development laptops, rebase-before-push workflow |
| **Claude Code** | AI pair programmer for implementation, refactoring, debugging and automated verification |
| **Design skills** (`apple-design`, `frontend-design`, `ui-ux-pro-max`, `transitions-dev`) | Motion principles (interruptible springs, momentum, anchored menus), interaction states, accessibility and responsive patterns |
| **[React Bits](https://reactbits.dev/)** | Interaction patterns re-implemented in-house (section 6, with links) |

## 2. Design system

All colours, fonts, radii and easing live as tokens in `src/index.css`. Components use token classes (`bg-paper`, `text-ink`, `text-accent`, `font-drama`) rather than raw values, so one change updates the whole site.

### Colour palette

![Colour palette](report/palette.png)

| Role | Value |
|---|---|
| Page background (dark) | `#07070A` |
| Raised surface | `#111116` |
| Light sections | `#F3F3F5` |
| Text on dark / ink on light | `#F5F5F7` / `#0B0B0F` |
| Muted text | `#8A8A96` on dark, `#B4B4BC` on light |
| Brand accent | `#5E61FF` (links, labels, cursor, progress bars, CTAs) |
| Success / danger | `#16A34A` / `#E5484D` |
| Category colours | Smartphones `#5E61FF` · Laptops `#4089FF` · Headphones `#FFCC4A` · Smartwatches `#6DBD73` · Tablets `#D180BB` · Accessories `#61DFFF` |

Category colours run through the whole experience: the hero label, CTA arrow, active card border, the lit platform under the ring, the tab progress line, the shop menu icons and the tinted holographic sheen on the department cards.

### Brand gradient

![Brand gradient: three stops, linear 90°](report/brand-gradient.png)

The signature gradient is linear at 90°: `#5E76FF` at 0%, `#B3B5FF` at 51%, `#FFC533` at 100%. It is used for the glowing scroll-progress line at the top of every page and the footer accent line.

### Typography

| Font | Role | Details |
|---|---|---|
| **Inter** | Headlines, body, stats, marquee | Weight 600 for display text, tracking −0.045em, tight 0.95 leading on large headings |
| **Instrument Serif Italic** | Accent words inside headlines | *flagships*, *thinks*, *held.*, *your first device.*: set 8% larger to match Inter's optical size |
| **JetBrains Mono** | Eyebrow labels, counters, specs, codes | Uppercase, 0.2em tracking, 10–11px ("—— THE EDIT", "01 / 06", "NEXORA10") |

Tracking changes with size: tight on display text and wide on small mono labels, so each size stays legible.

### Shape, spacing and motion tokens

- **Radius:** 1.5rem cards, 1.75rem hero cards, fully rounded pills and chips.
- **Spacing:** a `px-5` / `md:px-8` page gutter on every page, and 5–9rem of vertical space between home sections.
- **Lines:** hairline dividers instead of heavy borders.
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for transitions. Springs, set by damping ratio and response time, handle anything the user can grab or flick.

## 3. Development steps (order of building)

| Time | Stage | What we built |
|---|---|---|
| Before the event | Setup | Vite + React + Tailwind scaffold, Netlify pipeline, a written build process, a spec template per screen, automated screenshot and report scripts |
| 10:00–11:00 | **1. Foundation** | Design tokens and fonts (in minutes, thanks to the Desants head start), router with every route, shared product catalogue, bag/wishlist store, navbar, footer |
| 11:00–11:50 | **2. Hero** | 3D ring of six product cards with category copy, colours and tabs; then a 7-second auto-advance with tab progress lines |
| 11:50–12:45 | **3. Home sections, top to bottom** | Perks marquee, Why Nexora with stats, Departments bento grid, The Edit product tabs, reusable `ProductCard` |
| 12:45–13:30 | **4. Motion and interaction layer** | Cursor follower with contextual labels, magnetic buttons, holo cards, camera tilt, particles, reflections; Spotlight pinned carousel, scroll-progress bar, launch offer countdown, perks row, partners, testimonials, auto-hiding navbar |
| 13:00–14:20 | **5. Fluid motion and performance** | Spring physics everywhere (grab the ring mid-spin, flick with momentum), loops paused off-screen, cached measurements, crash fixes on route changes |
| 14:20–15:20 | **6. Shopping pages** | Shop catalogue with filters, sort and pagination; Product detail; Cart with promo codes and GST; Wishlist; Sign in, Reset password and Register; Offers; PC Builder (parts data and compatibility rules first, then steps and live pricing, then the Three.js model) |
| 15:20–15:45 | **7. Final pass** | Fresh product and category visuals; reduced-motion and reduced-transparency support; press feedback on every control; lit hero platform and roll-up headline; wobbling product cards |
| Throughout | **Fidelity passes** | Section-by-section refinement of sizes, spacing, colours and motion timing |
| Final | **8. Verification and submission** | Automated audit of every route at three widths, screenshots, this report |

Every push was logged with its time, stage, change and any problem hit (`docs/devlog-A.md`). The feature checklist (`docs/FEATURES.md`) was updated on every push so we always knew what was finished.

## 4. Key features implemented

### Home page

**Hero: 3D product ring.**
- Six portrait product cards orbit on a lit platform in the active category's colour.
- Only the front card is in focus: the others blur and dim with distance, and cards fade into darkness as they swing round behind the headline.
- The ring advances every 7 seconds, with a progress line filling the active tab. It pauses while hovered or dragged, and you can grab it mid-spin and flick it with momentum.
- Each change rolls up the label, headline lines and description one after another.
- As you scroll, the camera tilts from eye level to a top-down view, and the whole scene shifts with the cursor.
- The outline "nexora" wordmark sits on the bottom edge, behind the ring.

**Perks marquee and Why Nexora.**

![Why Nexora](report/home-why.png)

- Two marquee rows of perks run in opposite directions, separated by four-point star icons.
- The Why Nexora statement reveals word by word as you scroll, and the stats count up.

**Departments.**

![Departments](report/home-departments.png)

- A bento grid of six categories, each showing its product count.
- On hover the card zooms in and tilts, with a holographic sheen in that category's colour.
- The cursor becomes an **EXPLORE** circle.

**The Edit.**

![The Edit](report/home-edit.png)

- Tabs switch between Editor's picks, Trending and Just landed, and the CTA text changes with them.
- Each product card shows the brand, a wishlist heart, the rating with its review count, the price and the struck-through MRP.
- On hover the whole card turns white, lifts and wobbles with the pointer, and crossfades to a second product view with a zoom-out.
- "+" expands into "Add" and updates the bag count in the navbar. The cursor reads **VIEW**.

**Spotlight.**

![Spotlight](report/home-spotlight.png)

- The section pins while scrolling moves a horizontal strip of six flagship cards.
- Each card has a frosted-glass category pill, spec chips and a price.
- A purple progress bar under the cards tracks the scroll, and the cursor reads **OPEN**. On mobile the strip becomes a swipe carousel.

**Launch offer.**

![Launch offer](report/home-offer.png)

- A navy gradient card holds a live countdown whose digits roll like a slot machine.
- The NEXORA10 code copies to the clipboard with a confirmation, and "Start shopping" has an animated underline.

**Perks row, partners and customers.**

![Authorised partners and customers](report/home-partners.png)

- Hovering the perks row spins all four perk icons 360°.
- Partner brands scroll in an outlined marquee that stops on hover. The hovered brand fills in solid, and a click opens the shop filtered by that brand.
- In the testimonials, hovering or clicking a customer swaps the quote under a fixed quote mark.

**Footer.**

![Footer](report/home-footer.png)

- Newsletter signup with email validation and a success state.
- Contact details with icons and three link columns.
- A large gradient "nexora" wordmark that fades out toward the bottom, plus a back-to-top button.

### Shop, Category and New In

![Shop](report/shop.png)

- One catalogue page serves every entry point: all products, each category, New In, each brand and each search. The filters live in the URL, so every view can be linked and the browser back button works.
- Category and brand filters apply instantly. Price range and minimum rating apply on "Apply Filters", and Reset clears everything.
- Products can be sorted by newest, price (both directions) or rating, and searched within the page. The navbar search opens this page with the search filled in.
- White product cards with a NEW badge on new arrivals; the whole card opens the product page.
- 12 products per page, with Previous / page numbers / Next shown only when there is more than one page.

![Laptops category](report/shop-category.png)

### Product detail

![Product detail](report/product.png)

- Product gallery with thumbnails and a toggle to an interactive 3D view.
- Breadcrumb (Home › Products › category › product), star rating with review count, price with struck-through MRP and a "+ 18% GST at checkout" note.
- Colour and storage options, with quantity limited by stock and an "In Stock" badge.
- Estimated delivery date, Add to Cart, Buy Now (straight to the cart), wishlist, and Express Shipping / 1 Year Warranty / Easy Returns tiles.
- Technical Specifications and Customer Reviews tabs, plus "You may also like" from the same category.

### PC Builder

![PC Builder](report/pc-builder.png)

- **Eight steps:** Processor, Motherboard, Memory, Graphics card, Cooler, Power supply, Case and Storage. Every step starts as "Not chosen" and gets a green check once a part is picked.
- **Part cards:** brand, name, spec chips, price and a green stock count; the chosen part has an accent border.
- **Compatibility rules** check:
  - the CPU socket against the motherboard
  - the motherboard's memory type
  - the motherboard size against the case
  - the GPU's length against the case
  - the cooler's capacity, height and radiator
  - a 20% power-supply headroom
- Clashing parts are dimmed and show the reason.
- Power draw, the parts total, the build adjustment and the final price update live.
- "All parts work together" appears, and "Add PC to Cart" unlocks, only when all eight parts are chosen and none clash. The PC goes into the cart as one line, with its build adjustment shown as a bundle saving.
- "Start again" (an underlined text button under the cart button) clears the build.
- A **Three.js model** starts empty and builds up as parts are chosen, each part dropping into place (the motherboard, cooler, memory and graphics card change shape with the chosen part). The "Open up" slider explodes it: the case slides back while the parts come forward. It can be zoomed, reset and rotated by dragging.

### Offers, Cart, Wishlist and Account

![Offers](report/offers.png)

- **Offers:** two promo cards (NEXORA10 and FLAT2000) with their minimum order, each with a Copy Code button and a "Copied!" state.

![Cart](report/cart.png)

- **Cart:**
  - one row per product, colour and variant (or PC build), with quantity steppers, a remove button and "Hold again"
  - promo codes: NEXORA10 (10% off, minimum ₹5,000) and FLAT2000 (₹2,000 off, minimum ₹50,000)
  - subtotal, bundle saving, free shipping, 18% GST and the total payable
  - checkout sends signed-out users to sign in and back; signed-in users get a simulated order confirmation
  - an empty state with an Explore Catalogue button
- **Wishlist:** signed-out visitors are asked to sign in; signed-in users see their saved products in a grid. The bag, wishlist and account are kept in browser storage.

![Sign in](report/login.png)

- **Sign in / Create account:**
  - a demo account or any registered account, with an error on a wrong password
  - registration with field validation
  - a Forgot Password dialog
  - once signed in, the user's name shows in the navbar; clicking it signs out

### Shared across every page

- **Announcement bar:** can be dismissed.
- **Navbar:**
  - logo whose accent fill slides up on hover
  - Shop mega-menu that grows from its trigger, with category icons in each category's colour and a live preview card
  - search, focused with the "/" key; Enter opens the catalogue with that search
  - wishlist and bag icons with live counts that open their pages, and a Sign in button that turns blue on hover
  - hides on scroll down and returns as a light bar on scroll up
- **Scroll progress:** a glowing gradient line at the top of the window.
- **Cursor:** an in-site dot with a chasing ring. The native cursor stays.

## 5. Animations and dynamics

| Effect | How it works |
|---|---|
| Ring rotation | Spring with damping 1.0 for timed advances and 0.8 after a flick. Release velocity is handed to the spring, and the landing card comes from momentum projection |
| Text roll-up | Each line rotates up from below inside its own clipped slot, 90 ms apart |
| Card focus | Blur steps by distance from the front, with a CSS fade so filters are not recomputed every frame |
| Camera | Scroll position drives the tilt from 6° to 58°; cursor parallax uses frame-rate-independent easing |
| Holo / product tilt | Pointer-driven spring tilt. Product cards use an underdamped spring (damping 0.55), so they wobble playfully |
| Press feedback | Every button, chip and stepper scales down slightly (0.9–0.98, by size) the moment it is pressed; big cards sink to 0.98 on a spring and recover on release |
| Magnetic buttons | Pulled toward the cursor within a radius; spring return |
| Spotlight | GSAP ScrollTrigger pin plus scrubbed horizontal translation; responsive set-up with `matchMedia` |
| Countdown | Each digit is a vertical strip of 0–9 that rolls with a slight overshoot |
| Marquees | Pure CSS transforms; the partners row pauses on hover |
| Mega-menu | Scales from its trigger's corner; opens slower than it closes |
| Logo | An accent fill slides up from the bottom of the N tile on hover and back down on leave |

## 6. React Bits components

These components follow React Bits patterns. We re-implemented each one in-house, so they use our design tokens and stay light:

| React Bits component (link) | Where it is used |
|---|---|
| **[Magnet](https://reactbits.dev/c/animations/magnet)** | Hero CTA, Sign in, newsletter submit and section CTAs drift toward the cursor and spring back |
| **[Circular Carousel](https://reactbits.dev/c/components/circular-carousel)** | Hero: six product cards on a 3D ring set left of centre, so cards orbit behind the headline; only the front card stays in focus |
| **[Reflective Card](https://reactbits.dev/c/components/reflective-card)** | Hero cards: a sheen that follows the cursor, plus mirror reflections on the platform |
| **[Particles](https://reactbits.dev/c/backgrounds/particles)** | Hero background: a depth-layered particle field with cursor parallax |
| **[Holo Card](https://reactbits.dev/c/components/holo-card)** | Department cards (category-tinted sheen) and product cards (pointer wobble, without the rainbow glare) |
| **[Footer (outlined wordmark)](https://pro.reactbits.dev/docs/blocks/footer/footer-8)** | Outlined "nexora" wordmark in the hero, and the gradient wordmark in the footer |

## 7. Responsiveness and accessibility

<p>
<img src="report/mobile-home.png" width="31%"> <img src="report/mobile-shop.png" width="31%"> <img src="report/mobile-product.png" width="31%">
</p>

- **Mobile-first.** Base styles target phones, and `md:` / `lg:` classes add the desktop layouts.
- **Layouts:**
  - the hero stacks the copy above a smaller ring with a "Drag the ring" hint
  - grids collapse to one or two columns
  - Spotlight becomes a native swipe carousel, the navbar collapses into a menu that drops down from the bar, and the shop filters stack above the results
- **Touch devices:** pointer-only effects (cursor follower, magnet, tilt) switch off automatically using the `(pointer: fine)` media query.
- **Fluid sizing:** viewport-relative sizes (`vw`, `vh`, `min()`) keep the hero ring, wordmark and Spotlight cards in proportion on any screen.
- **Accessibility:**
  - Respects the system's reduced-motion setting: tilt, lift and magnetic pull switch off and animations stop.
  - Respects the reduced-transparency setting: blurred bars become solid.
  - Icon buttons have labels, and tabs and toggles expose their pressed state.
  - Every control responds the moment it is pressed.
- **Tested:** every route at 1280, 768 and 375 px wide, with no horizontal scrolling at any width.

## 8. Code quality and architecture

```
src/
  index.css        design tokens (@theme): colours, fonts, radius, easing, keyframes
  App.jsx          routes          routes.json   route list used by the screenshot script
  components/      26 components, one per file (HeroRing, ProductCard, Navbar, Spotlight, ...)
  screens/         one file per page (Home, Shop, Product, PcBuilder, Offers, Cart, ...)
  data/            catalogue, hero items, PC parts, deals: components map over data, no hard-coded lists
  lib/             spring.js (physics), useTilt.js (tilt hook), motion.js (reduced-motion helper)
```

- **One source of truth for design:** no raw hex colours in components; everything comes from tokens.
- **Reusable pieces:** `ProductCard` serves the home page, shop, product suggestions and wishlist, and `useTilt` and `Magnet` are used across sections.
- **Shared state:** the bag, wishlist and account live in one React context and are saved to `localStorage`.
- **Robustness:** every animation loop checks that its element still exists, GSAP pins are wrapped so route changes never crash, and effects clean up after themselves.
- **Performance:**
  - one animation loop for the hero, paused off-screen and when the tab is hidden
  - no layout reads inside animation frames
  - Three.js is lazy-loaded only on the PC Builder page
  - fewer particles on small screens
- **Workflow:** file ownership rules, per-laptop dev logs, a feature checklist, and a push script that builds and updates the documentation before every deploy.

## 9. Verification against the judging criteria

| Criterion | Weight | How we met it | Evidence |
|---|---|---|---|
| Visual similarity + functionality | 40% | Every page built; repeated section-by-section fidelity passes on size, spacing, colour and motion; the design system was right from minute one | Screenshots throughout this report and in `docs/screenshots/` |
| Layout + component accuracy | 20% | All 11 home sections in order; 10 screens; shared navbar, footer, cards, menus | `docs/FEATURES.md` screens and components tables |
| Functional accuracy | 15% | 42 interactions working: filters in the URL, cart maths with GST and promos, auth, PC compatibility rules, 3D model, countdown, copy codes | `docs/FEATURES.md` interactions table, all ✅ apart from one minor partial |
| Responsiveness | 10% | Mobile-first layouts, touch-aware effects, reduced-motion support | Automated audit: 12 page views × 3 widths, 0 overflow |
| Typography, colours, spacing | 10% | Token-driven Inter / Instrument Serif / JetBrains Mono system, exact hex palette, consistent gutters | Section 2 |
| Code quality | 5% | One component per file, tokens, data-driven, reusable hooks, clean effects | Section 8 |

**Automated audit (production build):**
- **Errors and layout:** every page view loaded at 1280, 768 and 375 px and scrolled to the bottom, with 0 console errors, 0 horizontal overflow and 0 failed asset loads.
- **Links:** all 41 internal links resolve to real pages.
- **Interactions:** tested with scripted pointer input, including card press springs, ring drag, tab switching, the marquee pause on hover, the mobile menu and add to cart.

## 10. Challenges faced

| Challenge | How we handled it |
|---|---|
| The page felt laggy with many effects running at once | One animation loop for the hero, paused off-screen and in hidden tabs; no layout reads per frame; flipped masked copies instead of `box-reflect`; blur changed per step instead of per frame; frame-rate-independent motion |
| A stiff spring could overshoot wildly on a slow frame | Sub-stepped the spring integrator so every spring stays stable at any frame rate |
| Pinned scroll section crashed React when leaving the home page | Wrapped the pinned section and moved GSAP setup and cleanup into a layout effect, so the pin is undone before React removes the DOM |
| A blank screen in development | Traced to an effect returning `window.scrollTo`'s result as its cleanup; fixed and re-tested on every route |
| The Spotlight pin distance collapsed to zero | A `1fr` grid column grew to the track's width; fixed with `minmax(0, 1fr)` and restructured so the intro moves with the cards |
| Keeping a custom PC build valid | Every part carries its specs (socket, memory type, size, wattage, length); each choice is checked only against parts already picked, clashing parts are dimmed with the reason, and checkout stays locked until all eight parts fit together |
| Category links that felt like separate pages | Moved every filter into the address query of one catalogue page, so switching category keeps the scroll position and search text and never reloads the page |
| Three.js doubled the bundle | Lazy-loaded the 3D model only on the PC Builder page; the scene redraws only while something moves |
| A hover pause on the partners marquee did nothing | An inline `animation` shorthand reset the play state; moved the animation into a class |
| The dev server served a stale stylesheet | Verified every change on a fresh production build |
| Hosting deploy limits during the event | Added a build-skip rule for documentation-only commits and batched deployments |
| Two developers editing one codebase under time pressure | File ownership rules, per-laptop dev logs and rebase-before-push |
