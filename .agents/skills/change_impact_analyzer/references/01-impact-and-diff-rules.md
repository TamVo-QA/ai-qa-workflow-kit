# Change Impact Analysis & Diff-Sync Rules

> Project-agnostic rules for tracing change impact across coupled modules and applying safe, ID-preserving 3-tier updates.

---

## 1. Module Coupling & Impact Tracing
1. **Direct Impact**: Any module explicitly modified by the Change Request (business rule, UI screen, API contract, permission, or quota).
2. **Downstream Impact**: Read `docs/<project>/dependency-matrix.md` (if present). Every downstream module listed against a directly changed module MUST be evaluated against the shared coupling keys (e.g., `trip_id`, `is_pro`, `permission`, `status`).
   - If the change alters a shared key's **type, constraint, enum, quota, or RBAC rule** → mark the downstream module as **Impacted (Action Required)**.
   - If the change is **UI-only / copy-only** within a single screen and does not touch shared data or navigation → mark downstream modules as **Monitor Only (No Spec Change)**.
3. **Cross-Module E2E Impact**: Always scan `outputs/test-cases/e2e/` whenever a changed module participates in a Golden Path or Mutation/Resilience journey.

---

## 2. Change Risk Classification

| Risk Level | Criteria | Recommended Regression Scope |
|---|---|---|
| **Critical** | Auth/RBAC, Payment/Billing/Quota, destructive data mutation, or root entity schema change affecting ≥ 3 downstream modules. | Full Impact-Based Regression (`P1 + P2` on changed + `P1` on all downstream) + Full E2E + Full API Regression. |
| **High** | Core business logic change, API contract breaking change, or cross-module state transition affecting 1–2 downstream modules. | Impact-Based Regression (`P1 + P2` on changed + `P1` on downstream) + impacted E2E + API module/DDT run. |
| **Medium** | Single-module feature rule update, new validation boundary, or non-breaking API field addition. | Changed module `P1 + P2` + modified API endpoints/DDT. |
| **Low** | Copy/text tweak, minor styling/layout fix, or isolated non-critical UI adjustment. | Modified screen `P1` UI cases only. |

---

## 3. Strict Test Case Diff & ID Preservation Rules
When updating `outputs/test-cases/` during `cascade` mode, **NEVER** regenerate or renumber an existing file. Apply only atomic diff operations:

| Action Tag | Rule | ID Handling | Jira Xray Impact |
|---|---|---|---|
| **`[MODIFY]`** | Update only the changed Preconditions, Steps, Expected Result, or Priority in place. | **Keep exact `TC-ID`** (e.g., `TC-FUNC-PAY-012`). | Re-sync existing Jira key (`PV-xxx`) via `xray_uploader`. |
| **`[ADD]`** | Append new test cases at the end of the relevant section/table. | **Assign `max_existing_number + 1`** (never insert in the middle or shift later IDs). | Create new Jira Test issue & append to `xray-id-mapping.md`. |
| **`[DEPRECATE]`** | Keep the row/entry and mark `Status: Deprecated` + short note `[Deprecated YYYY-MM-DD: <reason>]`. | **Never delete or reuse the `TC-ID`**. | Archive/unlink in Jira Xray without breaking historical execution logs. |

---

## 4. 3-Tier Consistency Checklist (Before Completing Cascade)
1. **Tier 1 (`docs/`)**: Updated business rules or API contracts are concise, factual, and contain no `Next Plan` / unconfirmed assumptions.
2. **Tier 2 (`outputs/requirement-analysis/`)**: Affected User Stories / AC, UI Elements, or API Analysis match Tier 1 1:1.
3. **Tier 3 (`outputs/test-cases/`)**:
   - Every new/updated AC has a corresponding `[ADD]` or `[MODIFY]` test case.
   - Zero existing `TC-ID`s were renumbered or deleted.
   - Coverage/Traceability tables (if present in the file) are updated to reflect added/deprecated counts.
4. **API Alignment**: If an API endpoint's status code, schema, or validation rule changed, explicitly flag `postman_script_generator` (and DDT JSON datasets if `422` rules changed) in the handoff.
