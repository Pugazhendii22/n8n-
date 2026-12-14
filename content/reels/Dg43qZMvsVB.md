---
title: "Google Open-Sources 6 Agent Design Skills"
category: agent-design
date: 2026-12-14T09:49:23.367Z
author: "okaashish"
source_url: "https://www.instagram.com/reel/Dg43qZMvsVB/"
short_code: "Dg43qZMvsVB"
duration: 36.07
language: "en"
confidence: 0.98
tags: [ai, gemini, aidesign, artificialintelligence, aitools, frontend]
summary: "Google has open-sourced six free skills designed to help AI coding agents build frontend designs like a professional Google team. These skills include tailored visual direction, persistent design tokens via DESIGN.md, design extraction, prompt enhancement, modern web guidance, and accessibility debugging."
key_points:
  - "Gemini Frontend Design teaches agents layouts, colors, and motion inspired by real design standards."
  - "DESIGN.md acts as a single file containing theme tokens and brand specifications for your agent."
  - "Extract DESIGN.md copies styles from any existing website."
  - "Enhance Prompt turns vague prompts into detailed Stitch prompts."
  - "Modern Web Guidance prevents agents from writing deprecated 2015 code."
  - "Accessibility Debugging ensures your website meets WCAG contrast and accessibility standards."
tools:
  - { name: "Gemini Frontend Design", type: "github-repo", url: "https://github.com/google-gemini/Gemini-Frontend-Design", why: "Builds and reproduces Gemini model frontend designs with proper layouts and themes." }
  - { name: "Extract DESIGN.md", type: "github-repo", url: "https://github.com/google-labs-code/Extract-DESIGN.md", why: "Extracts design style from any reference website into machine-readable design tokens." }
  - { name: "Accessibility Debugging", type: "github-repo", url: "https://github.com/ChromeDevTools/Accessibility-Debugging", why: "Chrome DevTools extension for coding agents to run audits and check WCAG contrast." }
repos:
  []
tip: "Install the Gemini frontend design skill using npx skills add or use DESIGN.md in your agent workflow to maintain strict brand consistency."
items_expected: 6
items_found: 3
items_kind: "skills"
shown_commands:
  - "npx skills add google-gemini/demolab --skill deep-research"
  - "npx skills add google-gemini/demolab --skill gemini-frontend-design"
  - "npx skills add google-gemini/demolab --skill nano-banana-parallax"
  - "npx skills --list"
  - "npx ctx7 skills install /google-gemini/demolab deep-research"
  - "npx ctx7 skills install /google-gemini/demolab gemini-frontend-design"
  - "/plugin install demolab@demolab"
---

Google has open-sourced six free skills designed to help AI coding agents build frontend designs like a professional Google team. These skills include tailored visual direction, persistent design tokens via DESIGN.md, design extraction, prompt enhancement, modern web guidance, and accessibility debugging.

## Inventory (verbatim on-screen text)

- gemini-frontend-design
- design.md
- extract-design-md
- enhance-prompt
- modern-web-guidance
- a11y-debugging
- github.com/google-gemini
- Gemini Frontend Design
- Apache-2.0
- 2.1k
- 6.7k stars
- 386 forks
- JavaScript
- github.com/google-labs-code
- Extract DESIGN.md
- 11k stars
- 744 forks
- 17.7k stars
- 1.8k forks
- TypeScript
- Modern Web Guidance
- goo.gle/modern-web-guidance
- github.com/ChromeDevTools
- Accessibility Debugging
- 39.7k stars
- 2.2k forks
- 62.9k stars
- 5.3k forks
- npx skills add google-gemini/demolab --skill deep-research
- npx skills add google-gemini/demolab --skill gemini-frontend-design
- npx skills add google-gemini/demolab --skill nano-banana-parallax
- npx skills --list
- npx ctx7 skills install /google-gemini/demolab deep-research
- npx ctx7 skills install /google-gemini/demolab gemini-frontend-design
- /plugin install demolab@demolab

## Shown commands / links

- `npx skills add google-gemini/demolab --skill deep-research`
- `npx skills add google-gemini/demolab --skill gemini-frontend-design`
- `npx skills add google-gemini/demolab --skill nano-banana-parallax`
- `npx skills --list`
- `npx ctx7 skills install /google-gemini/demolab deep-research`
- `npx ctx7 skills install /google-gemini/demolab gemini-frontend-design`
- `/plugin install demolab@demolab`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| Gemini Frontend Design | github-repo | <https://github.com/google-gemini/Gemini-Frontend-Design> | Builds and reproduces Gemini model frontend designs with proper layouts and themes. |
| Extract DESIGN.md | github-repo | <https://github.com/google-labs-code/Extract-DESIGN.md> | Extracts design style from any reference website into machine-readable design tokens. |
| Accessibility Debugging | github-repo | <https://github.com/ChromeDevTools/Accessibility-Debugging> | Chrome DevTools extension for coding agents to run audits and check WCAG contrast. |
