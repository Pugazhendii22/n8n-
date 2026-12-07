---
title: "Creating Smooth Outward Curved Tabs in CSS"
category: programming
date: 2026-12-07T05:15:19.480Z
author: "ariakitjs"
source_url: "https://www.instagram.com/reel/Dgncu2YCZOm/"
short_code: "Dgncu2YCZOm"
duration: 70.07
language: "en"
confidence: 0.98
tags: [css, web-development, ui-design, frontend, claude-ai]
summary: "This video walks through four CSS techniques to render rounded folder tabs with outward-curving corners and continuous borders. It covers pseudo-elements, radial gradients, sub-pixel softening for anti-aliasing, and handling edge cases with the :has() selector."
key_points:
  - "CSS cannot natively apply border-radius outward, requiring radial gradients on pseudo-elements."
  - "Use a radial gradient with transparent centers and surface-colored outer bounds to simulate inverse curves."
  - "Add a 1-pixel ring color stop to maintain a continuous outer border line around the tab curves."
  - "Soften color stops by 0.2px (a fifth of a pixel) to prevent jagged anti-aliasing artifacts."
  - "Use the CSS :has() selector to square off the panel corner when the first tab is selected."
tools:
  - { name: "Claude", type: "saas", url: "https://claude.ai", why: "Mentioned as an AI tool that needs explicit instruction to write complex CSS outward-curved tab styling." }
  - { name: "CodePen", type: "saas", url: "https://codepen.io", why: "Platform hosting the completed CSS demo code." }
repos:
  []
tip: "Soft-transition radial gradient color stops by 0.2px to eliminate pixelated edges on curved CSS backgrounds."
items_expected: 4
items_found: 2
items_kind: "steps"
shown_commands:
  - "codepen.io/pen/..."
---

This video walks through four CSS techniques to render rounded folder tabs with outward-curving corners and continuous borders. It covers pseudo-elements, radial gradients, sub-pixel softening for anti-aliasing, and handling edge cases with the :has() selector.

## Inventory (verbatim on-screen text)

- Save this before your next AI prompt
- Claude
- Claude won't get these corners right unless you teach it
- CSS can't curve a corner outward
- One minute, four steps:
- radial-gradient(...)
- var(--edge) 0 var(--r)
- calc(var(--r) + 0.2px)
- :has(:first-child[aria-selected="true"])
- Curve
- Border
- Pixels
- First tab
- Comment code
- codepen.io/pen/...
- ariakitjs

## Shown commands / links

- `codepen.io/pen/...`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| Claude | saas | <https://claude.ai> | Mentioned as an AI tool that needs explicit instruction to write complex CSS outward-curved tab styling. |
| CodePen | saas | <https://codepen.io> | Platform hosting the completed CSS demo code. |
