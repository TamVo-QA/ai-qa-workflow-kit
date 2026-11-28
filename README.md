# AI-Assisted QA Workflow Kit

A **project-agnostic AI QA workspace** combining **9 modular AI skills**, **4 end-to-end workflows**, and **9 Node.js scripts** to automate requirement analysis, Figma UI checks, Jira Xray sync, Postman/Newman API testing, change impact tracing, and daily **GO / NO-GO** release reporting.

> **NDA Notice:** Proven on a real production app (**~15 modules, ~2,000+ documented TCs, ~1,600+ runtime API assertions**). Client data is removed under NDA and replaced with `demo-shop-app`. Private rulebooks (`references/`) & remaining integration scripts are **available for live walkthrough during interviews**.

### Reviewer Quick Start (Open to Inspect)
- 🟢 **Full Open Skill + Script:** [`change_impact_analyzer`](./.agents/skills/change_impact_analyzer/) ([`SKILL.md`](./.agents/skills/change_impact_analyzer/SKILL.md) · [`01-impact-and-diff-rules.md`](./.agents/skills/change_impact_analyzer/references/01-impact-and-diff-rules.md) · [`impact-report-template.md`](./.agents/skills/change_impact_analyzer/assets/impact-report-template.md) · [`scan_impact.js`](./.agents/skills/change_impact_analyzer/scripts/scan_impact.js))
- 🟡 **Open Skill + Xray Templates:** [`testcases_generator`](./.agents/skills/testcases_generator/) ([`SKILL.md`](./.agents/skills/testcases_generator/SKILL.md) · [`testcase-template.md`](./.agents/skills/testcases_generator/assets/testcase-template.md) · [`testcase-api-template.md`](./.agents/skills/testcases_generator/assets/testcase-api-template.md))
- 🟡 **Runnable Postman Linter:** [`validate_postman_scripts.js`](./.agents/skills/postman_script_generator/scripts/validate_postman_scripts.js)
- 📘 **Design Notes (Why & Trade-offs):** [`docs/design-notes/architecture-decisions.md`](./docs/design-notes/architecture-decisions.md)
- 📊 **Sample Automated Reports:** [Smoke (GO)](./outputs/test-reports/api-report-smoke-demo.md) · [Regression (NO-GO)](./outputs/test-reports/api-report-regression-demo.md)

---

## 1. Problem & Design Principles

**Problem:** Ad-hoc AI chatbot usage in QA causes copy-paste overhead across Docs/Figma/Swagger/Jira/Postman, hallucinations, duplicate Jira IDs, and blind regression when requirements change.

**Design Principles** *(full trade-offs & rejected approaches in [architecture-decisions.md](./docs/design-notes/architecture-decisions.md))*:
- **9 Modular Skills > 1 Mega-Prompt:** Prevents context dilution and keeps formatting/coverage strict.
- **Hybrid (AI + Node.js Scripts):** AI handles spec analysis & test design; scripts handle deterministic scanning, JS linting, API sync, and Newman execution.
- **Human-in-the-Loop Review Gates:** Every stage stops at an explicit `Draft -> Approved` gate before updating official docs, Jira Xray, or Postman Cloud.
- **Strict ID Preservation & Project-Agnostic:** Atomic `[ADD] / [MODIFY] / [DEPRECATE]` diffs protect Jira Xray links; zero hardcoded project data inside `.agents/`.

---

## 2. AI Runtime & Role Division

Runs on IDE AI Agents (**Antigravity, Cursor, Claude Code**) reading `AGENTS.md` and `.agents/` via natural language or workflow commands.

| Stage | AI Agent | Node.js Script | Human (QA Lead) |
|---|---|---|---|
| **Ingestion & Analysis** | Audits specs, drafts User Stories & Q&A | Fetches Docs, OpenAPI JSON & Figma frames | Answers Q&A; approves Scope & Spec Gates |
| **Test Design** | Writes Functional, UI, API & 2-Layer E2E TCs | Maps Jira keys; checks module/keyword overlap | Reviews `Gate 3.x / Final Gate`; cuts noise |
| **API Automation** | Generates 3-case `pm.test` + DDT JSON | Injects scripts; **lints JS syntax & naming** | Approves endpoint mapping & contract rules |
| **Execution & Change Sync** | Classifies failures; drafts 3-tier diffs | Runs Newman; scans `dependency-matrix.md` (`< 2s`) | Approves diff cascade; final **GO / NO-GO** |

---

## 3. System Architecture, Workflows & Skills

```mermaid
flowchart LR
    subgraph Inputs["Inputs"]
        GD["Google Docs / Slides"]
        OA["OpenAPI / Swagger"]
        FG["Figma Designs"]
        CR["Change Request"]
    end
    subgraph Core["AI Orchestration (.agents/)"]
        WF1["Requirement -> Jira Xray"]
        WF2["Figma UI -> Jira Xray"]
        WF3["API -> Postman Cloud"]
        WF4["Change Impact -> 3-Tier Sync"]
        RG{{"Review Gates"}}
    end
    subgraph Outputs["Scripts & Tooling"]
        XR["Jira Xray Cloud"]
        PM["Postman + Newman (DDT)"]
        RP["Daily Delta & GO/NO-GO"]
        JR["Jira Bug API"]
    end
    GD --> WF1 --> RG
    FG --> WF2 --> RG
    OA --> WF3 --> RG
    CR --> WF4 --> RG
    RG --> XR
    RG --> PM --> RP --> JR
```

### 4 End-to-End Workflows

| Workflow | Flow & Key Guardrail |
|---|---|
| [requirement-to-xray.md](./.agents/workflows/requirement-to-xray.md) | Docs -> BDD User Stories -> Functional TCs -> **Jira Xray** (`Gate 0 -> Final Gate`, 100% AC check, doc backtracking, 0 duplicate IDs). |
| [figma-ui-to-xray.md](./.agents/workflows/figma-ui-to-xray.md) | Auto-batch Figma state variants (Default/Error/Empty/Popup) -> Safe Area/Touch Target/A11y UI TCs -> **Jira Xray** (deduped vs. Functional). |
| [api-to-postman-cloud.md](./.agents/workflows/api-to-postman-cloud.md) | OpenAPI audit -> API TCs -> 3-case `pm.test` + Auto-DDT (>=4 `422` cases) + JS linter -> **Postman Cloud**. |
| [change-impact-cascade.md](./.agents/workflows/change-impact-cascade.md) | `scan_impact.js` + `dependency-matrix.md` -> Review Gate -> ID-preserving 3-tier diff sync -> Impact-Based Regression handoff. |

### 9 Modular QA Skills

| # | Skill | Visibility | What It Does | Script / CLI |
|---:|---|---|---|---|
| 1 | [requirement_ingestion](./.agents/skills/requirement_ingestion/SKILL.md) | 🔒 Overview Only | Pulls Google Docs/Slides & OpenAPI into concise module docs. | `fetch_gdoc.js`, `fetch_openapi.js` *(private)* |
| 2 | [requirement_analysis](./.agents/skills/requirement_analysis/SKILL.md) | 🔒 Overview Only | Audits Functional, Figma UI & API specs into User Stories & Q&A. | `fetch_figma.js` *(private)* |
| 3 | [testcases_generator](./.agents/skills/testcases_generator/SKILL.md) | 🟡 Open SKILL + Templates | Generates Functional, UI & API test cases in Jira Xray format. | — |
| 4 | [e2e_testcases_generator](./.agents/skills/e2e_testcases_generator/SKILL.md) | 🔒 Overview Only | Builds 2-layer E2E suites (*Golden Paths* + *Mutation & Resilience*). | — |
| 5 | [xray_uploader](./.agents/skills/xray_uploader/SKILL.md) | 🔒 Overview Only | Syncs TCs to Jira Xray folders while preserving existing Jira keys. | `xray-api-sync` CLI *(private)* |
| 6 | [postman_script_generator](./.agents/skills/postman_script_generator/SKILL.md) | 🟡 Open Linter Script | Generates 3-case `pm.test` + JSON DDT and lints before sync. | [`validate_postman_scripts.js`](./.agents/skills/postman_script_generator/scripts/validate_postman_scripts.js), `inject_postman_tests.js` *(private)* |
| 7 | [test_suite_manager](./.agents/skills/test_suite_manager/SKILL.md) | 🔒 Overview Only | Builds Smoke/Regression suites (all 4 layers), syncs Xray & runs Newman. | `run_api_suite.js`, `sync_xray_suite.js` *(private)* |
| 8 | [change_impact_analyzer](./.agents/skills/change_impact_analyzer/SKILL.md) | 🟢 Full Open | Scans coupled modules & `TC-ID`/Jira keys; runs 3-tier diff sync. | [`scan_impact.js`](./.agents/skills/change_impact_analyzer/scripts/scan_impact.js) |
| 9 | [jira_bug_logger](./.agents/skills/jira_bug_logger/SKILL.md) | 🔒 Overview Only | Creates & updates standardized Bug/Improvement tickets via Jira API. | `create_jira_bug.js` *(private)* |

<details>
<summary><strong>Expand: Full Workspace Folder Structure</strong></summary>

```text
ai-qa-workflow-kit/
├── AGENTS.md · README.md · LICENSE · .env.example · demo-shop-api.postman_collection.json
├── .agents/
│   ├── workflows/          # 4 chained workflows (requirement-to-xray, figma-ui-to-xray, api-to-postman-cloud, change-impact-cascade)
│   └── skills/             # 9 modular skills (SKILL.md + references/ + assets/ [+ scripts/])
├── docs/
│   ├── design-notes/architecture-decisions.md
│   └── demo-shop-app/      # Tier 1: dependency-matrix.md, billing/, orders/
└── outputs/                # Tier 2 & 3: requirement-analysis/, test-cases/(functional|ui|api|e2e + xray-id-mapping.md), test-data/ (DDT), test-reports/ (GO/NO-GO)
```

</details>

---

## 4. How to Run (Node.js 18+, Zero Dependencies)

Run from the **repository root**:
```bash
# 1. Deterministic Change Impact Scan (billing -> downstream orders & notifications)
node .agents/skills/change_impact_analyzer/scripts/scan_impact.js --project demo-shop-app --modules billing --keywords quota,pro

# 2. Postman Script Quality Linter (naming, 3-case format, JS syntax across 5 demo requests)
node .agents/skills/postman_script_generator/scripts/validate_postman_scripts.js demo-shop-api.postman_collection.json
```

---

## 5. Observed Results, Improvements & Limitations (Sanitized)

Applied across **~15 modules** over **~6 weeks** by 1 QA Lead + AI Agent:
- **Documented Test Cases (~2,000+):** **~860+ Manual TCs** (Functional, UI, E2E) synced across **30+ Xray folders** with **0 duplicate IDs** + **~1,140+ documented API test scenarios** (`API_XXX_NNN` specs covering positive, negative & DDT payloads in Markdown).
- **Automated API Execution:** Those ~1,140+ API scenarios are consolidated via **10 DDT datasets** into **~370+ Postman requests** (~1,100+ static `pm.test` blocks — 3 per request: Status, Schema, Business Data — expanding to **~1,600+ runtime assertions**), achieving **100% Smoke pass (`< 2 min`)** and surfacing **40+ backend defects** (`HTTP 500`, validation/schema bugs) in a **`~20 min`** unattended Regression run.

| QA Activity | Typical Manual / Ad-Hoc Chatbot (Before)* | Observed with Kit (After) |
|---|---|---|
| **Throughput** | Multi-sprint manual effort; uneven layer depth. | **~15 modules** (4 layers + API auto) in **~6 weeks** (~2–3 modules/wk). |
| **Regression & Impact** | Manual spot-checks & spreadsheet tracing. | **`< 2s`** impact scan; **`< 2m`** Smoke; **`~20m`** **~1,600+ assertion** Regression with daily delta. |
| **Real AI Mistakes Caught** | Premature edits & malformed scripts slip through. | **(1) Action bias:** AI frequently tried to skip review and edit official files mid-discussion -> locked down via mandatory `Review Gates` + `Answer Before Acting` rules in `AGENTS.md`.<br>**(2) Malformed API scripts:** AI generated one-liner `pm.test` blocks & `.forEach()` schema loops -> blocked deterministically by `validate_postman_scripts.js` pre-sync. |

*\*Before reflects typical manual effort (not a formally timed benchmark); After reflects observed production runs.*

**Limitations & Lessons Learned:**
- **Visual blind spots:** Static Figma checks cannot verify animations, gesture physics, or real-device rendering quirks (kept manual).
- **Contract dependency:** Outdated OpenAPI specs cause false-positive "Contract Drift" failures requiring human triage with Backend.
- **Manual-only edge cases:** Multi-user RBAC/IDOR, non-reproducible `429` rate limits, and feature flags are intentionally isolated in `Special (Manual)` folders.
- **Review gates are non-negotiable:** Skipping human review in early trials led to over-engineered negative cases and scope creep from `Next Plan` slides; enforcing mandatory Review Gates eliminated downstream rework.

**Tech Stack:** `AI Agent Workflows & Skills` · `Node.js` · `Postman / Newman` · `Jira Cloud & Xray API` · `Figma API / MCP` · `OpenAPI / Swagger` · `Google Docs / Slides API`
