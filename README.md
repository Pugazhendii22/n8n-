# 🎬 Reel Library

Personal knowledge base built from Instagram reels. Each reel the Telegram bot processes
becomes **one markdown file** in `content/reels/`, committed automatically — and this site
renders them.

## How it works

```
iPhone → Telegram bot (@n8n_arena_bot) → n8n on Render → Apify scrape → Gemini 3.6 video analysis
        → GitHub commit (content/reels/<shortcode>.md) → Vercel rebuild → this site
```

- One reel = one file = one commit, so parallel reels never conflict.
- No index file is stored: `scripts/build.mjs` globs `content/reels/*.md` at build time and
  emits `public/data.json` for the client.
- No database. Search is client-side (instant for thousands of reels).

## Local development

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # → dist/ (+ public/data.json)
npm run preview:file   # → preview.html, a single offline file
```

## Deploy on Vercel

1. Push this repo to GitHub (public is fine — reel data is public content).
2. Vercel → **Add New → Project → Import** this repo.
3. Framework preset: **Vite** · Build command `npm run build` · Output `dist`
   (already in `vercel.json`, so defaults work).
4. Deploy. Every commit the bot makes triggers a rebuild automatically.

Optional: add a Vercel **Deploy Hook** and call it from n8n instead of waiting for the Git integration.

## Reel file format

```markdown
---
title: "Kill AI Tells, Rebuild Premium Web Design"
category: ui-ux
date: 2026-12-01T17:12:00Z
author: bolidesol
source_url: https://www.instagram.com/reel/DgZgELsiI9g/
short_code: DgZgELsiI9g
duration: 80.36
language: en
tags: [webdesign, uidesign]
tools:
  - { name: "premium-hero.css", type: "other", url: "", why: "CSS demo" }
repos: []
tip: "Review your site for the 20 AI tells…"
confidence: 0.92
summary: "…"
key_points: ["…", "…"]
---

## Transcript / notes
Anything below the front matter is rendered on the detail page (`/reel.html?s=<short_code>`).
```

Missing fields are tolerated — the site degrades gracefully.

## Categories

`agent-design` · `ai-tools` · `llm-prompting` · `ui-ux` · `cybersecurity` · `dev-tools` ·
`programming` · `productivity` · `marketing-business` · `other`
