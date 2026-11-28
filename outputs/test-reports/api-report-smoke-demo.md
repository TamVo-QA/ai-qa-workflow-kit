# API Test Execution Report — SMOKE (Demo Shop App)

> **Date:** 2026-11-27 09:45 UTC  
> **Collection:** `demo-shop-api.postman_collection.json`  
> **Environment:** `demo-staging.postman_environment.json`  
> **Request Delay:** `1000ms`  
> **Verdict:** **GO** — All 75 assertions passed cleanly.

---

## 1. KPI Summary & Delta vs Previous Run

| Metric | Current Run | Delta vs Previous (`2026-11-26`) |
|---|---:|---|
| **Total Suites Executed** | 1 | — |
| **Total Requests** | 15 | — |
| **Assertions Passed / Total** | 75 / 75 | — |
| **Assertions Failed** | 0 | -2 |
| **Pass Rate** | 100.0% | +2.7% |
| **Avg / Max Response Time** | 142ms / 620ms | -18ms (avg) |
| **Total Duration** | 34.8s | — |

---

## 2. Failure Classification & Daily Diff

### 2.1 New Failures (0)
None.

### 2.2 Persistent Failures (0)
None.

### 2.3 Fixed Since Last Run & SLA Warnings
- **Fixed Since Last Run (2):**
  - `Smoke & E2E Workflows / 06. M02 - Get Order Detail :: Status code is 200`
  - `Smoke & E2E Workflows / 06. M02 - Get Order Detail :: Response has required schema fields`
- **SLA Warnings (> 1500ms):** None

---

## 3. Suite / Folder Breakdown

| # | Suite / Folder | Type | Requests | Assertions | Failed | Avg / Max ms | Duration | Status |
|---:|---|---|---:|---:|---:|---|---|---|
| 1 | `Smoke & E2E Workflows` | `Smoke` | 15 | 75 | 0 | 142ms / 620ms | 34.8s | **PASS** |

---

## 4. Action Items
- [ ] Verify **2 resolved item(s)** and close corresponding Jira tickets.
- [x] Suite is 100% green — ready for staging promotion / release sign-off.
