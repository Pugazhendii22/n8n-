# UI Design Playbook

**Distilled from 69 reels** in this library — 42 UI/UX, 12 AI-tools, 5 dev-tools.
Every rule below traces to a specific reel (slug in `[ ]`). Numbers are as the reels state them.

> **Fast path:** if you only read one section, read [§9 Anti-AI-slop](#9-anti-ai-slop-checklist) —
> it's the checklist that fixes the most common failure, and [§11 Skills](#11-the-claude-skills-ranked)
> tells you which Claude skill does the work for you.

---

## 1. Colour

| Rule | Source |
|---|---|
| Split colour **60 / 30 / 10** — main, secondary, accent. Never equal thirds. | `[DfhslhKNWwE]` |
| Build a palette from **one brand hex**: make it shade 900, then mix in white for 700 / 500 / 300 / 100 / 50. | `[Dgjwii9OSTr]` |
| Assign shades by role: **700 pressed · 500 icons · 300 borders · 100 backgrounds · 50 cards**. | `[Dgjwii9OSTr]` |
| Kill the default **cream + orange** pairing — it's the biggest AI tell. | `[DgbdGymIfzP]` |
| **Desaturate** brand colours for dark backgrounds or they vibrate. | `[Dgayat5pgPa]` |

### Dark mode, in order
1. **Never `#000000`** — use a soft dark grey (`#121417`) so depth survives. `[Dgayat5pgPa]`
2. **Elevation = lighter surface**, not shadow. Panel → panel-2 → hover, each a step lighter.
3. Titles **off-white**, secondary text **muted grey** — never pure white on dark.
4. Body text contrast **≥ 4.5:1** (WCAG AA).

---

## 2. Spacing & layout

- **One base unit, 8px.** Use only multiples: **8, 16, 24, 32.** `[DgjscSVBsYs]`
- **Small gaps inside a group, large gaps between groups** — the eye should read structure before words.
- Put the scale in **CSS variables** (`--space-1: 8px` …) so nobody types a random `13px` again.
- **Snap carousels to full cards**; **slide** reordered list items, never teleport them. `[DgafL-tR4Ql]`
- **Baseline-align** mixed text sizes; **right-align numbers** in tables. `[DgOqFLYOEJF]`
- Group by **common region / proximity / signifiers**; use **sticky section headers** for long pages. `[DgafL-tR4Ql]`

### Layout vocabulary — use these names when prompting AI
`Scrollytelling` · `Horizontal Track` · `Snap Feed` · `Split Scroll` · `Desktop OS` · `Terminal Page` ·
`Docs Three-Pane` · `Accordion Strips` — naming the layout gets you the exact structure instead of a
generic page. `[DgiLyrNx5Xx]`

### Hero sections — pick one
Centered (classic balance) · Split-screen (text + imagery) · Full-bleed (impact) ·
Typography-first (bold message) · Grid (multiple features). `[Dge68xsObOo]`

---

## 3. Typography

- **Drop generic serif + grotesk pairings.** `[DgbdGymIfzP]`
- **Sentence case** for labels; **left-align** paragraphs. `[DgOqFLYOEJF]`
- **Monumental type scale** with **~60% negative space** reads as premium; small type in a busy
  layout reads as template. `[DgZgELsiI9g]`
- Remove **interpuncts** and **eyebrow labels** — two named AI clichés. `[DgZgELsiI9g]`

**Text-animation menu** (use sparingly, and only to guide hierarchy):
Mask Slide · Slot Machine · Pixel Reveal · Explode In `[DgF-5QUy84_]`
Typewriter · Fade Up · Blur In · Split Reveal `[DgdCjdMx8Fk]`
Tracking Expand · Marker Highlight · Strike Rotate · Scramble Decode · RGB Glitch · Number Count-up `[DgdCjdMx8Fk]`

---

## 4. Depth

- **Layer subtle shadows** rather than one heavy blur. `[DgOqFLYOEJF]`
- **Natural lighting** — one implied light source, consistent direction. `[DgbdGymIfzP]`
- **Apple-style depth**: floating menus, dimming the backdrop, soft shadow to lift the active layer. `[DgYu32xIKPj]`
- Use **real subject imagery**, never **fake dashboards**. `[DgbdGymIfzP]`

---

## 5. Motion & micro-interactions

### The core numbers
| Thing | Value | Source |
|---|---|---|
| Dialog entrance | **scale from 0.97** (not 0), + opacity 0→1 | `[DgbObsDB4NV]` |
| Button press | `scale(0.97)`, `transition: scale 150ms ease-out` | `[DgbObsDB4NV]` |
| Menu open/close | **150 ms** | `[Df6mfAgiHBz]` |
| Error shake | `translateX(0,-10,10,-6,6,-3,0)` over **360 ms** | `[DgbObsDB4NV]` |
| Spinner on fast loads | **delay 300 ms** so it doesn't flicker | `[DgafL-tR4Ql]` |

### Rules that prevent jank
- Animate **`transform`**, never `top/left` — otherwise the browser repaints every frame. `[DgbObsDB4NV]`
- To animate `height: auto`, set `:root { interpolate-size: allow-keywords }`. `[DgbObsDB4NV]`
- On theme switch, kill transitions: `.theme-switching * { transition: none !important }`. `[DgbObsDB4NV]`
- **Reduce animation frequency on frequently used actions** — delight decays fast. `[DgOXXIOtR2O]`

### Feel
- **Physics, not keyframes**: inertia, snapping, object constancy on numbers. `[DfPruJSxggG]`
- Hand **release velocity to a spring** on drags; **rubber-band** past edges then spring back. `[DgbObsDB4NV]`
- **Directional slides** for multi-step wizards — slide in from where you're heading, no crossfade. `[DgbObsDB4NV]`
- **Expand the same element across states**; don't swap two disconnected objects. `[DgOXXIOtR2O]`
- Icons: **crossfade + blur + scale**. `[DgOXXIOtR2O]`
- Reveals: use **masks**. Focus: **dim the background**. `[DgOXXIOtR2O]`

### 12 button micro-interactions `[Dga3K5OOVMF]`
Hover: Magnetic · Liquid Fill · 3D Press
Motion: Morphing · Elastic · Border Chase
Reveal: Text Roll · Ripple · Split Reveal
Feedback: Spotlight glow · Progress Morph · Success transition

### 6 tab-bar patterns `[DgfMAIwB8er]`
Sliding Pill · Liquid Bulge · Floating Notch · Icon Fill · Expanding Label · Bubble Float
*(the reel's own verdict: ship Floating Notch + Icon Fill)*

### Interaction laws worth knowing
- **Fitts's law** — bigger targets are easier to hit. Make the *whole* component the target. `[DfPruJSxggG]`
- **Hick's law** — fewer choices decide faster. `[DgOXXIOtR2O]`
- **Poka-yoke** — confirmation steps for destructive actions. `[DgafL-tR4Ql]`
- **Postel's law** — accept messy input, format it for them. `[DgafL-tR4Ql]`
- **Labor illusion** — show work being done to justify a wait. `[DgafL-tR4Ql]`

---

## 6. Forms

- **Validate on blur**, not on every keystroke — typing-time errors cause fatigue. `[DgjztsLg4td]`
- **Clear the error the instant it's fixed.** `[DgjztsLg4td]`
- Do **not** wait until submit: **31%** of top stores do, and testers came to a dead stop. `[DgjztsLg4td]`
- On error: **red + shake** together (see §5) — colour alone is invisible to some users.
- **Actionable button text**: "Book for $186", not "Submit". `[DgOqFLYOEJF]`
- Keep **destructive actions away** from the primary save button. `[DgOqFLYOEJF]`
- Empty states get a **clear CTA**. `[DgOqFLYOEJF]`

---

## 7. Dropdowns, menus, overlays

### Dropdown contract `[Df6mfAgiHBz]`
1. Trigger obvious: **≥48 px height**, clear caret, distinct hover state.
2. **Flip upward** automatically near the viewport bottom.
3. Full keyboard: **↑↓ navigate, Enter select, Esc close**.
4. **Search filter** once the list reaches **10+ items**.
5. Open/close at **~150 ms**.

### Nested submenus `[Dgj_K1QPNfu]`
Diagonal mouse movement cuts corners and lands on the wrong item. Add a **safe triangle**
(tolerance zone) between parent item and submenu.

### Six popup types — match type to intent `[DgZyHNIxHI8]`
| Type | Use for |
|---|---|
| Modal | critical, irreversible decisions |
| Bottom sheet | quick choices on mobile |
| Toast | brief confirmation, non-blocking |
| Popover | extra detail, pinned to its element |
| Drawer | filters, cart, navigation |
| Full-screen takeover | onboarding / checkout |

---

## 8. Feedback & loading

- **Pulse** to confirm a successful action. `[DgOXXIOtR2O]`
- **Skeleton loaders**, lazy-loading, optimistic updates. `[Dgh8EpMzzrx]`
- **Blurhash** placeholders for images; **View Transitions** for page changes. `[De-D3TxhKCs]`
- Command menu (⌘K) for power users. `[De-D3TxhKCs]`
- Modern asset formats **WebP/AVIF** + **Brotli/Gzip**. `[Dgh8EpMzzrx]`
- **Debounce** search, **dedupe** API calls, **stream** AI tokens. `[Dgh8EpMzzrx]`
- Test on **real phones and real networks** — kill Wi-Fi mid-payment, ensure idempotency on retries. `[DgUQQPguUja]`

---

## 9. Anti-AI-slop checklist

Run this on anything an AI generated. Each line is a named cliché with a fix `[DgbdGymIfzP] [DgZgELsiI9g]`:

- [ ] Cream + orange palette → **replace with a real 60/30/10 scheme**
- [ ] Generic serif/grotesk pairing → **pick type with character**
- [ ] Interpuncts (`·`) sprinkled in headings → **delete**
- [ ] Eyebrow label pill above every header → **delete**
- [ ] Glowing background blob → **delete or replace with real depth**
- [ ] Fake dashboard mockups → **real subject imagery**
- [ ] Flat, shadowless surfaces → **layered shadows + one light source**
- [ ] Static everything → **subtle scroll-driven motion**
- [ ] Cramped layout → **~60% negative space, monumental type**
- [ ] "Submit" / "Get Started" → **specific action labels**

The target state is **editorial luxury**: monumental typography, floating product shots,
realistic lighting, generous negative space. `[DgZgELsiI9g]`

---

## 10. Accessibility & platform

- Contrast **≥ 4.5:1** for body text (WCAG AA). `[Dgayat5pgPa]`
- Contrast is not optional: every colour decision above assumes it.
- **Keyboard parity** on every overlay (see dropdown contract).
- Name components after **physical metaphors** — carousel, pill, drawer, breadcrumbs — users
  understand them instantly without explanation. `[DgjlCMCoHx9]`

---

## 11. The Claude skills, ranked

An independent ranking from `[Dgh-dyGhjmM]`, with live GitHub star counts verified via Agent Reach:

| Tier | Skill | Why |
|---|---|---|
| **S** | **frontend-design** (in `anthropics/skills`) | Replaced a complex dashboard with one concise summary sentence. Best-in-class. |
| A | Impeccable | Creative, non-obvious visualisers |
| B | Hallmark — `Nutlope/hallmark` **65,129 ★** | Anti-AI-slop for Claude Code / Cursor / Codex |
| C | Taste — `Leonxlnx/taste-skill` **124,652 ★** | Clean but generic layouts |
| D | UI UX Pro Max — `nextlevelbuilder/ui-ux-pro-max-skill` **157,564 ★** | Most stars, most generic output |

> Popularity ≠ quality here: the two highest-starred skills rank C and D.

**The five worth installing** `[DgkjUZgvdM3]`:
1. **frontend-design** — kills generic templates
2. **superpowers** (`obra/superpowers`, **333,013 ★**) — enforces clarify → plan → build → review
3. **ui-ux-pro-max** — auto-picks styles, palettes, fonts
4. **canvas-design** — text prompt → production-ready posters
5. **theme-factory** — consistent colour + type across a design in one prompt

All five live in **`anthropics/skills`** (**204,523 ★**, 19 skills) except superpowers.

Other skills from the library: `trailofbits/skills` (8,616 ★) · `jakubkrehel/skills` (13,282 ★) ·
`google-labs-code/stitch-skills` (15,653 ★) · `czlonkowski/n8n-skills` (6,751 ★) ·
`agamm/claude-code-owasp` (493 ★) · `AgriciDaniel/claude-cybersecurity` (310 ★)

---

## 12. Assets & references

**Component/animation libraries** (verified):
`DavidHDev/react-bits` **53,277 ★** · `pmndrs/react-three-fiber` **34,175 ★** ·
`greensock/GSAP` **31,698 ★** · `darkroomengineering/lenis` **17,600 ★** ·
`rdev/liquid-glass-react` **6,879 ★** · `paper-design/shaders` **4,112 ★** ·
`ruucm/shadergradient` **3,346 ★** · `tengbao/vanta` **7,473 ★**

**Where to look for inspiration** — 60fps.design (filter by gesture: drag, flick, gyroscope, scroll;
by effect: blur, bounce, morph, parallax) `[DfuutRBgbHZ]`, CTA.gallery, Footer.design,
styles.refero.design (AI-readable `DESIGN.md` files) `[DgWw9C5h8P6]`

---

## 13. Paste-into-AI block

```
Design rules for this UI:
- Colour: 60/30/10 split. One brand hex → shades 900/700/500/300/100/50.
  700 pressed, 500 icons, 300 borders, 100 backgrounds, 50 cards. Desaturate on dark.
- Dark mode: base #121417 (never #000). Elevation = lighter surface, not shadow.
  Off-white titles, muted grey secondary. Body contrast >= 4.5:1.
- Spacing: 8px base only — 8/16/24/32 as CSS variables. Tight inside a group, loose between groups.
- Motion: 150ms transitions. Dialogs scale from 0.97. Press = scale(0.97).
  Errors = red + shake (360ms). Animate transform only, never top/left.
  Spinners delayed 300ms. Reduce motion on frequently used actions.
- Dropdowns: >=48px trigger, flip up near viewport bottom, full keyboard
  (arrows/Enter/Esc), search filter at 10+ items, 150ms open/close.
- Forms: validate on blur, clear errors instantly, never wait for submit.
- No AI slop: no cream+orange, no interpuncts, no eyebrow pill badges,
  no glowing blobs, no fake dashboards, no generic serif+grotesk.
  Use ~60% negative space and a monumental type scale.
- Every interactive element: keyboard reachable, 48px minimum target.
```

---

## Provenance

| Field | Value |
|---|---|
| Reels mined | 69 (42 UI/UX · 12 AI-tools · 5 dev-tools · 10 other) |
| Key points available | 328 |
| Tips used | 68 |
| Tools catalogued | 172 (37 with verified stars) |
| Star/handle verification | Agent Reach 1.6.1 + GitHub API, 2026-12-06 |
| Site | https://n8n-roan-nine.vercel.app |
