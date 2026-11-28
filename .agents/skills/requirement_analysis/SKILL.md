---
name: requirement_analysis
description: Audits Functional specs, Figma visual screens, and API contracts to produce verified BDD User Stories, UI Element Inventories, API Analysis, and Q&A reports.
---

# Requirement Analysis (Functional, UI & API) (Showcase Overview)

## 1. Role & Scope
Audits Functional specs, Figma visual screens, and API contracts to produce verified BDD User Stories, UI Element Inventories, API Analysis, and Q&A reports.

## 2. Inputs & Outputs
- **Inputs:** `docs/[project]/[module]/`, Figma screen URLs
- **Outputs:** `outputs/requirement-analysis/[module]/` (`user-stories.md`, `ui-elements.md`, `api-analysis.md`)

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
- `scripts/` — Integration scripts (fetch_figma.js) kept private; available for live walkthrough during interviews.
