# API Test Cases — Billing & Subscriptions (Demo)

| Test Case ID | Summary | Expected Result |
|---|---|---|
| `API_BILL_001` | Return 200 with `allowed = true` when Free user is within monthly quota | Status 200; `data.allowed === true` |
| `API_BILL_002` | Return 422 when Free user exceeds monthly quota limit | Status 422; `error.code === "quota.exceeded"` |
| `API_BILL_003` | Return 200 with unlimited quota for active PRO subscriber | Status 200; `data.is_pro === true`, `data.allowed === true` |
