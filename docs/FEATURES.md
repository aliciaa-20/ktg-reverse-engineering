# Feature checklist

Kept current by `/push-update`. Status: ✅ done · 🟡 partial · ❌ missing.

## Screens
| Screen | Route | Layout | Visual fidelity | Responsive | Owner |
|---|---|---|---|---|---|
| Home | / | ✅ | 🟡 hero built from first description; below-hero not described | 🟡 inferred | A |
| Shop / category | /shop, /shop/:category | ❌ stub | ❌ | ❌ | B |
| New in | /new-in | ❌ stub | ❌ | ❌ | B |
| PC builder | /pc-builder | ❌ stub | ❌ | ❌ | B |
| Offers | /offers | ❌ stub | ❌ | ❌ | B |

## Shared components
| Component | Used on | Status |
|---|---|---|
| Navbar: floating pill, logo + 4 links left, search/wishlist/bag/sign in right, blur on scroll, mobile menu | all | ✅ |
| Footer | all | 🟡 preset default, not described |
| Bag + wishlist store with navbar count badges | all | ✅ |
| Magnetic buttons (scale + sliding fill) | all | ✅ |
| Noise overlay | all | ✅ |

## Interactions
| Screen | Interaction | Status |
|---|---|---|
| Home | Pinned hero: scroll turns 6-item product wheel; per-item colour, exact copy, sans + serif-italic headline swap | ✅ |
| Home | "Explore" cursor follower (#5e61ff) over the hero | ✅ |
| All | Active nav link highlighted | ✅ |

## Known gaps
- Page background (light vs dark) not confirmed
- Sections below the home hero, footer
