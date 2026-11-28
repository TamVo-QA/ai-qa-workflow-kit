# Functional / UI Test Cases - [Module Name]

> **Input Specification:** `outputs/requirement-analysis/[module]/[user-stories.md | ui-elements.md]`  
> **Format Standard:** Jira Xray CSV Importer (10 Columns)

---

## Unit [N]: `[US-XXX] [Unit Title]`

### Technical Test Design Breakdown

| Screen / View | Logic Pattern | Target Fields / Elements | Testing Techniques | Traceability |
| :--- | :--- | :--- | :--- | :--- |
| **[Screen Name]** | • `[Pattern 1]`<br>• `[Pattern 2]` | • `[Element / Field 1]`<br>• `[Element / Field 2]` | • **Step 1 (Unfilled)**: `[Default / Disabled state]`<br>• **Step 2 (Format/Limit)**: `[EP / BVA rules]`<br>• **Step 3 (Submit)**: `[Branch & Full-Flow]` | `SCR-XXX`<br>`[AC-XXX-01]`<br>`[BR-XXX-01]` |

### Test Cases Table (Unit [N])

| Test ID | Test Type | Summary | Component | Priority | Preconditions | Action | Data | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TC-[FUNC\|UI]-[MOD]-[NNN]` | Manual | `Verify [specific expected outcome] when [specific condition] on [Screen Name]` | `[Component]` | `[Highest \| High \| Medium \| Low]` | `[User role, data state, starting screen]` | `1. [Step 1]`<br>`2. [Step 2]` | `1. [Data 1 or N/A]`<br>`2. [Data 2]` | `1. [Outcome 1].`<br>`2. [Outcome 2]. (AC-XXX-01, BR-XXX-01)` | `[Draft \| Approved]` |
