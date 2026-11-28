---
name: e2e_testcases_generator
description: Turns cross-module specs and approved Functional baselines into non-redundant 2-Layer E2E suites (Layer 1: Golden Paths; Layer 2: Mutation & Resilience).
---

# 2-Layer Cross-Module E2E Test Designer (Showcase Overview)

## 1. Role & Scope
Turns cross-module specs and approved Functional baselines into non-redundant 2-Layer E2E suites (Layer 1: Golden Paths; Layer 2: Mutation & Resilience).

## 2. Inputs & Outputs
- **Inputs:** `docs/[project]/`, `outputs/requirement-analysis/`, `outputs/test-cases/*/functional/`
- **Outputs:** `outputs/test-cases/e2e/[date]_core.md`

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
