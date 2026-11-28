# AI-Assisted QA Workflow Kit

A **project-agnostic QA automation framework** built with **9 modular AI skills**, **4 end-to-end workflows**, and **9 Node.js integration scripts** to automate the software testing lifecycle — from requirement ingestion and Figma UI analysis to Jira Xray sync, Postman/Newman API automation, change impact analysis, and daily **GO / NO-GO** release reporting.

> **NDA & Showcase Notice:** This framework was designed and used in production on a real mobile application (**15 modules, 2,000+ test cases, 1,695-assertion API regression**). All client data has been removed under NDA. This repository showcases the architecture, runnable example scripts (`scripts/`), and sanitized demo outputs (`examples/`). Full internal rulebooks and remaining integration scripts are kept private and are available for live walkthrough during interviews.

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

    subgraph Core["2. AI QA Workflows & Skills"]
        WF1["Requirement → Test Cases"]
        WF2["Figma UI → UI Test Cases"]
        WF3["API → Postman Cloud"]
        WF4["Change Impact → 3-Tier Sync"]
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

## 4 End-to-End Workflows

| Workflow | What It Does | Key Output & Quality Guardrail |
|---|---|---|
| **1. Requirement → Test Cases → Jira Xray** | Turns module specs into BDD User Stories, Q&A audits, and Functional test cases, then uploads them to Jira Xray. | Multi-stage Review Gates, 100% AC coverage check, doc backtracking on spec edits, and zero duplicate Xray IDs. |
| **2. Figma UI → UI Test Cases → Jira Xray** | Fetches Figma screens in auto-batches, groups state variants (Default, Error, Empty, Popup), and generates UI test cases directly to Xray. | Checks Safe Area, Touch Target, and Accessibility; cross-checks Functional TCs to prevent duplicate coverage. |
| **3. API → Postman Cloud** | Audits OpenAPI specs against business docs, generates endpoint test cases, injects & lints `pm.test` scripts, and syncs to Postman Cloud. | 3-case assertion standard (Status, Full Schema, Business Data), Auto-DDT for ≥4 `422` cases, and pre-sync script validation. |
| **4. Change Impact → 3-Tier Cascade Sync** | Traces direct & downstream module impact via `dependency-matrix.md` and applies diff-only updates across Docs, Analysis, and Test Cases. | Preserves existing `TC-ID` and Jira Xray keys (`[ADD]` / `[MODIFY]` / `[DEPRECATE]`) and hands off to Impact-Based Regression. |

---

## 9 Modular QA Skills

| # | Skill | What It Does | Companion Node.js Script(s) |
|---:|---|---|---|
| 1 | `requirement_ingestion` | Pulls raw specs from Google Docs/Slides & OpenAPI and splits them into clean module docs. | `fetch_gdoc.js`, `fetch_openapi.js` |
| 2 | `requirement_analysis` | Audits Functional, Figma UI, and API requirements to produce User Stories, UI inventories, and Q&A lists. | `fetch_figma.js` |
| 3 | `testcases_generator` | Designs standardized Functional, UI, and API test cases in Jira Xray format. | — |
| 4 | `e2e_testcases_generator` | Builds 2-layer cross-module E2E suites (*Golden Paths* + *Mutation & Resilience*). | — |
| 5 | `xray_uploader` | Syncs test cases to Jira Xray Cloud folders while preserving existing issue IDs. | Xray REST/GraphQL sync |
| 6 | `postman_script_generator` | Converts API test cases into 3-case `pm.test` scripts + JSON DDT datasets and lints them before upload. | `inject_postman_tests.js`, `validate_postman_scripts.js` *(included)* |
| 7 | `test_suite_manager` | Selects and builds Smoke & Regression suites across all 4 layers, syncs Xray Test Sets/Plans, and runs Newman with **GO / NO-GO** delta reports. | `run_api_suite.js`, `sync_xray_suite.js` |
| 8 | `change_impact_analyzer` | Scans coupled modules from `dependency-matrix.md`, flags impacted `TC-ID`/Jira keys, and coordinates 3-tier diff updates. | `scan_impact.js` *(included)* |
| 9 | `jira_bug_logger` | Creates and updates standardized Bug and Improvement tickets directly on Jira Cloud. | `create_jira_bug.js` |

---

## Try the Included Scripts Locally

Requires **Node.js 18+** (zero external npm dependencies needed for these showcase scripts).

### 1. Run Deterministic Change Impact Scan
Traces `billing` → downstream `orders` & `notifications` via `docs/demo-shop-app/dependency-matrix.md` and lists matching `TC-ID` + Jira Xray keys:
```bash
node scripts/scan_impact.js --project demo-shop-app --modules billing --keywords quota,pro
```

### 2. Run Postman Script Quality Linter
Validates request naming conventions, JavaScript syntax, and the 3-case assertion standard (`Status`, `Schema`, `Business Data`) on the sample collection:
```bash
node scripts/validate_postman_scripts.js examples/sample-collection.postman_collection.json
```

### 3. View Sample Automated Release Report
See [examples/sample-go-nogo-report.md](./examples/sample-go-nogo-report.md) for an example **GO / NO-GO** API Regression report with daily delta tracking and root-cause tagging.

---

## Proven Production Impact (Sanitized Metrics)

- **15 product modules** analyzed end-to-end, producing **2,000+ structured test cases** (Functional, Figma UI, API, and cross-module E2E).
- **866 test cases** synchronized across **32 folders** in **Jira Xray Cloud** with full ID mapping.
- **374 API requests**, **1,122 `pm.test` assertions**, and **10 JSON DDT datasets** automated in **Postman / Newman**.
- **100% Smoke pass rate (175/175 assertions)** and **44 real backend defects** (`HTTP 500`, validation bypasses, error-envelope mismatches) surfaced in a **1,695-assertion** Staging Regression run.

---

## Repository Structure

```text
ai-qa-workflow-kit/
├── README.md                                        # Architecture, workflows, skills & CLI guide
├── .env.example                                     # Environment variable placeholders
├── .gitignore                                       # Blocks secrets, keys, and local drafts
├── scripts/
│   ├── scan_impact.js                               # Deterministic dependency & TC-ID impact scanner
│   └── validate_postman_scripts.js                  # Postman naming, JS syntax & 3-case format linter
├── docs/demo-shop-app/                              # Sanitized demo project specs & dependency matrix
├── outputs/                                         # Sanitized demo analysis, test cases & Xray mapping
└── examples/
    ├── sample-collection.postman_collection.json    # Sample Postman collection for linter demo
    └── sample-go-nogo-report.md                     # Sample Newman Regression GO/NO-GO report
```

---

## Tech Stack
`AI Agent Workflows & Skills` · `Node.js` · `Postman / Newman` · `Jira Cloud REST API` · `Xray Cloud` · `Figma API / MCP` · `OpenAPI / Swagger` · `Google Docs / Slides API`
