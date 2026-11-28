---
name: change_impact_analyzer
description: Trigger when user asks to "phân tích ảnh hưởng", "impact analysis", "đổi requirement", "change request", "cập nhật docs cascade", "tìm test case bị ảnh hưởng", or when a requirement/API/UI change must be traced across docs, requirement analysis, test cases, and regression scope.
---

# QA Change Impact Analyzer & 3-Tier Cascade Sync

## 1. Role & Scope
Act as a **QA Lead**. Trace requirement, UI, or API changes across a project's **Module Dependency Matrix**, baseline **Docs**, **Requirement Analysis**, and **Test Cases** (Functional, UI, API, E2E) — strictly **project-agnostic** (zero hardcoded project data).

## 2. Modes, Inputs & References
Load `references/01-impact-and-diff-rules.md` and `assets/impact-report-template.md` in full before executing.

| Mode | Trigger / Goal | Output |
|---|---|---|
| **`analyze`** | Read-only impact assessment for a Change Request, Jira ticket, PR diff, or updated spec. | Draft Impact Report in `draft/draft_impact_<topic>.md` (Vietnamese) — stops at Review Gate. |
| **`cascade`** | Full 3-tier diff-only sync (`docs/` → `outputs/requirement-analysis/` → `outputs/test-cases/`) after Review Gate approval. | Surgical English updates to official files + optional handoff to `xray_uploader`, `postman_script_generator`, and `test_suite_manager`. |

## 3. Workflow

### Step 1: Intake & Deterministic Scan
1. Identify `<project>` (folder under `docs/`), changed `<modules>`, and `<keywords>` from the user's change description (or Jira ticket / spec diff).
2. Run the deterministic scanner first (never guess affected files or IDs):
   ```bash
   node .agents/skills/change_impact_analyzer/scripts/scan_impact.js --project <project> --modules <m1,m2> --keywords <k1,k2>
   ```
3. Read only the relevant files reported by `scan_impact.js`:
   - `docs/<project>/dependency-matrix.md` (if present) for direct & downstream module coupling.
   - Impacted `docs/<project>/<module>/` (`README.md`, `api-specs.md`).
   - Impacted `outputs/requirement-analysis/<module>/` (`user-stories.md`, `ui-elements.md`, `api-analysis.md`).
   - Impacted `outputs/test-cases/<module>/` and `outputs/test-cases/e2e/` + `outputs/test-cases/xray-id-mapping.md`.

### Step 2: Impact Assessment Draft (`🛑 Review Gate`)
1. Draft the Impact Report in **Vietnamese** at `draft/draft_impact_<topic>.md` following `assets/impact-report-template.md` and `references/01-impact-and-diff-rules.md`:
   - Change summary & Risk level (`Low / Medium / High / Critical`).
   - Direct vs. Downstream impacted modules (citing `dependency-matrix.md`).
   - Planned 3-tier file diffs (`docs/`, `requirement-analysis/`, `test-cases/`).
   - **Test Case Diff Table** tagging every affected case as `[ADD]`, `[MODIFY]`, or `[DEPRECATE]` with exact existing `TC-ID` and Jira Xray key (if mapped).
   - Recommended **Impact-Based Regression Scope** (ready for `test_suite_manager`).
2. **STOP at Review Gate**: Return ONLY a clickable link to `draft/draft_impact_<topic>.md` in chat (no tables or summaries). Wait for explicit QA Lead approval before editing any official file.

### Step 3: 3-Tier Diff-Only Cascade Sync (`cascade` mode, after approval)
1. **Tier 1 (`docs/<project>/<module>/`)**: Apply minimal English edits to `README.md` and/or `api-specs.md`. Keep `README.md` concise per project conventions.
2. **Tier 2 (`outputs/requirement-analysis/<module>/`)**: Update only the affected User Stories / Acceptance Criteria, UI Elements, or API Analysis sections in English.
3. **Tier 3 (`outputs/test-cases/<module>/` & `e2e/`)**: Apply strictly **Diff-Based** English edits per `references/01-impact-and-diff-rules.md`:
   - `[MODIFY]`: Edit in place — preserve exact `TC-ID` and Jira Xray mapping.
   - `[ADD]`: Append using the next sequential ID (`max existing ID + 1`).
   - `[DEPRECATE]`: Mark `Status: Deprecated` with reason — **never** delete or reuse old IDs.
4. Delete `draft/draft_impact_<topic>.md` immediately after official promotion.

### Step 4: Handoff & Next Actions
Return clickable links to all updated files with a concise diff count (`[ADD] / [MODIFY] / [DEPRECATE]`), then ask whether to proceed with:
- `xray_uploader` (sync modified/added Functional/UI/E2E cases to Jira Xray),
- `postman_script_generator` (update API `pm.test` scripts & DDT datasets),
- `test_suite_manager` (`build-regression` / `run-module` for the impacted modules).

## 4. Strict Rules
- **Zero Fabrication**: Only cite modules, screens, endpoints, `TC-ID`s, and Jira keys verified via `scan_impact.js` and workspace files.
- **ID Preservation Above All**: Never regenerate an entire test case file or renumber existing `TC-ID`s — doing so breaks `xray-id-mapping.md` and Jira Xray links.
- **Language Boundary**: Drafts in `/draft` are **Vietnamese**; all official updates in `/docs` and `outputs/` are **100% English**.
