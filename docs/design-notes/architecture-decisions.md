# Architecture & Design Notes (Why This System Is Built This Way)

This document explains the key design decisions, trade-offs, and rejected approaches behind the **AI-Assisted QA Workflow Kit**.

---

## 1. Why 9 Modular Skills Instead of 1 Mega-Prompt?
- **What we tried first:** Putting requirement analysis, test case design, Xray formatting, and Postman scripting into a single long system prompt.
- **Why it failed:** Context dilution caused the AI to skip edge cases, mix Vietnamese/English formatting, and drift away from Jira Xray column standards after 2–3 turns.
- **Decision:** Split the STLC into **9 focused skills**, each with a strict boundary (`SKILL.md` + `references/` + `assets/` + optional `scripts/`). The agent only loads the rules required for the active stage, keeping accuracy high and token usage predictable.

## 2. Why Separate Workflow 3 (`API -> Postman Cloud`) and Workflow 4 (`Change Impact -> 3-Tier Sync`)?
- **Workflow 3** is a **greenfield / module-build pipeline**: it assumes a new or full API module is being audited from OpenAPI specs and injected into Postman Cloud with Auto-DDT datasets.
- **Workflow 4** is a **maintenance / Agile change pipeline**: when a sprint Change Request arrives, regenerating whole files destroys existing Jira Xray links and wastes review effort. Separating it enforces a **deterministic impact scan (`scan_impact.js`) + diff-only 3-tier update** across Functional, UI, API, and E2E simultaneously.

## 3. Why Strict ID Preservation (`[ADD] / [MODIFY] / [DEPRECATE]`)?
- In real QA teams, test case IDs (`TC-FUNC-xxx`, `API_xxx`) are linked 1:1 to Jira Xray Test issues (`xray-id-mapping.md`) and historical Test Executions.
- Letting an AI regenerate a file from scratch shifts or renumbers IDs, breaking traceability and creating duplicate Jira issues. Enforcing atomic diff tags guarantees **0 duplicate Xray IDs** across repeated sprint updates.

## 4. Why Hybrid (AI Reasoning + Deterministic Node.js Scripts)?
- **LLMs excel at:** reading messy specs, spotting requirement gaps (Q&A), designing test scenarios, and translating business rules into structured cases.
- **LLMs are weak at:** exact JSON syntax, cross-file ID lookup, API authentication, and repeating 300+ HTTP requests reliably.
- **Decision:** Offload all deterministic I/O, linting, API syncing, and impact scanning to **Node.js scripts** (`scan_impact.js`, `validate_postman_scripts.js`, `run_api_suite.js`, etc.) while keeping the AI focused on QA reasoning under **human-in-the-loop Review Gates**.

## 5. Why Draft (Working Language) -> Official (100% English)?
- Reviewing large Q&A lists and test plans in the team's native working language inside `/draft` speeds up QA Lead review gates.
- Once approved, promoting clean **100% English** outputs to `/docs`, `outputs/`, and Jira Xray keeps official artifacts international, standardized, and audit-ready, while temporary drafts are deleted automatically.
