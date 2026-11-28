# Jira Xray Test Case ID Mapping (Demo Shop App)

> **Total Synchronized Demo Cases:** `10` (`4` Functional + `2` UI + `2` E2E + `2` Reference API)

| Local Test ID | Jira Issue Key | Xray Folder Path | Priority | Summary |
|---|---|---|---|---|
| `TC-FUNC-BILL-001` | `DEMO-101` | `/03. Billing/Functional` | High | Free user within monthly quota |
| `TC-FUNC-BILL-002` | `DEMO-102` | `/03. Billing/Functional` | High | Upgrade prompt at monthly quota |
| `TC-UI-BILL-001` | `DEMO-103` | `/03. Billing/UI` | High | Overall layout & Safe Area on Billing screen |
| `TC-UI-BILL-002` | `DEMO-104` | `/03. Billing/UI` | Medium | Exceeded state styling on Monthly Quota Bar |
| `TC-FUNC-ORD-001` | `DEMO-105` | `/02. Orders/Functional` | High | PRO user automatic discount at checkout |
| `TC-FUNC-ORD-002` | `DEMO-106` | `/02. Orders/Functional` | High | Free user blocked when quota exhausted |
| `API_BILL_001` | `DEMO-107` | `/03. Billing/API` | High | Quota check 200 allowed |
| `API_BILL_002` | `DEMO-108` | `/03. Billing/API` | High | Quota check 422 exceeded |
| `TC-E2E-GOLD-001` | `DEMO-109` | `/09. End-to-End (E2E)` | High | Golden path PRO upgrade & checkout |
| `TC-E2E-FLOW-002` | `DEMO-110` | `/09. End-to-End (E2E)` | High | Free quota enforcement & retry recovery |
