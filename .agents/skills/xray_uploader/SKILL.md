---
name: xray_uploader
description: Uploads and updates Functional, UI, and E2E test cases into Jira Xray Cloud folders while preserving existing Jira issue keys (`xray-id-mapping.md`).
---

# Jira Xray Cloud Synchronizer (Showcase Overview)

## 1. Role & Scope
Uploads and updates Functional, UI, and E2E test cases into Jira Xray Cloud folders while preserving existing Jira issue keys (`xray-id-mapping.md`).

## 2. Inputs & Outputs
- **Inputs:** `outputs/test-cases/[module]/`, `xray-id-mapping.md`
- **Outputs:** Synchronized Jira Xray Test issues & updated `xray-id-mapping.md`

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
