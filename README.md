# ktg-reverse-engineering

Recreation of the reference website for the KTG UI Reverse Engineering Challenge, built from visual descriptions only.

- **Live demo:** https://ktg-reverse-engineering.netlify.app/
- **Repository:** https://github.com/antiiiiny/ktg-reverse-engineering
- **Report:** [docs/REPORT.md](docs/REPORT.md)

## Motion and performance
Motion follows Apple's fluid-interface principles: spring physics, interruptible animations, flick momentum and anchored menus. Every animation loop pauses when off-screen.

## Tech stack
Vite · React 19 · React Router · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lucide icons · Netlify · Claude Code (AI coding assistant)

## Features implemented
_Updated on every push from [docs/FEATURES.md](docs/FEATURES.md)._

- **Home:** auto-rotating 3D product ring (7 s per category; drag or tabs) with reflective cards, mirrored platform, scroll-driven camera tilt and cursor-reactive particles for six categories with per-category colour; perks marquee; scroll-revealed manifesto with animated stats; departments bento grid with holo cards; "The Edit" product tabs with wishlist and add-to-bag; scroll-driven "Spotlight" carousel; launch offer with slot-machine countdown and copyable code; perks; brand partner marquee; customer testimonials; auto-hiding navbar; glowing gradient scroll-progress line and an "Explore" cursor; magnetic buttons
- **Navigation:** announcement bar, Shop mega menu with live preview, search with "/" shortcut, wishlist and bag counters, sign in, mobile menu; newsletter footer with validation
- **Shop / New In:** product catalogue with search, category and new-arrival filters, sorting and pagination (New In is the catalogue filtered to new arrivals)
- **PC Builder:** 8-step custom PC configurator (processor, motherboard, memory, graphics card, cooler, power supply, case, storage) with compatibility checks (CPU socket, memory type, board size vs case, GPU length, cooler capacity and clearance, PSU headroom), live power use and pricing with build adjustment, Start again reset, and a Three.js 3D model that adds each chosen part and opens up with a slider; zoom and reset controls
- **Offers:** Deals & Promotions page with two promo code cards and copy-to-clipboard codes

## Screenshots
_Added at submission (docs/screenshots/)._

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```
