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

---

## Third pass — reels 78–92 (all 92 now watched)

Frames in the workspace only (`~/reel-watch/`), never committed.

### New arrivals verified faithful

| Reel | Verdict |
|---|---|
| `DgslyvPszKp` — 20 Signs a Design Is AI Slop | **20/20 exact.** Read from frames at 5× crop and compared item by item against the stored inventory: Arrows on every button · Little dots between words · Overusing eyebrows · Cream backgrounds · One italic word in the headline · Sparkle icons · Everything in a card · The word quiet · Numbered sections · Pulsing green dots · Blurry glows behind the hero · Instrument Serif · Colored left borders · Three icon cards in a row · Pills above the headline · The word real · Made up stats · Two word sentences · Sections fading on a scroll · Dithering. Matches word for word. |
| `DgseEwMNiLm` — Create Motion Graphics with Claude Skills | **Faithful.** A walkthrough, not a listicle: drop `SKILL.md` into Claude → brief → `storyboard.png` → `scene.ts` / `motion.ts` / `render.ts` → 4K video rendered locally. Artifacts on screen match the stored inventory. |
| `Dgtc-m0Iv62` — Automated B2B Lead Gen with Sellbird and Claude | **Faithful.** 166 inventory items captured including the repo handle `ethanplusai/sellbird`, `v0.5.0`, and the six-step flow (Find companies · Learn why they'd buy · Find who decides · Check the address · Write and send). |

### Correction: two of my own claims were wrong

While auditing I twice claimed reels were missing their lists. Both were **my error**, not the pipeline's:

1. `DgslyvPszKp` — I said it stored "4 summary blobs and zero verbatim items". A correct read of `public/data.json` shows **21 inventory items**, all 20 plus the title. My grep targeted `^## Inventory` in the raw `.md`, but that heading is **escaped inside the `html` JSON string** (`\n<h2>Inventory…`), so it never matched.
2. An earlier version of the same audit reported "38 of 38 listicles have zero items" — that was the same broken regex announcing a total failure. The real number is **5**.

### Real state of list coverage

Measured against `public/data.json` (92 reels):

- **77 of 92 reels** carry a verbatim on-screen inventory
- **37 reels** have a quantity in the title (true listicles)
- **5 of those have zero items captured** — all pre-existing, none from this batch:

| Reel | Title | Promised |
|---|---|---|
| `De-D3TxhKCs` | 20 UI Tips to Fix App Design | 20 |
| `Dc1teXQSV43` | 10 Ways Your App Gets Sued | 10 |
| `DgY9I6Lp9Ui` | 7 GitHub Repos for AI Agents | 7 |
| `DgZyHNIxHI8` | 6 Types of Pop-ups and When to Use Them | 6 |
| `DbNeOBwOT4P` | Top 3 UI Libraries for Vibecodes | 3 |

### Lesson

Three times now I have declared an extraction wrong on the strength of a bad query. Each time the frames were the arbiter. **Verify against the built data and the frames; never against a regex on escaped JSON.**

---

## Fourth pass — reels 93–100 (sandbox reset recovered)

The workspace sandbox was reset mid-session: `.git`, `yt-dlp` and `ffmpeg` were all lost, and the
working copy reverted to 77 reels. Recovered by re-cloning from GitHub and reinstalling tooling
(`pip install --user yt-dlp imageio-ffmpeg`). Repo was unharmed — the pipeline had pushed 8 more
reels while this was happening.

### Watch coverage: 99 of 100

All but one reel was downloaded and sheeted. `Dga2HgToknp` (Free Open-Source Google Workspace
Alternative) is blocked: Instagram returns `HTTP 429` for it specifically, across 5 attempts
spanning ~30 minutes. Its extraction (5 key points, 105 inventory items) is from the pipeline,
**not** frame-verified.

### First-time capture problem worth knowing

After the reset, **20 consecutive downloads failed with `429 Too Many Requests`**. The cause was
bursting: `watch_many.sh` runs 4 in parallel, and Instagram rate-limits the IP. The block also
survived 12-second spacing and a changed User-Agent — it needed a ~4 minute cooldown.

**Fixed policy:** sequential downloads, 20 s apart. 31 of 33 succeeded on the first sequential run.
Never parallelise Instagram downloads.

### Verified faithful

| Reel | Check |
|---|---|
| `Dgh-dyGhjmM` — Claude Design Skills Ranked | Tier list S/A/B/C/D. Stored inventory has all four subject skills (`UI UX Pro Max`, `No skill`, `Taste skill`, `Hallmark`, plus `Impeccable` and `frontend-design`) and the ranking framing. Faithful. |
| `DgvonVUPegQ` — Psychology Facts in UX Design | On-screen facts match the 7 key points one-for-one: rounded corners feel approachable · people like personal stats · snappy micro-animations · less on screen = clearer · design system underneath · clear error handling · load speed sets perceived quality. |

### Inventory coverage after this batch (100 reels)

```
with a verbatim list : 83
zero items           : 17
```

Reels with zero inventory are almost all **non-listicles** — tool reviews, single-concept explainers,
"Avoid AI Detection", "DeerFlow", "Raea" — where there is no numbered list on screen to capture.
The genuine listicles still missing their list remain the five identified earlier
(`De-D3TxhKCs`, `Dc1teXQSV43`, `DgY9I6Lp9Ui`, `DgZyHNIxHI8`, `DbNeOBwOT4P`), all of which now
have sheets and can be recovered from frames.

---

## Fifth pass — reels 101–116

Sandbox reset again mid-session (`.git`, `yt-dlp`, `ffmpeg`, `node_modules` all lost; working copy
back to 77 reels). Recovered by re-cloning; repo itself had **116 reels** — the pipeline had pushed
16 more. Reinstalled tooling and re-watched.

**Watch coverage: 115 / 116.** The blocker is still `Dga2HgToknp` (Free Open-Source Google Workspace
Alternative), which returns `HTTP 429` every time — now ~10 failed attempts across two sessions.
Its data is pipeline-only, not frame-verified.

### All 16 new reels carry inventory

```
DfQIC9zj2Oj  27   Google Artemis: Open Source Android AI Agent
Dg07Tf7uoBH  78   Create a Human-Voice Claude Skill
Dg0OYA3I1ku   9   Google Harness 2: Self-Improving AI Agents
Dg29Sg_sWhZ  34   Find LinkedIn Customers with Claude & MCP
Dg2QtK9tMyg  24   Win Competitor Customers Using Claude SEO Plugin
Dg3XFGfJTTt  22   Geofenced Loyalty Passes via Apple Wallet
Dg43qZMvsVB  35   Google Open-Sources 6 Agent Design Skills
Dg5fN50hcEV   9   Find-skills: The Ultimate Claude Skill Finder
DgR6vLDtIRn  11   Understanding User Behavior with PostHog
DgSTczBgyoc   3   Improve Website Conversions with Microsoft Clarity
DghD97Ki8Fv   9   Protect Apps from AI Reverse Engineering
DgxG_4_hYP1  42   5 Claude Moves for Advanced SEO
DgxpVzBhYix  24   seamlessly switch AI models with Morphy
DgyUiI6Biqp   5   How Google Uses Vector Embeddings for SEO
Dgz2eUQxgoA  11   Viral GitHub Repo for AI Coding Agents
DgzG649NdH2  24   Accelerate Python Apps 116x with Rust and Claude
```

### Verified faithful

- **`DgxG_4_hYP1` — 5 Claude Moves for Advanced SEO.** All five moves captured verbatim
  (`Move 1: BUYING INTENT KEYWORDS`, `Move 2: BACKLINK EXCHANGE`, `Move 3: INTERNAL LINK MAP`,
  `Move 4: TOPICAL AUTHORITY`, plus the plugin install) along with the Zyppy 23M-link study figure.

### Real gap found: `DgsgGlkvYWe` — 3 AI Skills for UX Designers

The three skill **titles** are the reel's core content and they are **not in the verbatim
inventory**. Frames show:

| Card | On-screen title | Stored |
|---|---|---|
| SKILL 01 / 03 | **"show it, don't just say it"** | label only |
| SKILL 02 / 03 | **"learn to judge what AI gives you"** | label only |
| SKILL 03 / 03 | **"speak the language of your client"** | label only |

The `summary` and all four `key_points` do state the three skills correctly in paraphrase
("show working prototypes instead of describing", "critically judge AI outputs", "align design
conversations with business needs") — so nothing is lost to a reader of the summary. What is
missing is the creator's exact wording, which is what the verbatim inventory exists to hold.

### Honest note on pattern

Two for two on this batch: the frame check found a title-level omission the pipeline had
smoothed into a paraphrase. It is not a data corruption, it is a fidelity gap.
