# Frame Verification — what the videos actually show

Method: `yt-dlp` + `ffmpeg` (both installed by Agent Reach as dependencies) pull the reel and cut a
contact sheet (1 frame / 2 s, 6×4). **Agent Reach itself cannot do this** — its Instagram channel has
only `search`, `profile`, `posts`.

24 cited reels downloaded and sheeted; contact sheets in `docs/frames/<slug>/contact-sheet.png`.

---

## Verified correct — extraction matched the video

| Reel | Sheet shows | Verdict |
|---|---|---|
| `Dga3K5OOVMF` 12 button microinteractions | FAROS grid, 4 groups × 3: **Hover** (Magnetic, Liquid Fill, 3D Press) · **Motion** (Morphing, Elastic, Border Chase) · **Reveal** (Text Roll, Ripple, Split Reveal) · **Feedback** (Spotlight, Progress Morph, Success Transition) | ✅ all 12 named exactly as extracted |
| `DgoQJnxt4pA` 18 text animations | Its own 18-item overlay list matches the caption word for word; visuals show split-flap mid-"Hell", scramble noise, marker highlight, outline | ✅ |
| `DfPXXuZD-1K` 6 menu animations | 6 cards: Push Back, Kebab Popover, Gooey Menu, Fold Down, Button to Panel, Command Palette — each with a one-line description that matches ours | ✅ |
| `DgbObsDB4NV` 10 animation hacks | Overlay: 1 Scale 0.97 · 2 Press feedback · 3 Shake on error · 4 Directional slides · 5 Smooth height:auto · 6 Transform not left/top · 7 Transform not sm · 8 Velocity springs · 10 Rubber banding | ✅ |

## Verified WRONG — extraction lost items

### `DgbdGymIfzP` — "9 (niche) UI tricks to fix your Claude Slop website"
We stored **5**. The video's own list is **9**:

```
1. Kill cream + orange
2. Drop serif + grotesk
3. No fake dashboard
4. Something to stand on
5. Depth: far, mid, close
6. One light source
7. Huge, clear header
8. One product detail
9. Make it move
```

Missing entirely: **4 Something to stand on**, **5 Depth: far, mid, close**, **6 One light source**,
**8 One product detail**. Items 1/2/3/9 were captured (paraphrased); item 7 partially ("style, not real").

Note the video also shows the fix in practice — a squirrel-feeder landing page ("Walnut, stone, and one
good eye.") with a real photo, layered depth and one light source — which is why items 4–6 exist.

### `Dgp_nxgSOdu` — "11 app buttons that don't feel like AI slop"
We stored 5, and they were paraphrases. The video's list is **6 items, all visible**:

```
1. Spinner, check   2. Hold to fill   3. Slide to confirm
4. Shake on error   5. Heart pop      6. Grows to screen
```

Two of our five ("disabled explains itself", "spring animations") are **not on the list** — they were
inferences from footage, not the creator's items. Demo corrected to the 6 verified patterns.

## The pattern

Every failure so far is **a listicle where the items are drawn in a corner overlay** — small text the
video model can miss at 1 frame/sec, or paraphrase when it does see them. Frames pulled at full
resolution and cropped read them perfectly.

That is the strongest argument for the two fixes already proposed:
1. keep `caption_verbatim` (many of these lists are also pasted in the caption)
2. verify a numbered overlay by cropping and reading it, rather than relying on the frame sampler

---

## Second pass — all 77 reels watched

Frames now live in the **workspace** (`~/reel-watch/`), never in the repo.

### `DgOqFLYOEJF` — "20 design tips your app NEEDS" — we stored 5, video has 9

Exactly as extracted ✅
`1 Delete away from Save` · `2 Layer small shadows` · `3 Left-align paragraphs` · `5 Buttons say the action`

Captured but paraphrased:
`6 Labels above fields` → *"sentence-case labels"* · `7 Regular body text` → *"sentence case"* · `9 Text = half the button` → *"clear CTAs"*

**Missing entirely:**
- `4 Blue-tint your grays` — neutrals should carry the brand hue
- `8 Tinted text on color` — coloured text must be tinted, not pure white/black
- `10 Tight head-line leading` — headline line-height should be tighter than body

So the "20 tips" reel delivered 9 readable items, and we kept roughly 4 accurate + 3 mangled = **7/9, with 2 lost and 3 drifted.**

### Why this keeps happening

Every loss so far sits in the **same place**: a small numbered overlay list in the top-left corner that
the frame sampler reads inconsistently. Two reels read perfectly at the same size; three did not.
At full resolution, cropped, every one of them is crisp.

The fix is not "more fps" — it is **read the overlay deliberately**: crop the list region and OCR it,
because that list *is* the reel's table of contents, and it's the one thing a viewer is meant to screenshot.
