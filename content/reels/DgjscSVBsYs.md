---
title: "CSS Spacing System with 8px Base Unit"
category: ui-ux
date: 2026-12-05T09:14:26.177Z
author: "uselookjar"
source_url: "https://www.instagram.com/reel/DgjscSVBsYs/"
short_code: "DgjscSVBsYs"
duration: 34.07
language: "en"
confidence: 1
tags: [ui-ux, css, design-system, web-design, frontend]
summary: "Arbitrary spacing values make user interfaces feel visually uncoordinated and random. By establishing an 8px base unit and maintaining a strict scale in CSS variables, design layouts gain structure and consistency. Keeping small gaps inside content groups and larger gaps between groups helps users read layout structure intuitively."
key_points:
  - "Avoid arbitrary pixel gaps like 13px, 17px, or 22px in layout design."
  - "Adopt an 8px base unit scale (8px, 16px, 24px, 32px) across your design system."
  - "Define spacing scale values as CSS variables in `:root` to prevent random inline numbers."
  - "Use smaller spacing inside component groups and larger spacing between different groups for visual clarity."
tools:
  - { name: "lookjar", type: "saas", url: "https://lookjar.com", why: "Design system and UI code resource featured in the video." }
repos:
  []
tip: "Define custom CSS spacing variables in `:root` based on 8px increments (`--space-1: 8px;`, `--space-2: 16px;`, `--space-3: 24px;`, `--space-4: 32px;`) and enforce their usage across all components."
items_expected: null
items_found: 1
items_kind: "techniques"
shown_commands:
  - "lookjar.com"
---

Arbitrary spacing values make user interfaces feel visually uncoordinated and random. By establishing an 8px base unit and maintaining a strict scale in CSS variables, design layouts gain structure and consistency. Keeping small gaps inside content groups and larger gaps between groups helps users read layout structure intuitively.

## Inventory (verbatim on-screen text)

- lōōkjar
- Every gap, a different number.
- Maya Alvarez
- Product designer, Lisbon
- Leads the design system and the new onboarding flow. Ships small, ships often.
- Message
- Follow
- Your spacing feels random because every gap is a different number.
- :root { }
- x Random gaps
- 13
- 17
- 22
- Thirteen here, seventeen there, twenty-two below.
- Pick one base unit,
- One unit. Multiples of 8.
- ✓ Base unit: 8px
- eight pixels, and only use its multiples:
- --space-1: 8px; --space-2: 16px;
- --space-3: 24px; --space-4: 32px;
- eight, sixteen, twenty-four, thirty-two.
- Small inside. Bigger between.
- ✓ Groups read first
- Small gaps inside a group, bigger gaps between groups.
- The eye reads the structure before the words.
- The scale lives in variables.
- ✓ One scale, in variables
- .card { padding: var(--space-4); }
- .bio { margin-top: var(--space-3); }
- Put the scale in variables, so nobody types a random number again.
- Same content. Now it looks designed.
- ✓ Same content
- Before
- After
- Same layout, same content. It just looks designed now.
- Copy the code on lookjar.com
- The code is on lookjar.com.

## Shown commands / links

- `lookjar.com`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| lookjar | saas | <https://lookjar.com> | Design system and UI code resource featured in the video. |
