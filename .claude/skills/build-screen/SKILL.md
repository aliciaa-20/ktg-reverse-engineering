---
name: build-screen
description: Build or update one screen of the recreated site from its spec (docs/spec/screens/<screen>.md) and the describer's diff notes (docs/spec/diffs/<screen>.md). Use when the user says /build-screen <screen>, "build the <x> screen", or "apply the diffs for <x>".
---

# Build a screen from its spec

Argument: the screen name, matching `docs/spec/screens/<screen>.md`. If none is given, ask which one.

Never open or fetch the reference site. The spec and any photos the user pastes are the only sources.

## Steps

1. `git pull --rebase` (stash first if there are uncommitted changes, pop after).
2. Read, in this order:
   - `docs/spec/01-tokens.md` and `src/index.css` (the `@theme` tokens)
   - `docs/spec/00-sitemap.md` (route, owner)
   - `docs/spec/screens/<screen>.md`
   - `docs/spec/diffs/<screen>.md` if it exists: only the newest `## Pass N` lines not yet marked ✅
   - the existing `src/screens/<Screen>.jsx` and the components it uses, if they exist
   - `src/components/` file list, so you reuse what's there
3. Check ownership (CLAUDE.md). If this laptop doesn't own the screen, or the change needs a route, token or shared component owned by Dev A and this is Dev B, tell the user the exact line to send the owner, and build everything else.
4. Build:
   - Section by section in spec order. Exact text from the spec, word for word.
   - Token classes only (`bg-primary`, `text-muted`, `rounded-card`…). If the spec needs a colour/font/radius that isn't a token, add it to `@theme` (Dev A) or ask for it (Dev B).
   - Repeated items come from an array in `src/data/<screen>.js`, mapped in the component.
   - Every interaction listed in section 4 of the spec gets working React state (open/close, tabs, toggles, form validation with the exact messages, hover styles via Tailwind `hover:`/`transition`).
   - Responsive: mobile-first; follow spec section 5, otherwise the defaults in `docs/PROCESS.md` §6. No sideways overflow at 375px.
   - Unclear detail → the obvious default plus `{/* TODO(spec): question */}`.
   - New screen: tell Dev A to add the `<Route>` in `src/App.jsx` and the `{path, name}` entry in `src/routes.json` (or add them yourself on laptop A).
5. For diffs: fix every unmarked line of the newest pass, then mark each fixed line in the diff file with ` ✅`.
6. Run `npm run build`. Fix any errors.
7. Update this screen's rows in `docs/FEATURES.md` (screen row, components, interactions: ✅/🟡/❌).
8. Reply with at most 5 lines: what was built, the `TODO(spec)` questions for the describer (numbered, short, answerable by looking), and "run /push-update when ready". Don't push yourself.
