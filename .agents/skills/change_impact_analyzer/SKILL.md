---
name: change_impact_analyzer
description: Traces direct & downstream module impact via `dependency-matrix.md`, scans affected `TC-ID`/Jira keys deterministically, and coordinates diff-only 3-tier updates preserving all existing IDs.
---

# Change Impact Analyzer & 3-Tier Cascade Sync (Showcase Overview)

## 1. Role & Scope
Traces direct & downstream module impact via `dependency-matrix.md`, scans affected `TC-ID`/Jira keys deterministically, and coordinates diff-only 3-tier updates preserving all existing IDs.

## 2. Inputs & Outputs
- **Inputs:** Change Request / Jira ticket, `dependency-matrix.md`, `docs/`, `outputs/`
- **Outputs:** Impact Report draft + diff-only updates (`[ADD]` / `[MODIFY]` / `[DEPRECATE]`) + Regression handoff

## 3. Structure
- `references/` — Domain-specific QA checklists, patterns, and validation rules *(kept private; available for live walkthrough during interviews)*.
- `assets/` — Standardized Markdown/JSON templates *(kept private; available for live walkthrough during interviews)*.
- `scripts/` — Runnable showcase script (`scan_impact.js`) included.
