---
title: "31 Fixes to Speed Up Your App"
category: programming
date: 2026-12-04T22:33:03.676Z
author: "samigpt.ai"
source_url: "https://www.instagram.com/reel/Dgh8EpMzzrx/"
short_code: "Dgh8EpMzzrx"
duration: 72.41
language: "en"
confidence: 1
tags: [webdev, appdevelopment, performance, coding, redis, opentelemetry, optimization]
summary: "This video outlines 31 essential performance optimization tips for web and mobile applications. It covers front-end improvements, database optimizations, caching strategies, and infrastructure adjustments to reduce latency and retain users."
key_points:
  - "Implement skeleton screens, lazy-loading, and optimistic UI updates for better UX."
  - "Optimize assets with modern formats like WebP/AVIF and enable Brotli or Gzip compression."
  - "Eliminate duplicate API requests, debounce search inputs, and stream AI token responses."
  - "Refactor database interactions by indexing key columns, pooling connections, and fixing N+1 queries."
  - "Cache high-frequency read data in Redis and co-locate servers with database infrastructure."
  - "Trace performance bottlenecks using OpenTelemetry and test under simulated low-end hardware and 3G network conditions."
tools:
  - { name: "Redis", type: "other", url: "", why: "Used for caching frequently read application data to minimize database queries." }
  - { name: "OpenTelemetry", type: "other", url: "", why: "Used for tracing backend request latency and detecting slow server operations." }
  - { name: "WebP", type: "other", url: "", why: "Next-gen image format for lightweight visual assets." }
  - { name: "AVIF", type: "other", url: "", why: "High-compression image format for reduced bandwidth usage." }
  - { name: "Brotli", type: "other", url: "", why: "Compression algorithm for reducing text asset bundle sizes." }
repos:
  []
tip: "Audit your application's network requests in developer tools: debounce all search/autocomplete inputs and convert heavy PNG/JPEG images to WebP or AVIF."
items_expected: 31
items_found: 5
items_kind: "techniques"
shown_commands:
  - "moment"
  - "lodash"
  - "left-pad"
  - "jquery"
---

This video outlines 31 essential performance optimization tips for web and mobile applications. It covers front-end improvements, database optimizations, caching strategies, and infrastructure adjustments to reduce latency and retain users.

## Inventory (verbatim on-screen text)

- Fix 01/31: Show skeleton screens while things load
- Fix 02/31: Convert images to WebP or AVIF
- Fix 03/31: Stop the same API call from firing twice
- Fix 04/31: Debounce search and autocomplete
- Fix 05/31: Split big API results into pages
- Fix 06/31: Put your static files on a CDN
- Fix 07/31: Push slow work into a background queue
- Fix 08/31: Fix N plus one queries
- Fix 09/31: Turn on Brotli or Gzip compression
- Fix 10/31: Cache the data you read most in Redis
- Fix 11/31: Delete dependencies you don't use
- Fix 12/31: Give every outside API call a timeout
- Fix 13/31: Stream AI answers token by token
- Fix 14/31: Update the screen before the server answers
- Fix 15/31: Lazy-load images further down the page
- Fix 16/31: Fire independent requests at the same time
- Fix 17/31: Index the columns your queries hit most
- Fix 18/31: Trace slow backend requests with OpenTelemetry
- Fix 19/31: Keep your servers close to your database
- Fix 20/31: Render pages on the server or at build time
- Fix 21/31: Load third-party scripts after the page
- Fix 22/31: Split your JavaScript per page
- Fix 23/31: Virtualize long lists
- Fix 24/31: Only select the columns you need
- Fix 25/31: Pool your database connections
- Fix 26/31: Cut unnecessary re-renders
- Fix 27/31: Let the browser cache static files
- Fix 28/31: Load-balance traffic across several app instances
- Fix 29/31: Self-host your fonts and use fewer weights
- Fix 30/31: Measure real users speed with a monitoring tool
- Fix 31/31: And test on slow phones and slow networks

## Shown commands / links

- `moment`
- `lodash`
- `left-pad`
- `jquery`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| Redis | other |  | Used for caching frequently read application data to minimize database queries. |
| OpenTelemetry | other |  | Used for tracing backend request latency and detecting slow server operations. |
| WebP | other |  | Next-gen image format for lightweight visual assets. |
| AVIF | other |  | High-compression image format for reduced bandwidth usage. |
| Brotli | other |  | Compression algorithm for reducing text asset bundle sizes. |
