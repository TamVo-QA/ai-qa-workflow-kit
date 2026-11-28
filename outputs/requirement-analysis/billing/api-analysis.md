# API Analysis — Billing & Subscriptions (Demo)

| Endpoint | Method | Auth | Positive | Negative / Auto-DDT |
|---|---|---|---|---|
| `/api/v1/billing/quota/check` | `POST` | Bearer JWT | Free within quota, PRO unlimited | `401` unauthenticated, `422` DDT (0, negative, null, over-limit) |
