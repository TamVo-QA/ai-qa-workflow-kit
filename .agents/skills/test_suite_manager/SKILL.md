---
name: test_suite_manager
description: Selects & builds Smoke/Regression suites across Functional, UI, E2E, and API layers, syncs Jira Xray Test Sets/Plans, and runs Newman with daily delta & GO/NO-GO release reports.
---

# Smoke & Regression Suite Manager & API Runner (Showcase Overview)

## 1. Role & Scope
Selects & builds Smoke/Regression suites across Functional, UI, E2E, and API layers, syncs Jira Xray Test Sets/Plans, and runs Newman with daily delta & GO/NO-GO release reports.

## 2. Inputs & Outputs
- **Inputs:** `outputs/test-cases/`, `dependency-matrix.md`, `*.postman_collection.json`, `outputs/test-data/`
- **Outputs:** Xray Test Sets/Plans, `outputs/test-reports/api-report-<mode>-<date>.md`

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
- `scripts/` — Integration scripts (run_api_suite.js, sync_xray_suite.js) kept private; available for live walkthrough during interviews.
