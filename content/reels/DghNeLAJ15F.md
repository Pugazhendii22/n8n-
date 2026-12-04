---
title: "Post-Quantum Cryptography Readiness Check Tool"
category: cybersecurity
date: 2026-12-04T22:13:06.580Z
author: "genieincodebottle"
source_url: "https://www.instagram.com/reel/DghNeLAJ15F/"
short_code: "DghNeLAJ15F"
duration: 77.20
language: "en"
confidence: 0.95
tags: [post-quantum, cryptography, pqc, cybersecurity, open-source, cli-tool]
summary: "This video introduces PQC Readiness Check, an open-source CLI tool that audits websites, codebases, and configs for legacy encryption mechanisms vulnerable to quantum computers. It provides detailed vulnerability reports and concrete step-by-step migration plans to post-quantum standards."
key_points:
  - "Identifies legacy RSA and Elliptic Curve Cryptography usage in your applications."
  - "Scans web hosts, TLS endpoints, source code, and cloud configs without modifying code."
  - "Generates detailed mitigation reports in HTML, Markdown, SARIF, and JSON formats."
  - "Helps prepare applications for upcoming NIST deprecation deadlines (2030-2035)."
tools:
  - { name: "pqc-readiness-check", type: "cli-tool", url: "https://github.com/genieincodebottle/pqc-readiness-check", why: "Open-source CLI tool to check codebases and TLS endpoints for quantum-vulnerable cryptography." }
repos:
  []
tip: "Install the tool globally using `npm install -g pqc-readiness-check` and audit your domain's TLS setup using `pqc-check hosts yourdomain.com`."
items_expected: null
items_found: 1
items_kind: "tools"
shown_commands:
  - "npm install -g pqc-readiness-check"
  - "pqc-check hosts example.com"
  - "pqc-check code ./src --html --sarif --cbom"
  - "mkdir pqc-demo"
  - "cd .\\pqc-demo\\"
  - "pqc-check hosts aimlcompanion.ai www.aimlcompanion.ai --html --out site"
---

This video introduces PQC Readiness Check, an open-source CLI tool that audits websites, codebases, and configs for legacy encryption mechanisms vulnerable to quantum computers. It provides detailed vulnerability reports and concrete step-by-step migration plans to post-quantum standards.

## Inventory (verbatim on-screen text)

- Post-Quantum Cryptography (PQC) Readiness Check
- npm install -g pqc-readiness-check
- pqc-check hosts example.com
- pqc-check code ./src --html --sarif --cbom
- aimlcompanion.ai
- mkdir pqc-demo
- cd .\pqc-demo\
- pqc-check hosts aimlcompanion.ai www.aimlcompanion.ai --html --out site
- https://github.com/genieincodebottle/pqc-readiness-check

## Shown commands / links

- `npm install -g pqc-readiness-check`
- `pqc-check hosts example.com`
- `pqc-check code ./src --html --sarif --cbom`
- `mkdir pqc-demo`
- `cd .\pqc-demo\`
- `pqc-check hosts aimlcompanion.ai www.aimlcompanion.ai --html --out site`

## Extracted tools

| Tool | Type | URL | Why it matters |
| --- | --- | --- | --- |
| pqc-readiness-check | cli-tool | <https://github.com/genieincodebottle/pqc-readiness-check> | Open-source CLI tool to check codebases and TLS endpoints for quantum-vulnerable cryptography. |
