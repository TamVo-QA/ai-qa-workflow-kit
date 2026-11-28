# Change Impact Assessment Report

> **Project:** `<project>`  
> **Date:** `<YYYY-MM-DD>`  
> **Change Source:** `<Jira Ticket / Change Request / PR / Spec Diff>`  
> **Risk Level:** `<Low | Medium | High | Critical>`  
> **Execution Mode:** `<analyze | cascade>`

---

## 1. Change Summary
- **As-Is (Current Behavior):** `<Current business rule / UI / API behavior>`
- **To-Be (New Behavior):** `<Updated business rule / UI / API behavior>`
- **Out-of-Scope / Exclusions:** `<Explicit exclusions, if any>`

---

## 2. Impacted Modules Matrix (From `dependency-matrix.md`)

| Module | Impact Type | Coupled Keys / Assets | Spec / TC Update Needed? | Notes |
|---|---|---|---|---|
| `<Primary Module>` | `Direct` | `<Keys / Screens / Endpoints>` | `Yes` | `<Summary>` |
| `<Coupled Module>` | `Downstream` | `<Shared keys>` | `Yes / Monitor Only` | `<Summary>` |

---

## 3. 3-Tier Diff Update Plan

### Tier 1: Baseline Docs (`docs/<project>/`)
- `[MODIFY]` `<file path>` — `<Summary of spec update>`

### Tier 2: Requirement Analysis (`outputs/requirement-analysis/`)
- `[MODIFY]` `<file path>` — `<Affected User Story / AC / UI Element / API Analysis>`

### Tier 3: Test Cases Diff Table (`outputs/test-cases/`)

| Action | Layer | TC-ID | Jira Key | File | Planned Diff |
|---|---|---|---|---|---|
| `[MODIFY]` | `Functional / UI / API / E2E` | `<Existing TC-ID>` | `<KEY-xxx or N/A>` | `<file path>` | `<Updated steps / expected result>` |
| `[ADD]` | `Functional / UI / API / E2E` | `<Next TC-ID>` | `New` | `<file path>` | `<New scenario to append>` |
| `[DEPRECATE]` | `Functional / UI / API / E2E` | `<Existing TC-ID>` | `<KEY-xxx or N/A>` | `<file path>` | `<Deprecation reason>` |

---

## 4. Recommended Impact-Based Regression Scope (Handoff to `test_suite_manager`)
- **Functional:** `<Impacted modules & P1/P2 scope>`
- **UI:** `<Modified screens (P1)>`
- **E2E:** `<Impacted cross-module E2E journeys>`
- **API / Postman:** `<API modules / DDT datasets to update & run via Newman>`

---

## 5. QA Lead Sign-Off (`🛑 Review Gate`)
- [ ] Confirmed direct & downstream module impact scope.
- [ ] Approved `[ADD] / [MODIFY] / [DEPRECATE]` diff plan for 3-tier cascade sync.
