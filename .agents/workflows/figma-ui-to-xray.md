---
description: End-to-end automated UI QA workflow from Figma design to Jira Xray Cloud per module (Auto-Batch UI Analysis → UI Test Cases → Jira Xray Sync)
---

# Workflow: Figma UI → UI Test Cases → Jira Xray

> **Rules**:
> - Read the target `SKILL.md` (and its required `references/` + `assets/`) in full before executing Step 2, Step 3, or Step 4.
> - Write finalized **100% English** outputs directly to `outputs/` and delete `/tmp/figma/<module>/` immediately after Step 2.
> - When multiple modules are requested, execute each module sequentially until all are completed.

## Step 1: Scope & Screen Grouping (Auto)
1. Read `docs/[Product]/[Module]/README.md` (and sub-module `README.md` if any) to resolve `SCR-xxx` codes and in-scope screens.
2. Run `node .agents/skills/requirement_analysis/scripts/fetch_figma.js "<FIGMA_URL>" --catalog --page="App"` (skip if catalog is already available in session).
3. Filter out non-app / out-of-scope frames (e.g., Design System, Email templates, Archive) and group state-variant frames (Default, Fillin, Error, Empty, Popup) under their parent Logical Screen (`SCR-xxx`).
4. For modules with >35 frames, split execution into logical sub-flows (15–35 frames/batch).

## Step 2: Batch UI Analysis (`outputs/requirement-analysis/[module]/ui-elements.md`)
1. **MUST read** `.agents/skills/requirement_analysis/SKILL.md`, `references/visual-analysis-guide.md`, and `assets/ui-elements-template.md`.
2. Run `node .agents/skills/requirement_analysis/scripts/fetch_figma.js "<FIGMA_URL>" <module> --ids=<id1,id2,...>` → extracts `ui-summary.md` + `screens/*.png` into `/tmp/figma/<module>/`.
3. Inspect `ui-summary.md` and every `screens/*.png` against `visual-analysis-guide.md` (Phase 1 classification, UI inventory, 6-state matrix across variant frames, Safe Area, Touch Target, Phase 5 A11y/Contrast & Layout).
4. Write (or append new screens to) `outputs/requirement-analysis/[module]/ui-elements.md` in **100% English** (preserving exact UI copy strings in quotes).
5. Delete `/tmp/figma/<module>/` immediately.

## Step 3: Batch UI Test Cases (`outputs/test-cases/[module]/ui/[YYYY-MM-DD]_[module].md`)
1. **MUST read** `.agents/skills/testcases_generator/SKILL.md`, `references/ui-element-patterns.md`, `references/quality-control-rules.md`, and `assets/testcase-template.md`.
2. Scan `outputs/test-cases/[module]/functional/` to match the Jira `Component` name and avoid duplicating functional navigation/validation scenarios.
3. For each Logical Screen (`1 Screen = 1 Unit`), generate:
   - `Technical Test Design Breakdown` (5 columns).
   - `Test Cases Table` (10 columns, Jira Xray standard, `Status: Approved`), starting each screen with an **Overall Layout & Responsive** test case followed by atomic visual/state/Safe Area/Touch Target/A11y cases.
4. Append the **UI Element Coverage & Traceability Matrix**, deduplicate, renumber `TC-UI-[MOD]-[NNN]`, and write directly to `outputs/test-cases/[module]/ui/[YYYY-MM-DD]_[module].md` in **100% English**.

## Step 4: Jira Xray Cloud Sync (Immediate Post-Approval)
1. **MUST read** `.agents/skills/xray_uploader/SKILL.md` in full (plus its `references/` and `assets/`).
2. After QA Lead approval of the generated UI test cases (or immediately in full auto-run mode when explicitly authorized), sync them directly to **Jira Xray Cloud** under the module's Xray UI folder and update `outputs/test-cases/xray-id-mapping.md` without duplicating existing Jira keys.
3. Return clickable links to `ui-elements.md`, `ui/[date]_[module].md`, and `xray-id-mapping.md` with screen/test/Xray sync counts, then ask whether to continue to the next module.
