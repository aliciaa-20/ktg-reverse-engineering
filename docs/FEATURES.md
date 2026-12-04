# Feature checklist

Kept current by `/push-update`. Status: ✅ done · 🟡 partial · ❌ missing.

## Screens
| Screen | Route | Layout | Visual fidelity | Responsive | Owner |
|---|---|---|---|---|---|
| Home | / | ✅ | ✅ all home sections built | 🟡 inferred | A |
| Shop / category | /shop?category= | ✅ | 🟡 | 🟡 | A |
| New in | /new-in → /shop?newArrival=true | ✅ | 🟡 | 🟡 | A |
| PC builder | /pc-builder | ✅ | ✅ | 🟡 | A |
| Offers | /offers | ✅ | ✅ | ✅ | A |
| Product detail | /products/:id | ✅ | ✅ | 🟡 inferred | A |
| Cart (filled, empty, order placed) | /cart | ✅ | ✅ | 🟡 inferred | A |
| Wishlist (signed out / signed in) | /wishlist | ✅ | 🟡 signed-in layout inferred | 🟡 | A |
| Sign in + Reset Password dialog | /login | ✅ | ✅ | ✅ | A |
| Create account | /register | ✅ | ✅ | ✅ | A |

## Shared components
| Component | Used on | Status |
|---|---|---|
| Announcement bar (dismissible) | all | ✅ |
| Navbar: logo, Shop dropdown, links, search with "/" shortcut, wishlist/bag badges, sign in, sticky blur, mobile menu | all | ✅ |
| Footer: newsletter with validation, contact with icons, 3 link columns, gradient wordmark, copyright + back to top | all | ✅ |
| Section label ("—— LABEL", accent) | home, footer | ✅ |
| Bag (lines with colour/variant/qty), wishlist and account store, saved in localStorage | all | ✅ |
| Product card (wishlist, rating, price + MRP, add to bag, NEW badge, whole card opens product page) | home, shop, product, wishlist | ✅ |
| Auth card + icon field, empty state | sign in, register, cart, wishlist | ✅ |
| In-site cursor: dot follows pointer, outer ring chases it (#5e61ff), native cursor kept | all | ✅ |

## Interactions
| Screen | Interaction | Status |
|---|---|---|
| Home | 3D product ring: auto-advances every 7 s with tab progress line (pauses on hover/drag/hidden tab), click category tabs | ✅ |
| Home | Ring physics: spring motion, grab mid-spin, 10 px drag threshold, flick momentum projection with velocity hand-off | ✅ |
| Home | Copy, colours and active card swap per item | ✅ |
| Home | Two-row perks marquee (left / right) with sparkle separators | ✅ |
| Home | Manifesto word-by-word scroll reveal, stats count up | ✅ |
| Home | Departments bento grid (6 categories, image zoom on hover, links to category pages) | ✅ |
| All | Cursor ring grows into a filled labelled circle: EXPLORE (departments), VIEW (The Edit cards), OPEN (Spotlight cards) | ✅ |
| Footer | Newsletter email validation + success state | ✅ |
| Home | Spotlight: pinned horizontal strip driven by scroll (intro + cards move together), bottom progress bar, liquid-glass pills; swipeable on mobile | ✅ |
| All | Glowing gradient scroll-progress line at top of window | ✅ |
| Home | Launch offer: slot-machine rolling countdown, copy-to-clipboard code with confirmation | ✅ |
| Home | Perks row: hover fills icon and spins it 360° (reverses on leave) | ✅ |
| Home | Authorised partners marquee: outlined brands fill on hover, pause on hover, click filters shop | ✅ |
| Home | Customer testimonials: hover/click a name to swap the quote | ✅ |
| Navbar | Hides on scroll down, returns as a white bar on scroll up | ✅ |
| Navbar | Shop mega menu on hover (category list + live preview card, navbar turns white); "/" focuses search | ✅ |
| Home | Scroll prompt line animates top → bottom | ✅ |
| Home | Hero camera tilts to top-down view on scroll; ring + particles parallax with cursor | ✅ |
| Home | Reflective card sheen follows cursor; mirror reflections on platform | ✅ |
| Home | Department cards: spring holo tilt, category-coloured foil and glare follow pointer | ✅ |
| Home | "Browse all categories" animated underline on hover | ✅ |
| All | Magnetic main buttons with spring return (hero CTA, Sign in, newsletter, section CTAs); press-down feedback | ✅ |
| Navbar | Shop mega menu grows from its trigger, opens slower than it closes | ✅ |
| Home | The Edit: tabs switch product sets + CTA text; wishlist hearts; "+" expands to Add and adds to bag (navbar count updates) | ✅ |
| Home | Product cards (whole tile): hover lift + shadow, spring tilt, crossfade to second image with zoom-out | ✅ |
| Footer | Back to top (smooth scroll) | ✅ |
| Offers | Copy Code on each promo card (clipboard + "Copied!" state) | ✅ |
| PC builder | 8 steps, all parts start unchosen; pick a part per step; green check per chosen step | ✅ |
| PC builder | Compatibility: CPU/board socket, board/memory type, board size vs case, GPU length, cooler capacity/height/radiator, PSU 20% headroom; clashing parts dimmed with reason | ✅ |
| PC builder | Live power use, parts total, build adjustment, final price; "All parts work together"; Add PC to Cart enabled only for a valid full build; Start again resets | ✅ |
| PC builder | Three.js model: parts drop in as chosen, Open up slider explodes it (case back, parts forward), zoom/reset, drag to rotate | ✅ |
| PC builder | Part chips under the slider | 🟡 labels only |
| Shop | One catalogue page; every category, brand, New In and search link pre-applies its filter through the query | ✅ |
| Shop | Category + brand filters apply instantly; price range + customer rating apply on Apply Filters; Reset; sort (newest, price, rating); in-page search | ✅ |
| Shop | 12 products per page with Previous / page numbers / Next (shown only when needed) | ✅ |
| Navbar | Shop menu category icons in each category's colour; hovered row shows ↗ | ✅ |
| Navbar | Logo: accent fill slides up from the bottom of the N tile on hover, back down on leave | ✅ |
| Navbar | Search: Enter opens the catalogue with that search; heart → wishlist, bag → cart, Sign in → sign in (blue on hover); signed-in name, click to sign out | ✅ |
| Product | Photos / 3D view toggle, thumbnails; colour + storage choices; quantity limited by stock; delivery date; Add to Cart; Buy Now → cart; wishlist; perks | ✅ |
| Product | Technical Specifications / Customer Reviews tabs; "You may also like" from the same category | ✅ |
| Cart | Quantity stepper, remove, Hold again; promo codes (NEXORA10, FLAT2000 with minimum order); subtotal, bundle saving (PC build adjustment), free shipping, 18% GST, total | ✅ |
| Cart | Checkout: signed out → sign in and back; signed in → order placed (simulated) | ✅ |
| Auth | Sign in with demo or registered account, error on wrong password; register with validation; Forgot Password dialog | ✅ |

## Accessibility and motion
- Reduced motion: keyframe animations stop; pointer tilt, lift and magnetic pull switch off (glare and colour feedback stay)
- Reduced transparency: blurred navbar and dialog backdrop become solid
- Instant press feedback on every control (buttons, chips, steppers, tabs, pagination, filters)

## Performance
- Hero loop, particles and auto-advance pause when off-screen or tab hidden; no per-frame layout reads; magnet positions cached
- Cheap mirror reflections (flipped masked copy instead of box-reflect), no blend modes on hero cards, lighter navbar blur
- Frame-rate-independent motion (same feel at 60/120 Hz); fewer particles on small screens

## Known gaps
- Order of manifesto vs departments unconfirmed
- PC builder: build adjustment formula inferred from one total; part chips not interactive
- Shop: catalogue has 26 products where the reference has 24; brand list includes extra brands
- Product: only the Z Fold 6 has its own colours, storage, stock and specs; 3D view tilts the photo
- Cart: what "Hold again" does and what drives "Bundle saving" are inferred; no checkout page after the cart
- Signed-in navbar and signed-in wishlist layout inferred; footer About / Contact / FAQ have no pages
