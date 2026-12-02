# Reel Links — Agent Reach Verification (source-side)

**Date:** 2026-12-03
**What was checked:** all 35 **Instagram reel URLs** in `content/reels/*.md`, fetched live with Agent Reach 1.6.1
(`agent-reach read <url>` → web/Jina backend), then compared against what our pipeline extracted.

Raw captures: `docs/reel-pages.json` (full page text per slug), `docs/../reel-linkcheck/compare.json`.

---

## 1. Source link health — 35/35 ✅

Every reel URL still resolves and returns its caption. **No dead reels, no deleted posts.**

| Check | Result |
|---|---|
| Reel URLs reachable | **35/35** |
| Author on page vs our `author` field | **34/35 match** |
| Reels whose caption mentions a repo we missed | **0** |

The one mismatch is a scraper artifact, not bad data: `Dga2HgToknp` — our field says
`itsphilrypz`, and that *is* the account (`itsphilrypz`); the page parse picked up a commenter
handle ("Password") because that post's caption is short. The stored value is correct.

---

## 2. The caption is being thrown away

This is the real finding. **35/35 captions contain substantive text** (186–1,867 chars);
**0 were comment-bait**. We extract from the video frames only, and most of what the caption
says never lands in our output.

**Worst case — the motion-rules reel (`DgbObsDB4NV`).** Its caption is the entire tutorial:

```
Paste this into your AI agent so its UI stops feeling stiff:
- Entrances: come in from scale 0.97 + opacity 0 …
- Buttons: shrink to 0.97 on press, transition: scale 150ms ease-out
- Wrong password: red + shake (translateX 0,-10,10,-6,6,-3,0 over 360ms)
- Multi-step forms: slide in from the direction you're heading
- FAQs:  :root { interpolate-size: allow-keywords }  so height:auto animates
- Anything that moves: transform, never top/left
- Light/dark switch: kill transitions mid-switch
- Tooltips: only the first waits, the rest open instantly
- Drags: hand release velocity to a spring
- Carousels: pull past the end → resistance, then spring back
```

We stored **8 of 11** key_points, with paraphrasing. Copy-pasteable snippets
(`interpolate-size: allow-keywords`, the exact shake keyframe, `transition: scale 150ms ease-out`)
came out summarised rather than verbatim. For a "paste this into your AI agent" caption,
that's the difference between useful and summary-shaped.

Other captions carrying 4+ ordered rules: `DgagLAatr7W` (4 rules → 6 key_points, fine),
`Dgayat5pgPa` (11 rules → 73% recalled).

### Fix (cheap, no extra Gemini tokens)
The caption **is already in the Gemini prompt** as `Context: … caption="…"`. So:

1. Add `caption_verbatim` to the JSON contract — copy the supplied caption exactly, no rewrite.
2. Add `caption_commands: string[]` — code/commands/CSS snippets found in the caption.
3. Store both in the markdown; render them on the site as a "From the caption" block.

Also worth knowing: **n8n can fetch the caption itself** with one plain HTTP node —
`GET https://r.jina.ai/https://www.instagram.com/reel/<code>/` returned in **0.19 s, 200, no key**.
That removes any dependency on the Apify payload carrying the caption field.

---

## 3. Repo data vs captions — clean ✅

After normalising both sides:

- Repos named in captions but missing from our data: **0**
- `Ddh2J6Zppgb` names react-bits / lenis / GSAP / vanta — **all 4 already captured** (they were
  missed only by my first sloppy regex, which is why this report uses normalised comparison).
- All 37 GitHub tool URLs are full `https://github.com/owner/repo` form; the other 18 tool URLs
  are product sites (`animos.app`, `boardui.com`, `bolidesol.com`…). **No bare handles remain**,
  so the display-fix from earlier is holding.

---

## 4. What this changes about the broken-link verdict

Earlier I verified 40 GitHub handles independently of the reels: **36 resolve, 4 broken**
(`tt-ali/archify`, `baidul/Unlimited-SVG`, `GoPlusSecurity/agentguard`, `open-mail/workspace`).

Checking the reels themselves confirms those are **not** misreads by us — the on-screen text and
the captions show the same strings. The two `l→1` cases are genuinely misdrawn on screen; the
other two point at repos that simply don't exist publicly. Nothing to re-extract; a link-health
check at extraction time is still the right guard.

---

## 5. Recommended next steps

| # | Action | Cost |
|---|---|---|
| 1 | Add `caption_verbatim` + `caption_commands` to the JSON contract | 0 extra tokens |
| 2 | Add a Jina HTTP node for the caption (removes Apify field dependency) | 1 HTTP call, 0.2 s |
| 3 | Push captions into the site as a "From the caption" section | UI only |
| 4 | GitHub HEAD validation on extracted handles (from previous report) | ~1 req/tool |

Nothing here touches n8n yet — items 1–2 are the workflow work you parked.
