# Demo Shop App — Product Overview (Sanitized Demo)

> Lightweight sample project mirroring the exact end-to-end QA workspace structure used in production (0% client NDA data).

## Product Modules
- **[Billing & Subscriptions](./billing/README.md):** Free tier monthly order quota, PRO plan upgrade, and quota preflight check ([API Specs](./billing/api-specs.md)).
- **[Orders](./orders/README.md):** Checkout flow, PRO discount eligibility, and order status notifications.

## Module Dependency & Impact Matrix
- [dependency-matrix.md](./dependency-matrix.md) — Consumed by `change_impact_analyzer` and `test_suite_manager`.
