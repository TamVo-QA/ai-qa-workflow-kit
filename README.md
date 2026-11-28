# AI-Assisted QA Workflow Kit

A **project-agnostic AI QA automation workspace** combining **9 modular AI skills**, **4 end-to-end workflows**, and **9 Node.js integration scripts** to automate the software testing lifecycle — from requirement ingestion and Figma UI analysis to Jira Xray sync, Postman/Newman API automation, change impact analysis, and daily **GO / NO-GO** release reporting.

> **Showcase & NDA Notice:** This framework was built and proven on a real production mobile app (**15 modules, 2,000+ test cases, 866 Xray synced cases, 1,695-assertion API regression**). To comply with NDA and protect proprietary QA assets, this repository showcases the **exact end-to-end workspace skeleton** (`.agents/`, `AGENTS.md`, 4 workflows, 9 skill blueprints, 2 runnable Node.js scripts, and a lightweight `demo-shop-app` example). Detailed internal `references/` rulebooks, templates, and remaining integration scripts are kept private and are **available for live walkthrough during interviews**.

---

## System Architecture

```mermaid
flowchart LR
    subgraph Inputs["1. Source Inputs"]
        GD["Google Docs / Slides"]
        OA["OpenAPI / Swagger"]
        FG["Figma Designs"]
        CR["Change Request / Ticket"]
    end

    subgraph Core["2. AI QA Orchestration (.agents/)"]
        WF1["Requirement -> Test Cases"]
        WF2["Figma UI -> UI Test Cases"]
        WF3["API -> Postman Cloud"]
        WF4["Change Impact -> 3-Tier Sync"]
        RG{{"Human-in-the-Loop\nReview Gates"}}
    end

    subgraph Tools["3. Node.js Scripts & QA Tooling"]
        XR["Jira Xray Cloud\n(ID-Preserved Sync)"]
        PM["Postman Cloud + Newman\n(Smoke / Regression / DDT)"]
        JR["Jira Cloud\n(Bug & Improvement API)"]
        RP["Daily Delta & GO/NO-GO\nRelease Reports"]
    end

    GD --> WF1
    FG --> WF2
    OA --> WF3
    CR --> WF4

    WF1 --> RG
    WF2 --> RG
    WF3 --> RG
    WF4 --> RG

    RG --> XR
    RG --> PM
    PM --> RP
    RP --> JR
```

---

## Workspace Structure (End-to-End Flow)

```text
ai-qa-workflow-kit/
├── AGENTS.md                                          # Global QA governance rules & Review Gates
├── README.md                                          # Architecture, workflows, skills & CLI guide
├── .env.example                                       # API credentials template (Jira, Xray, Postman, Figma)
├── demo-shop-api.postman_collection.json              # Sample Postman collection (3-case assertion standard)
├── .agents/
│   ├── workflows/                                     # 4 chained end-to-end QA workflows
│   │   ├── requirement-to-testcase.md
│   │   ├── figma-ui-to-testcase.md
│   │   ├── api-to-postman-cloud.md
│   │   └── change-impact-cascade.md
│   └── skills/                                        # 9 modular skills (each with SKILL.md + references/ + assets/ [+ scripts/])
│       ├── requirement_ingestion/
│       ├── requirement_analysis/
│       ├── testcases_generator/
│       ├── e2e_testcases_generator/
│       ├── xray_uploader/
│       ├── postman_script_generator/                  # Includes runnable validate_postman_scripts.js
│       ├── test_suite_manager/
│       ├── change_impact_analyzer/                    # Includes runnable scan_impact.js
│       └── jira_bug_logger/
├── docs/demo-shop-app/                                # Tier 1: Baseline specs & Module Dependency Matrix
│   ├── README.md
│   ├── dependency-matrix.md
│   ├── billing/ (README.md, api-specs.md)
│   └── orders/  (README.md)
└── outputs/                                           # Tier 2 & 3: Analysis, Test Cases, DDT & Reports
    ├── requirement-analysis/billing/                  # user-stories.md, ui-elements.md, api-analysis.md
    ├── test-cases/
    │   ├── billing/ (functional/, ui/, api/)
    │   ├── e2e/sample_core.md
    │   └── xray-id-mapping.md                         # TC-ID <-> Jira Xray Key mapping
    ├── test-data/billing-quota-negative-data.json     # Auto-DDT negative validation dataset
    └── test-reports/                                  # Automated Smoke & Regression GO/NO-GO reports
        ├── api-report-smoke-demo.md
        └── api-report-regression-demo.md
```

---

## 4 End-to-End Workflows

| Workflow | What It Does | Key Output & Quality Guardrail |
|---|---|---|
| [requirement-to-testcase.md](./.agents/workflows/requirement-to-testcase.md) | Turns module docs into BDD User Stories, Q&A audits, and Functional test cases, then syncs to Jira Xray. | Multi-stage Review Gates (`Gate 0 -> Final Gate`), 100% AC coverage, doc backtracking, zero duplicate Xray IDs. |
| [figma-ui-to-testcase.md](./.agents/workflows/figma-ui-to-testcase.md) | Fetches Figma screens in auto-batches, groups state variants (Default, Error, Empty, Popup), and uploads UI test cases to Jira Xray. | Safe Area, Touch Target, Accessibility checks; cross-checked against Functional TCs to prevent duplication. |
| [api-to-postman-cloud.md](./.agents/workflows/api-to-postman-cloud.md) | Audits OpenAPI specs against business docs, writes API test cases, injects & lints `pm.test` scripts, and pushes to Postman Cloud. | 3-case standard (Status, Full Schema, Business Data), Auto-DDT (>=4 `422` cases), pre-sync JS linter. |
| [change-impact-cascade.md](./.agents/workflows/change-impact-cascade.md) | Traces direct & downstream module impact via `dependency-matrix.md` and applies diff-only updates across Docs, Analysis, and Test Cases. | Preserves existing `TC-ID` & Jira keys (`[ADD]` / `[MODIFY]` / `[DEPRECATE]`) and hands off to Impact-Based Regression. |

---

## 9 Modular QA Skills

| # | Skill | What It Does | Node.js Script(s) |
|---:|---|---|---|
| 1 | [requirement_ingestion](./.agents/skills/requirement_ingestion/SKILL.md) | Pulls raw specs from Google Docs/Slides & OpenAPI and splits them into concise module docs. | `fetch_gdoc.js`, `fetch_openapi.js` *(private)* |
| 2 | [requirement_analysis](./.agents/skills/requirement_analysis/SKILL.md) | Audits Functional, Figma UI, and API requirements into User Stories, UI inventories, and Q&A reports. | `fetch_figma.js` *(private)* |
| 3 | [testcases_generator](./.agents/skills/testcases_generator/SKILL.md) | Generates standardized Functional, UI, and API test cases in Jira Xray format. | — |
| 4 | [e2e_testcases_generator](./.agents/skills/e2e_testcases_generator/SKILL.md) | Builds 2-layer cross-module E2E suites (*Golden Paths* + *Mutation & Resilience*). | — |
| 5 | [xray_uploader](./.agents/skills/xray_uploader/SKILL.md) | Syncs test cases to Jira Xray Cloud folders while preserving existing Jira keys. | Xray REST/GraphQL sync *(private)* |
| 6 | [postman_script_generator](./.agents/skills/postman_script_generator/SKILL.md) | Converts API test cases into 3-case `pm.test` scripts + JSON DDT datasets and lints before sync. | [`validate_postman_scripts.js`](./.agents/skills/postman_script_generator/scripts/validate_postman_scripts.js) *(included)*, `inject_postman_tests.js` *(private)* |
| 7 | [test_suite_manager](./.agents/skills/test_suite_manager/SKILL.md) | Selects & builds Smoke/Regression suites across all 4 layers, syncs Xray Test Sets/Plans, and runs Newman with **GO / NO-GO** delta reports. | `run_api_suite.js`, `sync_xray_suite.js` *(private)* |
| 8 | [change_impact_analyzer](./.agents/skills/change_impact_analyzer/SKILL.md) | Scans coupled modules from `dependency-matrix.md`, flags impacted `TC-ID`/Jira keys, and coordinates 3-tier diff updates. | [`scan_impact.js`](./.agents/skills/change_impact_analyzer/scripts/scan_impact.js) *(included)* |
| 9 | [jira_bug_logger](./.agents/skills/jira_bug_logger/SKILL.md) | Creates and updates standardized Bug and Improvement tickets directly via Jira Cloud REST API. | `create_jira_bug.js` *(private)* |

---

## Try the Included Showcase Scripts Locally

Requires **Node.js 18+** (zero external npm dependencies needed).

### 1. Deterministic Change Impact Scan
```bash
node .agents/skills/change_impact_analyzer/scripts/scan_impact.js   --project demo-shop-app   --modules billing   --keywords quota,pro
```

### 2. Postman Script Quality Linter
```bash
node .agents/skills/postman_script_generator/scripts/validate_postman_scripts.js   demo-shop-api.postman_collection.json
```

---

## Proven Production Impact (Sanitized Metrics)

- **15 product modules** analyzed end-to-end -> **2,000+ test cases** (Functional, Figma UI, API, E2E).
- **866 test cases** synchronized across **32 folders** in **Jira Xray Cloud** with ID preservation.
- **374 API requests**, **1,122 `pm.test` assertions**, and **10 JSON DDT datasets** automated in **Postman / Newman**.
- **100% Smoke pass rate (175/175 assertions)** and **44 real backend defects** (`HTTP 500`, validation bypasses, error-envelope mismatches) surfaced in a **1,695-assertion** Staging Regression run.

---

## Tech Stack
`AI Agent Workflows & Skills` · `Node.js` · `Postman / Newman` · `Jira Cloud REST API` · `Xray Cloud` · `Figma API / MCP` · `OpenAPI / Swagger` · `Google Docs / Slides API`
