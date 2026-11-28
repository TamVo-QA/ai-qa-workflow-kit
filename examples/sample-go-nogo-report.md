# API Test Execution Report — REGRESSION (Sanitized Sample)

> **Date:** 2026-11-27 10:00 UTC  
> **Collection:** `demo-shop-api.postman_collection.json`  
> **Environment:** `staging.postman_environment.json`  
> **Verdict:** **NO-GO** — 3 new failure(s), 0 persistent failure(s), 1 fixed since last run.

---

## 1. KPI Summary & Delta vs Previous Run

| Metric | Current Run | Delta vs Previous |
|---|---:|---|
| **Total Suites Executed** | 6 | — |
| **Total Requests** | 84 | — |
| **Assertions Passed / Total** | 417 / 420 | — |
| **Assertions Failed** | 3 | +2 |
| **Pass Rate** | 99.3% | -0.5% |
| **Avg / Max Response Time** | 162ms / 890ms | -14ms (avg) |

---

## 2. Failure Classification & Daily Diff

### 2.1 New Failures (3)

| # | Tag | Suite / Request | Assertion | Detail |
|---:|---|---|---|---|
| 1 | `[Real BE Bug - 500]` | `M03 - Billing / 02. Check Quota - 422 Invalid Plan` | Status code is 422 | expected 422 but got 500 |
| 2 | `[Real BE Bug - Error Envelope]` | `M02 - Orders / 05. Get Order - 404 Ghost ID` | Response has required schema fields | missing own property `error` |
| 3 | `[Needs Triage]` | `M03 - DDT - Billing / 01. Upgrade Plan - 422 Validation (DDT)` | Reject negative quantity | expected 422 but got 200 |

### 2.2 Fixed Since Last Run (1)
- `M01 - Auth / 03. Refresh Token :: Status code is 200`

---

## 3. Action Items
- [ ] Escalate **2 backend bugs** (`HTTP 500` & missing error envelope) and triage **1 DDT validation bypass** before release sign-off.
