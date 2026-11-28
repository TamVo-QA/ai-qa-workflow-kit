# API Test Execution Report — REGRESSION (Sanitized Demo)

> **Date:** 2026-11-27 10:00 UTC | **Verdict:** **NO-GO** — 3 new failure(s), 0 persistent, 1 fixed since last run.

| Metric | Current Run | Delta vs Previous |
|---|---:|---|
| **Total Suites Executed** | 6 | — |
| **Total Requests** | 84 | — |
| **Assertions Passed / Total** | 417 / 420 | — |
| **Pass Rate** | 99.3% | -0.5% |

## Failure Classification (Sample)
| # | Tag | Suite / Request | Detail |
|---:|---|---|---|
| 1 | `[Real BE Bug - 500]` | `M03 - Billing / Check Quota - 422 Invalid Plan` | expected 422 but got 500 |
| 2 | `[Real BE Bug - Error Envelope]` | `M02 - Orders / Get Order - 404 Ghost ID` | missing own property `error` |
| 3 | `[Needs Triage]` | `M03 - DDT - Billing / Upgrade Plan - 422 (DDT)` | expected 422 but got 200 |
