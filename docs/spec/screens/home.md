# Screen: home

Route: `/` · Owner: A · Priority: 1

## Global
Glowing scroll-progress line fixed at the top of the window, gradient #5E76FF → #B3B5FF (51%) → #FFC533 at 90°.
Dark site (#07070a) with a starfield; announcement bar "• Welcome to NEXORA — UI Reverse Engineering Challenge. Good luck!" (mono, dismissible ×).
Navbar: rounded-square N logo; Shop opens a light mega menu (CATEGORIES list with icon + name + one-line description; preview card of hovered category "0X / 06 · Name · Browse collection ↗"), navbar turns white while open; + "nexora", Shop ▾ (dropdown), New In, PC Builder, Offers · right: search "Search devices, brands..." with "/" key hint, wishlist, bag (blue count badge), white "Sign in" pill.
Cursor: native pointer + in-site follower: small filled dot glued to the pointer, outer circle that chases it (#5e61ff).

## 1. Hero: 3D ring (auto-advances every 7 s; drag / tabs; NOT scroll-driven)
- Round platform seen from ~30° above, glowing edge in the item colour; portrait product cards stand upright on it; front card active with border in item colour.
- Left (small left margin, block vertically centred, large headline): "0X / 06 —— CATEGORY" (category in item colour, mono), white headline (bold sans + serif italic), grey description, white pill "Shop <category>" with coloured arrow circle, link "Browse all 6 categories".
- Tabs 01–06 spread along the bottom (active white, coloured progress line); bottom-right "DRAG THE RING" and "SCROLL" with a line segment animating top→bottom.
- Huge outlined "nexora" wordmark, centred, sitting on the bottom edge of the hero.
- Front card ≈ one third of the viewport width and ~70% of its height (scales with viewport height); headline ~28% of the width.
- Stage sits left of centre: cards orbiting left pass behind the headline under a heavy black shade; non-front cards are Gaussian-blurred so only the current category is in focus.
- Camera almost level at the top; tilts toward a top-down view as the user scrolls past the hero.
- Cards are reflective (sheen follows cursor) and mirror-reflected on the platform; ring + particle field move with the cursor.
- Tabs: equal widths, pushed left. CTA arrow icon white inside the coloured circle.
- Main buttons are magnetic (drift toward the cursor).
- Items/copy/colours: see src/data/heroWheel.js.

## 2. Perks marquee (light)
Two rows only: top scrolls left, bottom (grey) scrolls right; sentences (same weight as hero headline) separated by thin four-pointed stars (accent):
Free express delivery over ₹5,000 · 7-day replacement · Genuine serial numbers · No-cost EMI on cards · Ships in 24 hours · Sealed manufacturer warranty

## 3. Manifesto (light)
"—— WHY NEXORA" (accent) in a left column; paragraph + stats in the right column, big paragraph (same weight as hero headline) revealed word by word on scroll:
"We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty."
Divider line between paragraph and stats; vertical dividers between each metric. Stats (hero weight): 24 Flagship devices in stock · 6 Curated categories · 24h Dispatch window · 7-day Replacement guarantee.

## 4. Departments (light) — order vs manifesto: TODO(spec)
"—— THE DEPARTMENTS" (tiny, accent) · "Six aisles. *Nothing* filler." · right: "Pick a department to see every device we stock in it, with live prices and stock."
Bento (cards ~15% taller than first pass): Smartphones big on the left; Laptops + Headphones stacked on its right (together = smartphones height); Smartwatches, Tablets, Accessories equal row below.
Card: product image, dark bottom fade, icon top-left, number top-right, "N DEVICES" mono + bold name; big card has round arrow button. Counts 4/2/5/2/3/7. Links to category page.
Cursor ring grows into filled #5e61ff "EXPLORE" circle over these cards (The Edit cards: "VIEW", Spotlight cards: "OPEN").
Cards are holo cards: gentle tilt (≤5°), foil tinted with each category's hero colour + glare following the pointer.

## 5. The edit (light)
"—— THE EDIT" · "What people are *actually* buying" · tab pills top right: Editor's picks / Trending / Just landed (active = black).
4 equal product cards: image with wishlist heart top-right; brand (mono), rating ★ (reviews), name, price + struck MRP; black "+" bottom-right expands to "Add" on hover.
Centred CTA "See all <tab>" with black circle, arrow pointing top-right. Each product is one card (image + brand, rating, name, price, add button), no background at rest. Card hover: the whole card turns white and lifts with shadow, "+" expands to "Add", tilts with the pointer, cursor shows VIEW; image crossfades to a second shot with slight zoom-out. Trending = Galaxy Z Fold 6, Sony WF-1000XM5, Apple Watch Series 10, Bose QC45.

## 6. Spotlight (dark)
"—— SPOTLIGHT" · "Built to be *held.*" (held in lavender serif italic) · bottom-left: "The devices our team reaches for first. Scroll to move through them — each opens with full specs and live stock."
6 equal tall cards: iPhone 16 Pro Max, MacBook Pro 16", iPad Pro, Sony LED (TODO(spec): assumed BRAVIA Mini LED TV), Sony WH-1000XM5, Apple Watch Series 10.
Cards large (~36vw × 64vh). Card: number, liquid-glass category pill, brand, name, spec chips, price, round white arrow. Section pins; the whole strip (intro column + cards) slides left as you scroll down, back on scroll up; progress bar along the bottom.

## 7. Launch offer (light section, big dark card)
Card gradient black → navy-indigo (left → right). "—— NEXORA LAUNCH SPECIAL" · "10% off" / "*your first device.*" (lavender serif italic) · "Get 10% off on your first order. Minimum order ₹5,000."
Code chip "NEXORA10" with white round copy button · "Start shopping →". Right (thin divider on its left, vertically centred): "OFFER CLOSES IN" + big digits DAYS / HRS / MIN / SEC without boxes; digits roll like a slot machine as they tick.

### 7b. Perks row
Bordered rounded row of 4 cells (icon circle, title, text); hovering the card spins all four icons 360° clockwise (back anticlockwise on leave); the hovered cell turns white and its icon fills accent:
Sealed & genuine · Express by default · 7-day replacement · Humans on call ("Real specialists, 24/7, who can tell you which model to skip.")

## 8. Authorised partners (generous top/bottom spacing, as for Customers)
"—— AUTHORISED PARTNERS" · right: "Tap a brand to filter the catalogue". Slow marquee of huge outlined brand names (Sony, Dell, Apple, Samsung…) separated by accent dots; hovered brand fills solid black; click → /shop?brand=x.

## 9. Customers
Left: "—— CUSTOMERS" + names with initial avatars (Priya Mehta, Arjun Sharma, Rahul Verma); active = black avatar/text. Right: outlined "99" quote icon (accent, ~48px, stays fixed while the quote text swaps), big quote, "—— Name  BOUGHT …". Hover/click swaps the quote (fade).

## Navbar scroll behaviour
Hides while scrolling down; reappears as a white bar when scrolling up; dark/transparent at the very top.

## 10+. Further sections: none known (footer follows)

## Footer (dark)
"One email a week." / "Only when it's worth it." (serif italic grey) + email field with round submit + caption.
Address/phone/email with icons + socials, Shop / Account / Company columns, giant "nexora" wordmark with diagonal gradient (white top-left → lavender-grey → dark, fading at the bottom), thin line, then bottom row "© 2026 NEXORA TECHNOLOGIES PVT. LTD." + "BACK TO TOP ↑"; blue glow line on top.
