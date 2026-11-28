# API Test Cases — Orders (Demo Downstream Module)

| Test Case ID | Summary | Expected Result |
|---|---|---|
| `API_ORD_001` | Return 201 when PRO subscriber creates order beyond Free quota | Status 201; `data.is_pro_discount === true` |
| `API_ORD_002` | Return 422 when Free user exceeds monthly order quota | Status 422; `error.code === "quota.exceeded"` |
| `API_ORD_003` | Return 404 with standard error envelope for non-existent order ID | Status 404; `error.code === "resource.not_found"` |
