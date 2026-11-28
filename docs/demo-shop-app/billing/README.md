# Billing & Subscriptions (Demo Module)
- Free plan allows up to 5 active orders/month (`quota_limit = 5`).
- PRO plan (`is_pro = true`) unlocks unlimited orders.
- Preflight check `POST /api/v1/billing/quota/check` validates remaining quota before checkout.
