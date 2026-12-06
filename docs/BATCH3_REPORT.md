# Batch 3 — Agent Reach Verification (16 new reels)

**Date:** 2026-12-06 · **Library:** 53 → **69 reels** · **Method:** `agent-reach web read <url>`

Raw: `docs/reel-pages-b3.json` · verification: `docs/b3-gh-verify.json`

---

## 1. Link health — 16/16 ✅

All new reel URLs resolve, all carry their author handle. **No repos named in captions were missed**
by our extraction (8 unique handles in this batch, 8 captured).

**7 of 16 are comment-bait** (`UI`, `PROMPZ`, `PLUGZ`, `Skill`…) — same pattern as batch 2. Those
reels withhold the goods behind a comment, so a thin extraction there is expected.

## 2. GitHub handles — 8 verified, 1 broken

| Handle | Verdict |
|---|---|
| `agricidaniel/claude-seo` | ✅ 34,862 ★ (redirects from `AgriciDaniel`) |
| `pmndrs/react-three-fiber` | ✅ 34,175 ★ |
| `rdev/liquid-glass-react` | ✅ 6,879 ★ |
| `paper-design/shaders` | ✅ 4,112 ★ |
| `ruucm/shadergradient` | ✅ 3,346 ★ |
| `aminforou/mcp-gsc` | ✅ 2,352 ★ |
| `iannuttall/seo` | ✅ 674 ★ |
| `anthropics/prompt-library` | ❌ **404 — does not exist** |

### `anthropics/prompt-library` is a naming error — fixable
Found on `Dgh-dyGhjmM` ("Claude Design Skills Ranked"), stored under the name **`frontend-design`**.

Also a hallucinated owner: **Anthropic has no `prompt-library` repo.** But the thing the reel shows
*does* exist — `frontend-design` is a folder inside **`anthropics/skills`** (19 skills listed there:
`canvas-design`, `frontend-design`, …). So the correct URL is:

```
https://github.com/anthropics/skills/tree/main/skills/frontend-design
```

Not a dead end like `emilkowalski/apple-design` — it's the wrong path shape, and the validation step
should follow a `/tree/`-style lookup rather than inventing a repo.

## 3. Quality defect — one reel extracted to nothing

`Dfl4YKdA0NX` — *"Untitled"*, category `other`, **0 key_points, 0 tools, no confidence, no tags.**

But its caption (via Agent Reach) is complete:

> *"Your vibecoded site works. That doesn't mean it's finished. Paste these into Claude and let it
> fix them one by one: Remove horizontal scrolling · Find broken links · Add a mobile menu · Add a
> favicon · Fix page titles · Add meta descriptions · Fix footer links · Add a custom 404 page ·
> Fix the copyright year · Compress images…"*

A full 12-item checklist, already in text form, and we stored nothing. This is the strongest
evidence yet for the caption fix: had we kept `caption_verbatim`, this entry would have been perfect
with **zero** video analysis.

## 4. Duplicate content — 4 "Top 10 skills" reels from one creator

`@brochbuilds` has four reels with the same "Comment SKILLS" pitch:
`De2C0LADUkG`, `De4nm5IE5PQ`, `DgbN9_kjqc1`, `Dgh-dyGhjmM`.
Different lists (design / security / automation), so not true duplicates — but a future "same creator,
same CTA" flag would let you collapse them on the site.

## 5. Running total — 69 reels, 53 handles checked

| Batch | Reels | Links OK | Broken handles | Failure type |
|---|---|---|---|---|
| 1 | 35 | 35/35 | 4 | 2 OCR `l→1`, 2 creator-dead |
| 2 | 18 | 18/18 | 1 | hallucinated owner |
| 3 | 16 | 16/16 | 1 | **wrong path shape (fixable)** |
| **Total** | **69** | **69/69** | **6 / 53 ≈ 11%** | |

Every broken link found so far would have been caught by a validation step — and 3 of the 6 are
mechanically repairable (`l↔1` swap, `/tree/` lookup). None require re-analysing a video.
