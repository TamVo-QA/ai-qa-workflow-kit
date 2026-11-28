---
name: postman_script_generator
description: Converts API test cases into 3-case `pm.test` scripts (Status, Full Schema, Business Data), auto-groups >=4 `422` cases into JSON DDT datasets, lints scripts, and syncs to Postman Cloud.
---

# Postman Script Generator & Quality Linter (Showcase Overview)

## 1. Role & Scope
Converts API test cases into 3-case `pm.test` scripts (Status, Full Schema, Business Data), auto-groups >=4 `422` cases into JSON DDT datasets, lints scripts, and syncs to Postman Cloud.

## 2. Inputs & Outputs
- **Inputs:** `outputs/test-cases/[module]/api/`, `*.postman_collection.json`
- **Outputs:** Injected `pm.test` scripts, `outputs/test-data/*.json` DDT datasets, Postman Cloud sync

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
- `scripts/` — Runnable showcase script (`validate_postman_scripts.js`) included; additional integration scripts (inject_postman_tests.js) kept private.
