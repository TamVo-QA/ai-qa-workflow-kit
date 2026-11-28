# AI-Assisted QA Workflow Kit

A **project-agnostic AI QA automation workspace** combining **9 modular AI skills**, **4 end-to-end workflows**, and **9 Node.js integration scripts** to automate the software testing lifecycle — from requirement ingestion and Figma UI analysis to Jira Xray sync, Postman/Newman API automation, change impact analysis, and daily **GO / NO-GO** release reporting.

> **Showcase & NDA Notice:** Built and proven on a real production mobile app (**~15 modules, ~2,000+ test cases, ~1,600+ runtime API assertions**). All client data has been removed under NDA and replaced with a lightweight demo project (`demo-shop-app`). Two core skills (`change_impact_analyzer` and `testcases_generator` templates) and two runnable Node.js scripts are included in full for hands-on verification; personal domain heuristics in `references/` and remaining integration scripts are kept private and are **available for live walkthrough during interviews**.

---

## 1. Problem Statement (What This Solves)

In fast-paced Agile teams, traditional QA and ad-hoc AI chatbot usage hit four recurring bottlenecks:

1. **Fragmented Tooling & Manual Copy-Paste:** Specs live in Google Docs/Slides, designs in Figma, contracts in OpenAPI, tests in Jira Xray, and API checks in Postman — moving data manually wastes hours every sprint.
2. **AI Hallucination & Inconsistent Outputs:** Asking a generic chatbot to "write test cases" produces inconsistent formats, missed Acceptance Criteria, duplicate scenarios, and broken Jira IDs on re-runs.
3. **Blind Regression on Requirement Changes:** When a rule or API changes (e.g., Billing/Quota), manually tracing coupled downstream modules is error-prone and often causes missed regressions or overwritten test IDs.
4. **Slow API Validation & Triage:** Writing `pm.test` assertions for hundreds of endpoints and manually sifting through regression failures delays release **GO / NO-GO** decisions.

---

## 2. Design Principles (Why It's Built This Way)

For detailed trade-offs and rejected approaches, see [docs/design-notes/architecture-decisions.md](./docs/design-notes/architecture-decisions.md).

- **Modular Skills > Mega-Prompt:** Splitting the STLC into 9 small skills prevents context dilution and keeps formatting/coverage strict.
- **AI for Reasoning, Scripts for Determinism:** The AI handles spec analysis and test design; Node.js scripts handle file scanning, JS linting, API sync, and Newman execution.
- **Human-in-the-Loop Review Gates:** Every major stage stops at an explicit Review Gate (`Draft -> Approved`) before touching official docs, Jira Xray, or Postman Cloud.
- **Strict ID Preservation:** Updates follow atomic `[ADD] / [MODIFY] / [DEPRECATE]` diff rules so Jira Xray links and historical execution logs never break.
- **Project-Agnostic by Default:** Zero hardcoded project data inside `.agents/` — the same kit runs across multiple apps (e.g., Mobile App + Web Admin).

---

## 3. AI Runtime & Role Division (AI vs. Script vs. Human)

- **Runtime:** Designed for IDE-based AI Agents (e.g., **Antigravity, Cursor, Claude Code**) that read workspace governance rules (`AGENTS.md`) and trigger skills/workflows via natural language or slash commands (`.agents/workflows/`).

| Stage | AI Agent Role | Node.js Script Role | Human (QA Lead) Role |
|---|---|---|---|
| **Ingestion & Analysis** | Audits specs, drafts BDD User Stories & Q&A gaps | Fetches Google Docs, OpenAPI JSON, and Figma frames | Answers business Q&A; approves Scope & Spec Gates |
| **Test Case Design** | Generates Functional, UI, API, and 2-Layer E2E cases | Maps Jira keys; checks keyword/module overlaps | Reviews drafts at `Gate 3.x / Final Gate`; cuts noise |
| **API Automation** | Converts Markdown cases into 3-case `pm.test` + DDT JSON | Injects scripts; **lints JS syntax & naming** before sync | Approves endpoint mapping & contract exceptions |
| **Execution & Change Sync** | Classifies failures; drafts 3-tier diff plans | Runs Newman suites; scans `dependency-matrix.md` (`< 2s`) | Approves diff cascade; makes final **GO / NO-GO** call |

---

## 4. System & Workflow Architecture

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

### 4 End-to-End Workflows

| Workflow | What It Does | Key Output & Quality Guardrail |
|---|---|---|
| [requirement-to-testcase.md](./.agents/workflows/requirement-to-testcase.md) | Turns module docs into BDD User Stories, Q&A audits, and Functional test cases, then syncs to Jira Xray. | Multi-stage Review Gates (`Gate 0 -> Final Gate`), 100% AC coverage, doc backtracking, zero duplicate Xray IDs. |
| [figma-ui-to-testcase.md](./.agents/workflows/figma-ui-to-testcase.md) | Fetches Figma screens in auto-batches, groups state variants (Default, Error, Empty, Popup), and uploads UI test cases to Jira Xray. | Safe Area, Touch Target, Accessibility checks; cross-checked against Functional TCs to prevent duplication. |
| [api-to-postman-cloud.md](./.agents/workflows/api-to-postman-cloud.md) | Audits OpenAPI specs against business docs, writes API test cases, injects & lints `pm.test` scripts, and pushes to Postman Cloud. | 3-case standard (Status, Full Schema, Business Data), Auto-DDT (>=4 `422` cases), pre-sync JS linter. |
| [change-impact-cascade.md](./.agents/workflows/change-impact-cascade.md) | Traces direct & downstream module impact via `dependency-matrix.md` and applies diff-only updates across Docs, Analysis, and Test Cases. | Preserves existing `TC-ID` & Jira keys (`[ADD]` / `[MODIFY]` / `[DEPRECATE]`) and hands off to Impact-Based Regression. |

### 9 Modular QA Skills

| # | Skill | What It Does | Automation Script / CLI |
|---:|---|---|---|
| 1 | [requirement_ingestion](./.agents/skills/requirement_ingestion/SKILL.md) | Pulls raw specs from Google Docs/Slides & OpenAPI into concise module docs. | `fetch_gdoc.js`, `fetch_openapi.js` *(private)* |
| 2 | [requirement_analysis](./.agents/skills/requirement_analysis/SKILL.md) | Audits Functional, Figma UI, and API requirements into User Stories, UI inventories, and Q&A reports. | `fetch_figma.js` *(private)* |
| 3 | [testcases_generator](./.agents/skills/testcases_generator/SKILL.md) *(Open SKILL + Templates)* | Generates standardized Functional, UI, and API test cases in Jira Xray format. | — |
| 4 | [e2e_testcases_generator](./.agents/skills/e2e_testcases_generator/SKILL.md) | Builds 2-layer cross-module E2E suites (*Golden Paths* + *Mutation & Resilience*). | — |
| 5 | [xray_uploader](./.agents/skills/xray_uploader/SKILL.md) | Syncs test cases to Jira Xray Cloud folders while preserving existing Jira keys. | `xray-api-sync` CLI commands *(private)* |
| 6 | [postman_script_generator](./.agents/skills/postman_script_generator/SKILL.md) | Converts API test cases into 3-case `pm.test` scripts + JSON DDT datasets and lints before sync. | [`validate_postman_scripts.js`](./.agents/skills/postman_script_generator/scripts/validate_postman_scripts.js) *(included)*, `inject_postman_tests.js` *(private)* |
| 7 | [test_suite_manager](./.agents/skills/test_suite_manager/SKILL.md) | Selects & builds Smoke/Regression suites across all 4 layers, syncs Xray Test Sets/Plans, and runs Newman with **GO / NO-GO** delta reports. | `run_api_suite.js`, `sync_xray_suite.js` *(private)* |
| 8 | [change_impact_analyzer](./.agents/skills/change_impact_analyzer/SKILL.md) *(Full Open Showcase)* | Scans coupled modules from `dependency-matrix.md`, flags impacted `TC-ID`/Jira keys, and coordinates 3-tier diff updates. | [`scan_impact.js`](./.agents/skills/change_impact_analyzer/scripts/scan_impact.js) *(included)* |
| 9 | [jira_bug_logger](./.agents/skills/jira_bug_logger/SKILL.md) | Creates and updates standardized Bug and Improvement tickets directly via Jira Cloud REST API. | `create_jira_bug.js` *(private)* |

---

## 5. How to Run (Local Showcase)

**Prerequisites:** Node.js `18+` (zero external npm packages required for the included showcase scripts).

### 1. Run Deterministic Change Impact Scan
```bash
node .agents/skills/change_impact_analyzer/scripts/scan_impact.js   --project demo-shop-app   --modules billing   --keywords quota,pro
```

### 2. Run Postman Script Quality Linter
```bash
node .agents/skills/postman_script_generator/scripts/validate_postman_scripts.js   demo-shop-api.postman_collection.json
```

### 3. Inspect Sample Automated Reports
- Smoke Report (**GO**): [outputs/test-reports/api-report-smoke-demo.md](./outputs/test-reports/api-report-smoke-demo.md)
- Regression Report (**NO-GO** with root-cause tags & daily delta): [outputs/test-reports/api-report-regression-demo.md](./outputs/test-reports/api-report-regression-demo.md)

---

## 6. Results & Effectiveness (Sanitized Production Metrics)

Applied in live QA execution across **~15 product modules** over **~6 weeks** by 1 QA Lead + AI Agent:

### Scale & Coverage Breakdown
- **~2,000+ structured test cases** across 4 layers (Functional, Figma UI, API, and cross-module E2E).
  - *Breakdown note:* **~850+ Manual test cases** (Functional, UI, E2E) are synced across **30+ folders** in **Jira Xray Cloud** with **0 duplicate IDs**; **~1,100+ API test cases** live directly in **Postman/Newman** (expanding to **~1,600+ runtime assertions** during Regression via **10 DDT negative datasets**).
- **100% Smoke pass rate** (`< 2 min` runtime) and **40+ real backend defects** (`HTTP 500`, validation bypasses, error-envelope mismatches) surfaced during full Staging API Regression (`~20 min` unattended run with rate-limit delay).

### Measured Efficiency & Quality Control (Before vs. After)

| QA Activity | Manual / Ad-Hoc Chatbot (Before) | With AI-Assisted QA Workflow Kit (After) |
|---|---|---|
| **End-to-End Throughput** | Multi-sprint manual effort across layers; uneven depth between modules. | Covered **~15 modules** (all 4 layers + API automation) in **~6 weeks** (~2–3 modules/week). |
| **API Smoke & Regression** | Manual spot-checks; hard to diff failures across builds. | **`< 2 min`** Smoke (`100%` pass) & **`~20 min`** full **~1,600+ assertion** Regression with daily delta & **GO / NO-GO** verdict. |
| **Change Impact Tracing** | Manual doc/sheet lookup; coupled downstream modules easily missed. | **`< 2 sec`** deterministic scan via `scan_impact.js` + `dependency-matrix.md`. |
| **Catching AI Mistakes** | Chatbot hallucinations, one-liner scripts, and duplicate TCs slip into Jira/Postman. | **Linter (`validate_postman_scripts.js`)** blocks JS syntax/format/naming errors pre-sync; **UI workflow** strips duplicates vs. Functional; **Review Gates** catch `Out-of-scope` leakage before promotion. |

---

## 7. Limitations & Lessons Learned

Being transparent about what **does not** work well with AI yet is critical for reliable QA:

- **Visual & Micro-Interaction Blind Spots:** Static Figma frame analysis catches layout, Safe Area, Touch Target, and state variants well, but **cannot verify animations, gesture physics, keyboard lag, or real-device rendering quirks** — those remain manual QA checks.
- **Garbage-In, Garbage-Out on API Contracts:** API test generation is only as accurate as the OpenAPI spec; outdated Swagger docs cause false-positive failures ("Contract Drift") that still require human triage against backend engineers.
- **Not Everything Should Be Automated in Newman:** Multi-user RBAC/IDOR race conditions, non-reproducible rate limits (`429`), binary file uploads, and environment feature flags are intentionally isolated into `Special (Manual)` folders rather than forcing brittle automation.
- **Review Gates Are Non-Negotiable:** Skipping human review on early trials led to over-engineered negative cases and occasional scope creep from `Next Plan` slides. Keeping mandatory Review Gates slowed initial generation slightly but eliminated rework downstream.

---

## Tech Stack
`AI Agent Workflows & Skills` · `Node.js` · `Postman / Newman` · `Jira Cloud REST API` · `Xray Cloud` · `Figma API / MCP` · `OpenAPI / Swagger` · `Google Docs / Slides API`
