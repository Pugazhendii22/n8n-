---
title: "Use Advisor Strategy in Claude Code"
category: ai-tools
date: 2026-12-10T11:49:06.867Z
author: "youhadmeatllm"
source_url: "https://www.instagram.com/reel/Dgup22oAMnd/"
short_code: "Dgup22oAMnd"
duration: 42.87
language: "en"
confidence: 0.98
tags: [claudecode, claudeai, aitools, anthropic, developer-productivity]
summary: "Optimize Claude Code consumption by configuring Sonnet as your primary executor and Opus as a high-level advisor. This hybrid setup reserves heavy Opus calls strictly for planning, recurring error fixes, and code review, reducing overall usage by over 50%."
key_points:
  - "Enable advisor mode in Claude Code using `/advisor opus`."
  - "Sonnet serves as the primary coding engine for writing and running code."
  - "Opus intervenes only during complex planning, persistent bug fixes, and final reviews."
  - "Haiku can handle sub-agent jobs like file searches and reading web pages."
  - "Reduces rate-limit exhaustion and cuts token usage by 50% or more."
tools:
  - { name: "Claude Code", type: "cli-tool", url: "https://code.claude.com/docs", why: "Command-line AI coding agent from Anthropic supporting multi-model advisor configurations." }
repos:
  []
tip: "Run `/advisor opus` inside Claude Code to offload routine implementation tasks to Sonnet while preserving Opus for complex planning and bug resolution."
items_expected: null
items_found: 1
items_kind: "tips"
shown_commands:
  - "/advisor opus"
  - "/advisor"
  - "code.claude.com/docs"
---

Optimize Claude Code consumption by configuring Sonnet as your primary executor and Opus as a high-level advisor. This hybrid setup reserves heavy Opus calls strictly for planning, recurring error fixes, and code review, reducing overall usage by over 50%.

## Inventory (verbatim on-screen text)

- USAGE 71%
- Everyone's 6h 44m Running
- Mine 9m 13s Running
- Search("TODO")
- Read(cart.ts)
- Write(checkout.tsx)
- Bash(npm test)
- How is everyone's
- Claude Code running
- all day while mine
- taps out in ten
- minutes?
- LIMIT HIT
- 10m 00s Stopped
- Limit reached
- NEW FROM ANTHROPIC
- Anthropic claude.com/blog
- The advisor strategy: Give agents an intelligence boost
- Pair Opus as an advisor with Sonnet or Haiku as an executor, and get near Opus-level intelligence in your agents at a fraction of the cost.
- Anthropic just released
- a solution that'll
- cut your usage by
- 50% or more.
- ADVISOR OFF
- Advisor off
- Advisor on
- 100% of your usage
- 50% or more
- All you have to
- do is run this
- command,
- Claude Code v2.1
- Sonnet 5.5 . Claude Max
- > /advisor
- /advisor Set the advisor model
- > /advisor opus
- Advisor set to Opus 5.5
- Advisor: Opus 5.5
- ADVISOR ON
- and Claude will start
- using all of its
- three models at once,
- Opus
- Sonnet
- Haiku
- 3 MODELS
- 3 AT ONCE
- Plan
- Code
- Search
- depending on the task,
- where the expensive
- model does the thinking
- Expensive Opus $$$ Thinks
- Cheaper Sonnet $$ Haiku $
- and the cheaper models
- do the actual work.
- Do the work
- So Sonnet will become
- your main coder,
- MAIN CODER
- > add a checkout page
- I'll build the checkout page.
- both writing and running
- the code,
- Write(checkout.tsx)
- Bash(npm test)
- 6 tests passed
- and Opus will act
- as its advisor,
- Opus alone does it all Plan Opus Code Opus Tests Opus
- Opus + Sonnet Opus Advisor Plan Opus Sonnet Main coder Code Sonnet Tests Sonnet
- only jumping in on
- the hard parts,
- like writing the plan,
- Advising . Opus 5.5
- Plan: total, page, tests
- or fixing an error
- TypeError: cart is undefined
- Fix: default cart to []
- Reviewed
- that keeps coming
- back,
- or checking the work
- once it's done.
- Plus,
- it runs your sub-agents
- SUB-AGENTS
- ON HAIKU
- on Haiku to handle
- the small tasks,
- Search Haiku
- Read files Haiku
- Web pages Haiku
- like searching files
- and web pages.
- That way,
- Opus only ever has
- to run on the
- parts that matter,
- and your limits will
- last way longer.
- SETUP GUIDE
- Claude Code Docs code.claude.com/docs
- Escalate hard decisions with the advisor tool
- So if you want
- the full setup guide,
- comment advisor.
- GUIDE VIA DM
- Comment ADVISOR

## Shown commands / links

- `/advisor opus`
- `/advisor`
- `code.claude.com/docs`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| Claude Code | cli-tool | <https://code.claude.com/docs> | Command-line AI coding agent from Anthropic supporting multi-model advisor configurations. |
