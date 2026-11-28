---
name: requirement_ingestion
description: Fetches raw specs from Google Docs/Slides and OpenAPI/Swagger, decomposes them into concise module docs (`docs/[project]/[module]/`), and auto-cleans temporary drafts.
---

# Requirement Ingestion & Module Dispatcher (Showcase Overview)

## 1. Role & Scope
Fetches raw specs from Google Docs/Slides and OpenAPI/Swagger, decomposes them into concise module docs (`docs/[project]/[module]/`), and auto-cleans temporary drafts.

## 2. Inputs & Outputs
- **Inputs:** Google Docs/Slides URL, OpenAPI/Swagger JSON, Postman/Newman exports
- **Outputs:** `docs/[project]/[module]/README.md`, `api-specs.md`

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
- `scripts/` — Integration scripts (fetch_gdoc.js, fetch_openapi.js) kept private; available for live walkthrough during interviews.
