# Functional Test Cases — Billing & Subscriptions (Demo)

| Test Case ID | Type | Summary | Component | Priority | Expected Result | Status |
|---|---|---|---|---|---|---|
| `TC-FUNC-BILL-001` | Manual | Free user creates order within monthly quota | Billing | High | Order created; quota updates `2/5 -> 3/5`. | Approved |
| `TC-FUNC-BILL-002` | Manual | Upgrade prompt shown when Free user hits monthly quota | Billing | High | Quota limit dialog displays `[Upgrade to PRO]` CTA; order blocked. | Approved |
