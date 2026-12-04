# Screen: home

Route: `/` · Owner: A · Priority: 1 · Source: describer notes + 4 phone photos

## Global
Dark site (#07070a) with a starfield; announcement bar "• Welcome to NEXORA — UI Reverse Engineering Challenge. Good luck!" (mono, dismissible ×).
Navbar: rounded-square N logo + "nexora", Shop ▾ (dropdown), New In, PC Builder, Offers · right: search "Search devices, brands..." with "/" key hint, wishlist, bag (blue count badge), white "Sign in" pill.
Cursor: native pointer + in-site follower: small filled dot glued to the pointer, outer circle that chases it (#5e61ff).

## 1. Hero: 3D ring (auto-advances every 7 s; drag / tabs; NOT scroll-driven)
- Round platform seen from ~30° above, glowing edge in the item colour; portrait product cards stand upright on it; front card active with border in item colour.
- Left (small left margin, block vertically centred, large headline): "0X / 06 —— CATEGORY" (category in item colour, mono), white headline (bold sans + serif italic), grey description, white pill "Shop <category>" with coloured arrow circle, link "Browse all 6 categories".
- Bottom-left tabs 01–06 (active white with coloured line), centre "DRAG THE RING", bottom-right "SCROLL".
- Items/copy/colours: see src/data/heroWheel.js.

## 2. Perks marquee (light)
Two rows only: top scrolls left, bottom (grey) scrolls right; sentences separated by four-pointed sparkle stars:
Free express delivery over ₹5,000 · 7-day replacement · Genuine serial numbers · No-cost EMI on cards · Ships in 24 hours · Sealed manufacturer warranty

## 3. Manifesto (light)
Label (TODO(spec) text), big paragraph (same weight as hero headline) revealed word by word on scroll:
"We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty."
Stats: 24 · 6 · 24h · 7-day (captions TODO(spec)).

## 4. Departments (light) — order vs manifesto: TODO(spec)
"—— THE DEPARTMENTS" (tiny, accent) · "Six aisles. *Nothing* filler." · right: "Pick a department to see every device we stock in it, with live prices and stock."
Bento: Smartphones big on the left; Laptops + Headphones stacked on its right (together = smartphones height); Smartwatches, Tablets, Accessories equal row below.
Card: photo, dark bottom fade, icon top-left, number top-right, "N DEVICES" mono + bold name; big card has round arrow button. Counts 4/2/5/2/3/7. Links to category page.
Cursor ring grows into filled #5e61ff "EXPLORE" circle over these cards only.

## 5+. Further sections: TODO(spec)

## Footer (dark)
"One email a week." / "Only when it's worth it." (serif italic grey) + email field with round submit + caption.
Address column, Shop / Account / Company link columns, giant gradient "nexora" wordmark cut off at the bottom; blue glow line on top.
