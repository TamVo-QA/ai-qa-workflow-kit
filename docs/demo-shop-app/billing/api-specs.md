# Billing & Subscriptions — API Specs (Demo)

## `POST /api/v1/billing/quota/check`
- **Auth:** Bearer JWT (`Authorization`)
- **Request:** `{ "incoming_orders": 1 }`
- **Responses:** `200 OK` (`allowed`, `is_pro`, `remaining`) | `401 Unauthorized` | `422 Unprocessable Entity` (`validation.failed` / `quota.exceeded`)
