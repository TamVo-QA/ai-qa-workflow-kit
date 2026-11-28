---
description: End-to-end QA workflow from module docs to approved test cases (Scope Gate → Requirement Analysis → Test Case Generation → Handoff)
---

# Workflow: Requirement Analysis → Test Cases

> **Rule**: High-level orchestration only. Before running Step 2 or Step 3, you **MUST** read the target `SKILL.md` (and its `references/` + `assets/`) in full for detailed rules and templates.

## Step 1: Scope Check (`🛑 Gate 0`)
1. Read `docs/[Product]/[Module]/` + check related modules in `outputs/` for consistency. No README = STOP, suggest `requirement_ingestion`.
2. Summarize the spec in Vietnamese (`In-scope`, `Out-of-scope`, `Personas/RBAC`, `Variants`, `Cross-screen state`).
3. 🛑 **Gate 0**: Wait for user confirmation. If `docs/` differs from reality → get confirmation → update `docs/` & sync `AGENTS.md`.

## Step 2: Requirement Analysis (`🛑 Gate 1` & `🛑 Gate 2`)
1. **MUST read** `.agents/skills/requirement_analysis/SKILL.md` in full (plus its `references/` and `assets/`).
2. Execute all stages and stop at 🛑 **Gate 1** (QnA) and 🛑 **Gate 2** (Spec drafts) → promote to `outputs/requirement-analysis/[module]/`.

## Step 3: Test Case Generation (`🛑 Gate 3.x` & `🛑 Final Gate`)
1. **MUST read** `.agents/skills/testcases_generator/SKILL.md` in full (plus its `references/` and `assets/`).
2. Execute one Unit at a time (🛑 **Gate 3.x** per unit) → run Final Audit (100% AC/BR coverage + deduplication) → 🛑 **Final Gate** → promote to `outputs/test-cases/[module]/[type]/`.
3. **Backtracking**: If any review alters a requirement or UI label, sync back to `docs/` and `outputs/requirement-analysis/`.

## Step 4: Optional Handoff
Ask whether to proceed with `xray_uploader` (Functional/UI) or `postman_script_generator` (API).
