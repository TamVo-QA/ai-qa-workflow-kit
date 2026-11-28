---
name: change_impact_analyzer
description: Trigger when user asks to "phân tích ảnh hưởng", "impact analysis", "đổi requirement", "change request", "cập nhật docs cascade", "tìm test case bị ảnh hưởng", or when a requirement/API/UI change must be traced across docs, requirement analysis, test cases, and regression scope.
---

# QA Change Impact Analyzer & 3-Tier Cascade Sync

## 1. Role & Scope
Act as a **QA Lead**. Trace requirement, UI, or API changes across `dependency-matrix.md`, baseline `docs/`, `outputs/requirement-analysis/`, and `outputs/test-cases/` — strictly **project-agnostic** (zero hardcoded project data).

## 2. Modes & References
Load `references/01-impact-and-diff-rules.md` and `assets/impact-report-template.md` in full before executing.

| Mode | Goal | Output |
|---|---|---|
| **`analyze`** | Read-only impact assessment for a CR, Jira ticket, or spec diff. | Vietnamese draft `draft/draft_impact_<topic>.md` (stops at Review Gate). |
| **`cascade`** | Approved 3-tier diff-only sync (`docs/` → `requirement-analysis/` → `test-cases/`). | English official diffs + handoff to `xray_uploader`, `postman_script_generator`, `test_suite_manager`. |

## 3. Workflow
1. **Scan**: Identify `<project>`, `<modules>`, `<keywords>` and run `node .agents/skills/change_impact_analyzer/scripts/scan_impact.js --project <project> --modules <m1,m2> --keywords <k1,k2>`. Read only flagged files.
2. **Draft (`🛑 Review Gate`)**: Write Vietnamese Impact Report to `draft/draft_impact_<topic>.md` per `01-impact-and-diff-rules.md` & `impact-report-template.md` (Direct/Downstream modules, Risk, `[ADD]`/`[MODIFY]`/`[DEPRECATE]` TC diff table with exact `TC-ID`/Jira keys, Regression scope). Return ONLY the clickable link and wait for QA Lead approval.
3. **Cascade Sync (`cascade` mode)**: After approval, apply minimal **100% English** diff-only updates to Tier 1 (`docs/`), Tier 2 (`outputs/requirement-analysis/`), and Tier 3 (`outputs/test-cases/` & `e2e/`). **Strictly preserve all existing `TC-ID`s & Jira keys** (never renumber or overwrite whole files). Delete draft immediately after verification.
4. **Handoff**: Return clickable links + diff counts (`[ADD]/[MODIFY]/[DEPRECATE]`), then ask whether to run `xray_uploader`, `postman_script_generator`, or `test_suite_manager` (Impact-Based Regression).
