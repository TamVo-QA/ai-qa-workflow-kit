---
description: End-to-end Change Impact Analysis & 3-Tier Diff Cascade workflow (Scan Impact → Review Gate → 3-Tier Diff Sync → Handoff)
---

# Workflow: Change Impact Analysis → 3-Tier Cascade Sync

> **Rule**: High-level orchestration only. Before running Step 1 or Step 3, you **MUST** read `.agents/skills/change_impact_analyzer/SKILL.md` (and its `references/` + `assets/`) in full.

## Step 1: Deterministic Impact Scan
1. Confirm `<project>`, changed `<modules>`, and relevant `<keywords>` from the user's Change Request / Jira ticket / spec diff.
2. Run:
   ```bash
   node .agents/skills/change_impact_analyzer/scripts/scan_impact.js --project <project> --modules <m1,m2> --keywords <k1,k2>
   ```
3. Inspect `docs/<project>/dependency-matrix.md` and the flagged `docs/`, `outputs/requirement-analysis/`, and `outputs/test-cases/` files.

## Step 2: Impact Assessment Draft (`🛑 Review Gate`)
1. Write the Vietnamese Impact Report to `draft/draft_impact_<topic>.md` using `assets/impact-report-template.md`, detailing:
   - Direct vs. Downstream impacted modules & Risk level.
   - 3-tier diff plan (`docs/`, `outputs/requirement-analysis/`, `outputs/test-cases/`).
   - Exact `[ADD]` / `[MODIFY]` / `[DEPRECATE]` test case diff table (preserving existing `TC-ID` and Jira Xray keys).
   - Recommended Impact-Based Regression scope.
2. 🛑 **Review Gate**: Return ONLY a clickable link to `draft/draft_impact_<topic>.md` in chat. Wait for explicit QA Lead approval.

## Step 3: 3-Tier Diff-Only Sync (After Approval)
1. Update **Tier 1** (`docs/<project>/<module>/`) in English.
2. Update **Tier 2** (`outputs/requirement-analysis/<module>/`) in English.
3. Apply **diff-only** updates to **Tier 3** (`outputs/test-cases/<module>/` & `e2e/`) in English — **strictly preserving all existing `TC-ID`s and Jira Xray mappings** (never renumber or overwrite whole files).
4. Delete `draft/draft_impact_<topic>.md` immediately after official updates are verified.

## Step 4: Optional Handoff
Return clickable links to all modified files + diff counts (`[ADD] / [MODIFY] / [DEPRECATE]`), then ask whether to proceed with:
- `xray_uploader` (sync updated/new Functional, UI, E2E cases to Jira Xray),
- `postman_script_generator` (update API `pm.test` scripts & DDT datasets),
- `test_suite_manager` (build/run Impact-Based Regression for the impacted modules).
