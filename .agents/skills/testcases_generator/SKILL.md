---
name: testcases_generator
description: Generate Functional, UI, and API test cases in Jira Xray format from analyzed module specifications.
---

# QA Test Design Master (Test Cases Generator)

## 1. Role
Act as a **Senior QA Engineer**. Turn module specifications from **Requirement Analysis** into high-coverage, non-redundant Functional, UI, and API test cases.

## 2. Input, References & Templates
Load the matching references (`references/`) and template (`assets/`) before generating. Always load `quality-control-rules.md` for every test type.

| Type | Unit | Input (`outputs/requirement-analysis/[Module]/`) | References (`references/`) | Template (`assets/`) | Output Path (`outputs/test-cases/[module]/`) |
|---|---|---|---|---|---|
| **Functional** | 1 User Story | `user-stories.md` | `testing-principles.md`, `logic-patterns.md`, `quality-control-rules.md` | `testcase-template.md` | `functional/[date]_[flow].md` |
| **UI & Visual** | 1 Screen | `ui-elements.md` | `ui-element-patterns.md`, `quality-control-rules.md` | `testcase-template.md` | `ui/[date]_[flow].md` |
| **API** | 1 Endpoint | `api-analysis.md` | `api-patterns.md`, `quality-control-rules.md` | `testcase-api-template.md` | `api/[date]_[flow].md` |

## 3. Workflow (One Unit at a Time)
1. **Check Input**: If `outputs/requirement-analysis/[Module]/` is missing $\rightarrow$ STOP, prompt `requirement_analysis`. Scan related `outputs/test-cases/` to avoid duplicates.
2. **Generate Unit Draft (`draft/draft_testcases_[module].md` — 100% Vietnamese)**:
   - **Step A (`Technical Test Design Breakdown`)**: Extract Unit's `SCR-xxx`, elements, and `AC/BR` $\rightarrow$ map against `logic-patterns.md` & `testing-principles.md` (Happy Path, Edge, Error, State) to fill all 5 columns.
   - **Step B (`Test Cases Table`)**: Convert every item in the Breakdown's `Testing Techniques` column into test cases following `quality-control-rules.md` & `assets/` template.
3. **Unit Review Gate**: STOP after each unit. Return only a clickable draft link in chat (no tables/summaries). Wait for user approval before the next unit.
4. **Final Audit & Promotion**: Append the `AC/BR` Coverage Matrix (`quality-control-rules.md`) to the draft, deduplicate, and renumber IDs $\rightarrow$ after Final Gate approval, promote to `Output Path` in **100% English**, verify output, and delete draft.
