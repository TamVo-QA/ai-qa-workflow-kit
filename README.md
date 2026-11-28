# AI-Assisted QA Workflow Kit

A **project-agnostic AI QA automation workspace** combining **9 modular AI skills**, **4 end-to-end workflows**, and **9 Node.js integration scripts** to automate the software testing lifecycle — from requirement ingestion and Figma UI analysis to Jira Xray sync, Postman/Newman API automation, change impact analysis, and daily **GO / NO-GO** release reporting.

> **Showcase & NDA Notice:** Built and proven on a real production mobile app (**15 modules, 2,000+ test cases, 866 Xray synced cases, 1,695-assertion API regression**). All client data has been replaced with a lightweight demo project (`demo-shop-app`) under NDA. Detailed internal `references/` rulebooks, templates, and remaining integration scripts are kept private and are **available for live walkthrough during interviews**.

---

## 1. Problem Statement (What This Solves)

In fast-paced Agile teams, traditional QA and ad-hoc AI chatbot usage hit four recurring bottlenecks:

1. **Fragmented Tooling & Manual Copy-Paste:** Specs live in Google Docs/Slides, designs in Figma, contracts in OpenAPI, tests in Jira Xray, and API checks in Postman — moving data manually between them wastes hours every sprint.
2. **AI Hallucination & Inconsistent Outputs:** Asking a generic chatbot to "write test cases" produces inconsistent formats, missed Acceptance Criteria, duplicate scenarios, and broken Jira IDs on re-runs.
3. **Blind Regression on Requirement Changes:** When a rule or API changes (e.g., Billing/Quota), manually tracing coupled downstream modules is error-prone and often causes missed regressions or overwritten test IDs.
4. **Slow API Validation & Triage:** Writing `pm.test` assertions for hundreds of endpoints and manually sifting through regression failures delays release **GO / NO-GO** decisions.

**Solution:** Replace ad-hoc prompting with a **deterministic, human-in-the-loop QA pipeline** — structured workflows + modular skills + Node.js integration scripts + strict Review Gates.

---

## 2. System & Workflow Architecture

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
        RG{{"Human-in-the-Loop\\nReview Gates"}}
    end

    subgraph Tools["3. Node.js Scripts & QA Tooling"]
        XR["Jira Xray Cloud\\n(ID-Preserved Sync)"]
        PM["Postman Cloud + Newman\\n(Smoke / Regression / DDT)"]
        JR["Jira Cloud\\n(Bug & Improvement API)"]
        RP["Daily Delta & GO/NO-GO\\nRelease Reports"]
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

### 4 End-to-End Workflows

| Workflow | What It Does | Key Output & Quality Guardrail |
|---|---|---|
| [requirement-to-testcase.md](./.agents/workflows/requirement-to-testcase.md) | Turns module docs into BDD User Stories, Q&A audits, and Functional test cases, then syncs to Jira Xray. | Multi-stage Review Gates (`Gate 0 -> Final Gate`), 100% AC coverage, doc backtracking, zero duplicate Xray IDs. |
| [figma-ui-to-testcase.md](./.agents/workflows/figma-ui-to-testcase.md) | Fetches Figma screens in auto-batches, groups state variants (Default, Error, Empty, Popup), and uploads UI test cases to Jira Xray. | Safe Area, Touch Target, Accessibility checks; cross-checked against Functional TCs to prevent duplication. |
| [api-to-postman-cloud.md](./.agents/workflows/api-to-postman-cloud.md) | Audits OpenAPI specs against business docs, writes API test cases, injects & lints `pm.test` scripts, and pushes to Postman Cloud. | 3-case standard (Status, Full Schema, Business Data), Auto-DDT (>=4 `422` cases), pre-sync JS linter. |
| [change-impact-cascade.md](./.agents/workflows/change-impact-cascade.md) | Traces direct & downstream module impact via `dependency-matrix.md` and applies diff-only updates across Docs, Analysis, and Test Cases. | Preserves existing `TC-ID` & Jira keys (`[ADD]` / `[MODIFY]` / `[DEPRECATE]`) and hands off to Impact-Based Regression. |

### 9 Modular QA Skills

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

### Workspace Structure (End-to-End Flow)

```text
ai-qa-workflow-kit/
├── AGENTS.md                                          # Global QA governance rules & Review Gates
├── README.md                                          # Problem, architecture, usage & results
├── .env.example                                       # API credentials template (Jira, Xray, Postman, Figma)
├── demo-shop-api.postman_collection.json              # Sample Postman collection (3-case assertion standard)
├── .agents/
│   ├── workflows/                                     # 4 chained end-to-end QA workflows
│   └── skills/                                        # 9 modular skills (SKILL.md + references/ + assets/ [+ scripts/])
├── docs/demo-shop-app/                                # Tier 1: Baseline specs & Module Dependency Matrix
└── outputs/                                           # Tier 2 & 3: Analysis, Test Cases, DDT & Reports
    ├── requirement-analysis/billing/                  # user-stories.md, ui-elements.md, api-analysis.md
    ├── test-cases/                                    # billing/(functional|ui|api), e2e/, xray-id-mapping.md
    ├── test-data/billing-quota-negative-data.json     # Auto-DDT negative validation dataset
    └── test-reports/                                  # Automated Smoke & Regression GO/NO-GO reports
```

---

## 3. How to Run (Local Showcase)

**Prerequisites:** Node.js `18+` (zero external npm packages required for the included showcase scripts).

### Step 1: Clone the repository
```bash
git clone https://github.com/<USERNAME>/ai-qa-workflow-kit.git
cd ai-qa-workflow-kit
```

### Step 2: Run Deterministic Change Impact Scan
Traces `billing` -> coupled downstream modules (`orders`, `notifications`) via `dependency-matrix.md` and pinpoints every affected doc, analysis file, `TC-ID`, and Jira Xray key:
```bash
node .agents/skills/change_impact_analyzer/scripts/scan_impact.js \
  --project demo-shop-app \
  --modules billing \
  --keywords quota,pro
```

### Step 3: Run Postman Script Quality Linter
Validates request naming, JS syntax, and the 3-case multi-line format (`Case 1: Status`, `Case 2: Schema`, `Case 3: Business Data`) before syncing to Postman Cloud:
```bash
node .agents/skills/postman_script_generator/scripts/validate_postman_scripts.js \
  demo-shop-api.postman_collection.json
```

### Step 4: Inspect Sample Automated Reports
- Smoke Report (**GO**): [outputs/test-reports/api-report-smoke-demo.md](./outputs/test-reports/api-report-smoke-demo.md)
- Regression Report (**NO-GO** with root-cause tags & daily delta): [outputs/test-reports/api-report-regression-demo.md](./outputs/test-reports/api-report-regression-demo.md)

---

## 4. Results & Measured Improvements (Production Proof)

Applied in live QA execution across **15 product modules** over **~6 weeks (41 days)**:

### Output Scale & Defect Detection
- **2,000+ structured test cases** authored across all 4 layers (**481** Functional, **376** Figma UI, **1,140+** API, **10** cross-module E2E).
- **866 test cases** synchronized across **32 folders** in **Jira Xray Cloud** with **0 duplicate IDs**.
- **374 API requests**, **1,122 `pm.test` assertions**, and **10 JSON DDT datasets** automated in **Postman / Newman**.
- **100% Smoke pass rate (175/175 assertions)** and **44 real backend defects** (`HTTP 500`, validation bypasses, error-envelope mismatches) caught in a single **1,695-assertion** Staging Regression run.

### Before vs. After (Efficiency & Accuracy Gains)

| QA Activity | Manual / Ad-Hoc Chatbot (Before) | With AI-Assisted QA Workflow Kit (After) |
|---|---|---|
| **Full-App Test Coverage (15 modules)** | Typically takes multiple sprints across a QA team; inconsistent depth between modules. | Completed **2,000+ standardized test cases** across 15 modules in **6 weeks** with 100% AC/BR coverage audit. |
| **Jira Xray Upload & Maintenance** | Manual CSV formatting; re-uploads frequently cause duplicate tickets or broken IDs. | Automated sync of **866 cases / 32 folders** with **100% ID preservation** (`xray-id-mapping.md`). |
| **API Scripting & Validation** | Hand-writing `pm.test` scripts per endpoint; syntax errors and missing schema fields discovered late. | Auto-generated **1,122 assertions + 10 DDT datasets**, pre-checked by `validate_postman_scripts.js` (**0 syntax/format errors** before Cloud sync). |
| **Change Impact Analysis** | Manual guesswork across docs & spreadsheets; easy to miss coupled downstream modules. | Deterministic scan via `scan_impact.js` + `dependency-matrix.md` in **< 2 seconds**, outputting exact `[ADD] / [MODIFY] / [DEPRECATE]` diff plans. |
| **Staging Regression & Triage** | Manual endpoint spot-checks; hard to track what broke vs. yesterday's build. | Automated **1,695-assertion** Newman run with **daily delta tracking** (New / Persistent / Fixed) and auto-tagged **GO / NO-GO** reports. |

---

## Tech Stack
`AI Agent Workflows & Skills` · `Node.js` · `Postman / Newman` · `Jira Cloud REST API` · `Xray Cloud` · `Figma API / MCP` · `OpenAPI / Swagger` · `Google Docs / Slides API`
