# Functional Test Cases — Orders (Demo Downstream Module)

| Test Case ID | Type | Summary | Component | Priority | Expected Result | Status |
|---|---|---|---|---|---|---|
| `TC-FUNC-ORD-001` | Manual | Verify PRO user receives automatic PRO discount at checkout | Orders | High | Checkout applies PRO discount and bypasses monthly quota limit. | Approved |
| `TC-FUNC-ORD-002` | Manual | Verify Free user order creation is blocked once monthly quota is exhausted | Orders | High | Order submission is rejected; upgrade-to-PRO modal is displayed. | Approved |
