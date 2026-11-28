---
description: End-to-end API QA workflow from API requirement analysis to Postman Cloud upload (API Analysis → API Test Cases → Postman Cloud → Handoff)
---

# Workflow: API Analysis → API Test Cases → Postman Cloud

> **Rule**: High-level orchestration only. Before running each step, you **MUST** read the target `SKILL.md` (and its `references/` + `assets/`) in full for detailed rules and templates.

## Step 1: API Requirement Analysis (`🛑 Gate 1` & `🛑 Gate 2`)
1. **Prerequisite**: Verify `docs/[Product]/[module]/api-specs.md` and `README.md` exist. If `api-specs.md` is missing, STOP and prompt `requirement_ingestion` first.
2. **MUST read** `.agents/skills/requirement_analysis/SKILL.md` in full (plus its `references/` and `assets/`).
3. Execute API audit against `README.md` and stop at 🛑 **Gate 1** (QnA) and 🛑 **Gate 2** (Analysis draft) → promote to `outputs/requirement-analysis/[module]/api-analysis.md`.

## Step 2: API Test Case Generation (`🛑 Gate 3.x` & `🛑 Final Gate`)
1. **MUST read** `.agents/skills/testcases_generator/SKILL.md` in full (plus its `references/` and `assets/`).
2. Execute one Endpoint Unit at a time (🛑 **Gate 3.x** per unit) → run Final Audit (Coverage Matrix + deduplication) → 🛑 **Final Gate** → promote to `outputs/test-cases/[module]/api/[YYYY-MM-DD]_[module].md`.
3. **Backtracking**: If any review alters an API contract or rule, sync back to `docs/` and `outputs/requirement-analysis/`.

## Step 3: Postman Script Injection & Cloud Sync (`🛑 Gate 4`)
1. **MUST read** `.agents/skills/postman_script_generator/SKILL.md` in full (plus its `references/` and `assets/`).
2. Generate mapping draft → stop at 🛑 **Gate 4** (Mapping confirmation) → inject into `<project>-api.postman_collection.json`, update `<project>-staging.postman_environment.json`, and push to Postman Cloud.

## Step 4: Optional Handoff
Return clickable links + Newman run command, then ask whether to proceed with `xray_uploader` or continue to the next module (`Master Data` → `Trips` → `Tripmates` → `Itinerary` → Trip Sub-modules → Extensions).
