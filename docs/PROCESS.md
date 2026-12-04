# Event-day process

Goal: score as close to 100% on the judging criteria as we can, building only from what the describer sees and says.

## 1. The viewing laptop (one session; losing it costs us the reference)

The login screen says the session ends **permanently** on any of these: Esc (even to close a popup), leaving fullscreen, refreshing or closing the page, switching tabs or apps, minimising, DevTools, PrintScreen, a second monitor, extensions, VMs or remote desktop. Only an organiser can reset it.

### Prepare the night before
- [ ] Chrome or Edge works; open a **Guest** (Chrome) or **InPrivate** (Edge) window to check. No extensions in it.
- [ ] Only one display; nothing plugged into HDMI.
- [ ] Settings → System → Power: screen off and sleep set to **Never** (plugged in).
- [ ] Settings → Windows Update → **Pause updates**.
- [ ] Settings → System → Notifications: **Do not disturb on**.
- [ ] Turn off startup apps that pop up: WhatsApp, Teams, Discord, OneDrive, Steam, antivirus notices.
- [ ] Charger packed.

### On the day, before logging in
- [ ] Quit every other app (Task Manager if needed). Do not disturb on.
- [ ] Charger plugged in.
- [ ] Ask the organisers: (1) may we take **phone photos** of the screen? (2) is **Ctrl+scroll zoom** allowed? Write the answers in the team chat.
- [ ] Log in only when both devs are ready to type (one login only).

### While the session is live
- **Mouse and scroll wheel only.** Hands off the keyboard.
- **Never press:** Esc, F5, Ctrl+R, Ctrl+W, Ctrl+Tab, Alt+Tab, the Windows key, F11, F12, PrintScreen, Alt+F4.
- Close modals with their **X button** or by clicking outside; never Esc.
- Use the site's own links and buttons to move around, not the browser Back button.
- Forms: only type into the site's fields if needed to see validation or results, then go straight back to the mouse.
- Never leave the laptop unattended. Lunch happens in shifts.
- If the session ends: raise a hand for an organiser at once and keep building from the specs already written.

## 2. Roles
| Who | Does |
|---|---|
| Describer | Explores the reference, says what they see using the vocabulary below, does the diff passes |
| Dev A | Types the global specs, owns tokens/layout/shared components/routes, builds A-screens |
| Dev B | Types screen specs, builds B-screens |

**Channel:** the describer speaks and a dev types straight into the spec file. If the devs are busy, the describer types on their phone into the team chat and a dev pastes it in. If phone photos are allowed, they go in the chat and get pasted into Claude with the spec.

## 3. Timeline (10:00–3:00)
| Time | Stage | Describer | Dev A | Dev B |
|---|---|---|---|---|
| 10:00–10:10 | Briefing | Ask the photo and zoom questions; run the checklist; log in | `git pull`, `npm run dev` | Same |
| 10:10–10:30 | **S1 Recon** | Click through every screen once. Dictate the sitemap, then tokens | Type `00-sitemap.md`, `01-tokens.md`; set `@theme` + font; push | Type screen specs as they're dictated |
| 10:30–12:15 | **S2 Breadth** | Dictate screen specs in priority order | Layout (nav/footer), shared components, A-screens | B-screens |
| 12:15–1:45 | **S3 Fidelity** | Diff passes, screen by screen | Apply diffs | Apply diffs |
| 1:45–2:20 | **S4 Interactions + responsive** | Test every interaction against ours; zoom check if allowed | Fix | Fix |
| 2:20–2:35 | **S5 Freeze** (no new features) | Last look at the live link | `/final-submit` | Proofread report, open live link on a phone |
| 2:35–2:45 | **Submit** | | Submit all four items | |

Push with `/push-update` at least at the end of each stage, so the live link is never far behind.
Rule for S2: by 12:15 every screen in the sitemap has at least a rough version.

## 4. How to describe

Describe from **big to small**: page → section → element → detail. Always **top to bottom, left to right**.

### Measuring by eye
- **Widths** as a fraction of the screen: "content is about two-thirds of the screen, centred"; "sidebar about a fifth".
- **Heights / sizes** relative to something: "heading about 3× body text", "button about as tall as the nav links plus padding", "icon same height as the text".
- **Spacing**: tight / normal / roomy, or "gap about the height of one line of text".
- **Colours**: name the nearest Tailwind-ish shade and nudge: "blue, like blue-600 but a bit more purple", "near-black, not pure black", "very light grey card on white". Say whether it's a gradient (direction + both ends).
- **Fonts**: shape, not name. Geometric round sans (Poppins/Montserrat), neutral sans (Inter/Roboto), serif (Playfair/Merriweather), mono. Note the weights: thin / regular / semibold / bold / black. Note ALL CAPS and letter-spacing.
- **Corners**: square / slightly rounded / very rounded / pill / circle.
- **Shadows and borders**: none / hairline border / soft shadow / strong shadow.

### Vocabulary (use these words)
| Word | Means |
|---|---|
| navbar | top bar with logo and links |
| sticky | stays on screen while scrolling |
| hero | big first section, usually headline + button + image |
| section | full-width horizontal band of the page |
| container | centred column the content sits in |
| card | box grouping one item (image, title, text, button) |
| grid of N | items in N columns |
| sidebar | vertical column at the side |
| pill / chip / badge | small rounded label |
| CTA | main call-to-action button |
| primary / secondary / ghost button | filled / outlined / text-only |
| modal | box over the page with a dimmed background |
| drawer | panel that slides in from an edge |
| dropdown | menu that opens under a button |
| tabs | buttons that switch content in place |
| accordion | rows that expand to show more |
| toast | small message that pops up and disappears |
| carousel / slider | horizontally scrolling items with arrows/dots |
| hover state | what changes when the mouse is over it |
| divider | thin line between things |
| footer | bottom section with links |

### Order for each screen (matches `docs/spec/screens/_template.md`)
1. Overall layout and background
2. Each section top to bottom: elements, **exact text**, icons, images, alignment, size
3. Repeated components and their states
4. Interactions: hover everything, click everything, open every popup, submit forms empty to see the errors
5. Responsive (zoom, if allowed)
6. Anything unclear

## 5. Diff passes (S3)
Put a dev laptop beside the viewing laptop showing **our live Netlify page** of the same screen. Compare section by section and say only the differences:

```
Hero: heading bigger (~48px), bolder. Subtext greyer.
Hero button: more rounded, wider padding, has a right-arrow icon.
Cards: shadow softer, gap between cards larger, title is semibold not bold.
Nav: active link is underlined in primary colour.
```
The dev pastes this into `docs/spec/diffs/<screen>.md` (newest pass at the bottom, headed `## Pass N`) and runs `/build-screen <screen>`.

Order of diff passes: home / landing first (judges see it first), then the screens with the most components.

## 6. Responsive without seeing it
If zoom isn't allowed, use the usual patterns and say so in the report:
- navbar links → hamburger + drawer below `md`
- grids: 4 → 2 → 1 columns; 3 → 2 → 1
- sidebar → hidden behind a toggle below `lg`
- tables → horizontal scroll inside their container
- hero: image moves below the text, headline gets smaller
