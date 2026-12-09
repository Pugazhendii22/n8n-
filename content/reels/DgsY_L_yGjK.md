---
title: "Avoid AI Detection in Claude Blog Posts"
category: ai-tools
date: 2026-12-09T20:09:16.371Z
author: "build_andlift"
source_url: "https://www.instagram.com/reel/DgsY_L_yGjK/"
short_code: "DgsY_L_yGjK"
duration: 54.10
language: "en"
confidence: 0.95
tags: [ai-tools, claude, prompt-engineering, github, writing, seo]
summary: "This guide outlines how to use two Claude Code agent skills to strip AI watermarks and humanize AI-generated text. By applying these open-source tools alongside insights from Google DeepMind's StoryScope research paper, you can remove structural AI tells from your content."
key_points:
  - "Use guillaumemeyer/watermarks-remover on GitHub to strip hidden AI watermarks from generated content."
  - "Install blader/humanizer to automatically detect and eliminate common AI phrases like 'Not X but Y' or 'Let that sink in'."
  - "Reference Google DeepMind's StoryScope research paper to identify deeper narrative patterns specific to LLMs."
  - "Run both agent skills on drafted blog posts to generate natural-sounding, humanized text."
tools:
  - { name: "guillaumemeyer/watermarks-remover", type: "github-repo", url: "https://github.com/guillaumemeyer/watermarks-remover", why: "A privacy-first app and agent skill that strips AI watermarks from AI-generated text." }
  - { name: "blader/humanizer", type: "github-repo", url: "https://github.com/blader/humanizer", why: "An agent skill that removes common telltale signs and phrasing of AI-generated writing from text." }
  - { name: "StoryScope (arXiv:2604.03136)", type: "article", url: "https://arxiv.org/abs/2604.03136", why: "Google DeepMind and UMD research paper investigating discourse-level idiosyncrasies in AI fiction." }
repos:
  []
tip: "Install the humanizer agent skill into Claude Code to automatically scan and rewrite cliché AI transitions like 'Here's the thing' or 'At its core' in your drafts."
items_expected: 2
items_found: 3
items_kind: "tools"
shown_commands:
  - "python3 install_skill.py --skill remove-ai-marks --target claude-code"
  - "https://github.com/guillaumemeyer/watermarks-remover"
  - "https://github.com/blader/humanizer"
  - "https://arxiv.org/abs/2604.03136"
---

This guide outlines how to use two Claude Code agent skills to strip AI watermarks and humanize AI-generated text. By applying these open-source tools alongside insights from Google DeepMind's StoryScope research paper, you can remove structural AI tells from your content.

## Inventory (verbatim on-screen text)

- guillaumemeyer/watermarks-remover
- python3 install_skill.py --skill remove-ai-marks --target claude-code
- blader/humanizer
- skills.sh/blader/humanizer
- arXiv:2604.03136 (StoryScope: Investigating idiosyncrasies in AI fiction)
- github.com/guillaumemeyer/watermarks-remover
- github.com/blader/humanizer
- arxiv.org/abs/2604.03136

## Shown commands / links

- `python3 install_skill.py --skill remove-ai-marks --target claude-code`
- `https://github.com/guillaumemeyer/watermarks-remover`
- `https://github.com/blader/humanizer`
- `https://arxiv.org/abs/2604.03136`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| guillaumemeyer/watermarks-remover | github-repo | <https://github.com/guillaumemeyer/watermarks-remover> | A privacy-first app and agent skill that strips AI watermarks from AI-generated text. |
| blader/humanizer | github-repo | <https://github.com/blader/humanizer> | An agent skill that removes common telltale signs and phrasing of AI-generated writing from text. |
| StoryScope (arXiv:2604.03136) | article | <https://arxiv.org/abs/2604.03136> | Google DeepMind and UMD research paper investigating discourse-level idiosyncrasies in AI fiction. |
