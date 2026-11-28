# API Test Execution Report — REGRESSION (Demo Shop App)

> **Date:** 2026-11-27 10:15 UTC  
> **Collection:** `demo-shop-api.postman_collection.json`  
> **Environment:** `demo-staging.postman_environment.json`  
> **Request Delay:** `1000ms`  
> **Verdict:** **NO-GO** — 5 new failure(s), 1 persistent failure(s), 2 fixed since last run.

---

## 1. KPI Summary & Delta vs Previous Run

| Metric | Current Run | Delta vs Previous (`2026-11-26`) |
|---|---:|---|
| **Total Suites Executed** | 7 | — |
| **Total Requests** | 92 | — |
| **Assertions Passed / Total** | 454 / 460 | — |
| **Assertions Failed** | 6 | +3 |
| **Pass Rate** | 98.7% | -0.6% |
| **Avg / Max Response Time** | 168ms / 2410ms | +12ms (avg) |
| **Total Duration** | 184.2s | — |

---

## 2. Failure Classification & Daily Diff

### 2.1 New Failures (5)

| # | Tag | Suite / Request | Assertion | Detail |
|---:|---|---|---|---|
| 1 | `[Real BE Bug - 500]` | `Functional / 04. M03 - Check Quota - Invalid Plan Enum` | Status code is 422 | expected 422 but got 500 |
| 2 | `[Real BE Bug - Error Envelope]` | `Functional / 08. M02 - Get Order Detail - 404 Ghost ID` | Response has required schema fields | expected `{ success: false, ... }` to have own property `error` |
| 3 | `[Real BE Bug - Error Envelope]` | `Functional / 08. M02 - Get Order Detail - 404 Ghost ID` | Business logic data is correct | Cannot read properties of undefined (`error.code`) |
| 4 | `[Needs Triage]` | `M03 - DDT - Billing Quota / 01. Check Quota - 422 Validation (DDT)` | `[API_BILL_011: Reject negative incoming_orders]` Status code is 422 | expected 422 but got 200 |
| 5 | `[Needs Triage]` | `M02 - DDT - Create Order / 01. Create Order - 422 Validation (DDT)` | `[API_ORD_014: Reject coupon on expired PRO plan]` Business logic data is correct | expected `false` to equal `true` |

### 2.2 Persistent Failures (1)

| # | Tag | Suite / Request | Assertion | Detail |
|---:|---|---|---|---|
| 1 | `[Real BE Bug - 500]` | `Functional / 12. M04 - Mark Notification Read - Non-Integer ID` | Status code is in `[400, 404]` | expected `[400, 404]` to include `500` |

### 2.3 Fixed Since Last Run & SLA Warnings
- **Fixed Since Last Run (2):**
  - `M01 - DDT - Login / 01. Login - 422 Empty Email :: Status code is 422`
  - `Functional / 03. M01 - Refresh Token :: Business logic data is correct`
- **SLA Warnings (> 2000ms):**
  - `Functional / 09. M02 - Export Monthly Orders CSV` — `2410ms` (threshold: `2000ms`)

---

## 3. Suite / Folder Breakdown

| # | Suite / Folder | Type | Requests | Assertions | Failed | Avg / Max ms | Duration | Status |
|---:|---|---|---:|---:|---:|---|---|---|
| 1 | `M00 - Setup` | `Setup` | 4 | 20 | 0 | 210ms / 490ms | 8.4s | **PASS** |
| 2 | `Functional (All Positive & Negative)` | `Functional` | 58 | 290 | 4 | 174ms / 2410ms | 112.6s | **FAIL** |
| 3 | `M01 - DDT - Auth Login` | `DDT` | 6 | 30 | 0 | 145ms / 290ms | 12.1s | **PASS** |
| 4 | `M02 - DDT - Create Order` | `DDT` | 9 | 45 | 1 | 162ms / 410ms | 18.4s | **FAIL** |
| 5 | `M03 - DDT - Billing Quota` | `DDT` | 8 | 40 | 1 | 151ms / 340ms | 16.5s | **FAIL** |
| 6 | `M04 - DDT - Device Register` | `DDT` | 4 | 20 | 0 | 138ms / 220ms | 9.2s | **PASS** |
| 7 | `M99 - Teardown` | `Teardown` | 3 | 15 | 0 | 129ms / 195ms | 7.0s | **PASS** |

---

## 4. Action Items
- [ ] Escalate **2 backend `HTTP 500` bugs** and **1 missing error-envelope bug** to Backend team (via `jira_bug_logger`).
- [ ] Triage **2 DDT validation bypasses** (`API_BILL_011`, `API_ORD_014`) against OpenAPI contract.
- [ ] Re-verify `M02 - Export Monthly Orders CSV` latency (`2410ms` > `2000ms` SLA).
