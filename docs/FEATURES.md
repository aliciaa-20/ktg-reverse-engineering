# Feature checklist

Kept current by `/push-update`. Status: ✅ done · 🟡 partial · ❌ missing.

## Screens
| Screen | Route | Layout | Visual fidelity | Responsive | Owner |
|---|---|---|---|---|---|
| Home | / | ✅ | 🟡 hero, marquee, manifesto, footer from photos; later sections pending | 🟡 inferred | A |
| Shop / category | /shop, /shop/:category | ❌ stub | ❌ | ❌ | B |
| New in | /new-in | ❌ stub | ❌ | ❌ | B |
| PC builder | /pc-builder | ❌ stub | ❌ | ❌ | B |
| Offers | /offers | ❌ stub | ❌ | ❌ | B |

## Shared components
| Component | Used on | Status |
|---|---|---|
| Announcement bar (dismissible) | all | ✅ |
| Navbar: logo, Shop dropdown, links, search with "/" shortcut, wishlist/bag badges, sign in, sticky blur, mobile menu | all | ✅ |
| Footer: newsletter with validation, contact with icons, 3 link columns, gradient wordmark, copyright + back to top | all | ✅ |
| Section label ("—— LABEL", accent) | home, footer | ✅ |
| Bag + wishlist store | all | ✅ |
| Product card (wishlist, rating, price + MRP, add to bag) | home, shop pages | ✅ |
| In-site cursor: dot follows pointer, outer ring chases it (#5e61ff), native cursor kept | all | ✅ |

## Interactions
| Screen | Interaction | Status |
|---|---|---|
| Home | 3D product ring: auto-advances every 7 s with tab progress line, drag to rotate, click category tabs | ✅ |
| Home | Copy, colours and active card swap per item | ✅ |
| Home | Two-row perks marquee (left / right) with sparkle separators | ✅ |
| Home | Manifesto word-by-word scroll reveal, stats count up | ✅ |
| Home | Departments bento grid (6 categories, image zoom on hover, links to category pages) | ✅ |
| All | Cursor ring grows into filled "EXPLORE" circle over department cards | ✅ |
| Footer | Newsletter email validation + success state | ✅ |
| Navbar | Shop mega menu on hover (category list + live preview card, navbar turns white); "/" focuses search | ✅ |
| Home | Scroll prompt line animates top → bottom | ✅ |
| Home | Hero camera tilts to top-down view on scroll; ring + particles parallax with cursor | ✅ |
| Home | Reflective card sheen follows cursor; mirror reflections on platform | ✅ |
| Home | Department cards: holo tilt, category-coloured foil and glare follow pointer | ✅ |
| Home | "Browse all categories" animated underline on hover | ✅ |
| All | Magnetic main buttons (hero CTA, Sign in, newsletter, section CTAs) | ✅ |
| Home | The Edit: tabs switch product sets + CTA text; wishlist hearts; "+" expands to Add and adds to bag (navbar count updates) | ✅ |
| Footer | Back to top (smooth scroll) | ✅ |

## Known gaps
- Order of manifesto vs departments unconfirmed
- Sections below the home hero, footer
