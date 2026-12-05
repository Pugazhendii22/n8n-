# New Reels — Agent Reach Verification (batch of 18)

**Date:** 2026-12-05 · **Library:** 35 → **53 reels** · **Method:** `agent-reach web read <instagram url>`
(web/Jina backend; the `instagram` channel has no single-post `read` action)

Raw captures: `docs/reel-pages-new.json` · comparison: `docs/caption-compare-new.json`

---

## 1. Link health — 18/18 ✅

| Check | Result |
|---|---|
| New reel URLs reachable | **18/18** |
| Author handle present in fetched page | **18/18** |
| GitHub handles named in captions we failed to capture | **0** |
| Comment-bait captions | **7/18** |

The 7 bait posts ask you to comment a keyword before they hand over the goods:
`TIPS`, `TEXT`, `HARNESS`, `FAST`, `Code`, `CRO`, `SKILLS`.
That is useful signal: those reels deliberately withhold their content, so a low
extraction count there is the creator's choice, not our failure.

## 2. GitHub handles — 5 unique, 1 broken

| Handle | Verdict |
|---|---|
| `anthropics/skills` | ✅ 204,523 ★ |
| `obra/superpowers` | ✅ 333,013 ★ |
| `nateherkai/scroll-craft` | ✅ 5,746 ★ |
| `genieincodebottle/pqc-readiness-check` | ✅ 1 ★ |
| `emilkowalski/apple-design` | ❌ **404 — does not exist** |

`DgYu32xIKPj` ("Master the Apple AI Design Trend") has `emilkowalski/apple-design` saved as a
tool. The reel says *"everyone is using the apple-design skill"* but never gives a URL;
the pipeline constructed one from the name. The repo doesn't exist — a hallucinated link,
not a misread. This is the first *true* hallucination found; the earlier four were OCR
errors or creator-side dead links.

## 3. Caption vs extraction

| | |
|---|---|
| Captions with substantive prose | 17/18 |
| Reels where our key_points preserve the caption's facts | 17/18 |
| Only reel where caption added nothing | `DgYu32xIKPj` (bait + hallucinated repo) |

Because this batch is mostly technique content, `tools = 0` for 12 of 18 is correct.

### Where we still lose fidelity
Paraphrase, not omission. Example — `DgjscSVBsYs` caption says:

> *"Pick one base unit, 8px, and only use its multiples: 8, 16, 24, 32… Put the scale in CSS variables"*

we store: *"Adopt an 8px base unit scale (8px, 16px, 24px, 32px) across your design system"* — same
facts, no copy-paste snippet. Same story on `DgjztsLg4td` (the "31% of stores check nothing" stat
survives, the benchmark attribution doesn't).

So the caption fix stands as the single highest-value change: store the caption verbatim
alongside the extraction instead of relying on the model to carry every detail through paraphrase.

## 4. Cross-batch summary (all 53 reels)

| Batch | Reels | Links OK | Broken GitHub handles |
|---|---|---|---|
| Original | 35 | 35/35 | 4 (2 OCR `l→1`, 2 creator-side dead) |
| New | 18 | 18/18 | 1 (`emilkowalski/apple-design`, hallucinated) |

Broken-link rate is 5 out of 45 unique handles ≈ **11%** — a GitHub HEAD check at extraction
time would catch all five classes of this. Still the recommended guard.
