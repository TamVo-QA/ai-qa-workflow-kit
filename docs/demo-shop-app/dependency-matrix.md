# Module Dependency & Impact Matrix — Demo Shop App

| Changed Module | Directly Impacted Downstream Modules | Shared Coupling / Data Keys |
|---|---|---|
| **M01: Authentication** | `M02` (Orders), `M03` (Billing), `M04` (Notifications) | JWT `access_token`, `user_id`, RBAC `role` |
| **M02: Orders** | `M03` (Billing — invoice status), `M04` (Notifications — order alerts) | `order_id`, `total_amount`, `status` |
| **M03: Billing & Subscriptions** | `M02` (Orders — PRO discount & quota), `M04` (Notifications — renewal alerts) | `is_pro`, `plan`, `quota_limit`, `invoice_id` |
| **M04: Notifications** | `M01` (Auth — device push token) | `notification_id`, `device_id`, `unread_count` |
