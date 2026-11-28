# Billing & Subscriptions (Demo Module)

- Free plan allows up to 5 active orders per month (`quota_limit = 5`).
- PRO plan (`is_pro = true`) unlocks unlimited orders and priority checkout.
- Preflight check endpoint `POST /api/v1/billing/quota/check` validates remaining monthly quota before order creation.
