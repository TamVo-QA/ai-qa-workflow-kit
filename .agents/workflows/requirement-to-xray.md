---
description: End-to-end QA workflow from module docs to Jira Xray Cloud (Scope Gate → Requirement Analysis → Test Case Generation → Jira Xray Sync)
---

# Workflow: Requirement Analysis → Test Cases → Jira Xray

> **Rule**: High-level orchestration only. Before running Step 2, Step 3, or Step 4, you **MUST** read the target `SKILL.md` (and its `references/` + `assets/`) in full for detailed rules and templates.

## Step 1: Scope Check (`🛑 Gate 0`)
1. Read `docs/[Product]/[Module]/` + check related modules in `outputs/` for consistency. No README = STOP, suggest `requirement_ingestion`.
2. Summarize the spec in Vietnamese (`In-scope`, `Out-of-scope`, `Personas/RBAC`, `Variants`, `Cross-screen state`).
3. 🛑 **Gate 0**: Wait for user confirmation. If `docs/` differs from reality → get confirmation → update `docs/` & sync `AGENTS.md`.

## Step 2: Requirement Analysis (`🛑 Gate 1` & `🛑 Gate 2`)
1. **MUST read** `.agents/skills/requirement_analysis/SKILL.md` in full (plus its `references/` and `assets/`).
2. Execute all stages and stop at 🛑 **Gate 1** (QnA) and 🛑 **Gate 2** (Spec drafts) → promote to `outputs/requirement-analysis/[module]/`.

## Step 3: Test Case Generation (`🛑 Gate 3.x` & `🛑 Final Gate`)
1. **MUST read** `.agents/skills/testcases_generator/SKILL.md` in full (plus its `references/` and `assets/`).
2. Execute one Unit at a time (🛑 **Gate 3.x** per unit) → run Final Audit (100% AC/BR coverage + deduplication) → 🛑 **Final Gate** → promote to `outputs/test-cases/[module]/[type]/`.
3. **Backtracking**: If any review alters a requirement or UI label, sync back to `docs/` and `outputs/requirement-analysis/`.

## Step 4: Jira Xray Cloud Sync (Immediate Post-Approval)
1. **MUST read** `.agents/skills/xray_uploader/SKILL.md` in full (plus its `references/` and `assets/`).
2. Immediately after `Final Gate` approval, sync the finalized Functional/UI test cases to **Jira Xray Cloud** (preserving existing Jira keys in `outputs/test-cases/xray-id-mapping.md`, creating new issues only for unmapped `TC-ID`s, and placing them into the target Xray folder).
3. Return clickable links to the official test case file, updated `xray-id-mapping.md`, and Xray sync summary. *(For API test cases, use `api-to-postman-cloud.md` instead.)*
