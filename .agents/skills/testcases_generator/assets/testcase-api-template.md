# API Test Case Template

> Standard project format for documenting RESTful API test cases. The Response cell maps 1-to-1 to Postman `pm.test` scripts.

---

## 1. Naming Conventions

- **No.**: `API_[FEATURE]_[NN]` (e.g., `API_AUTH_01`, `API_USER_02`).
- **Test case name**: short, action-oriented, Sentence case (e.g., `Return 400 when missing required password`).

---

## 2. API Test Case Table Format (Standard 5-Column Matrix)

| No. | Test case name | Description | Request | Response |
|---|---|---|---|---|
| `[API_FEATURE_NN]` | `[Test case name]` | `[Test objective & Preconditions]`<br>**Priority**: `[P1-P4]` | **URL**: `[URL]`<br>**Method**: `[METHOD]`<br>**Headers**: `[Headers]`<br>**Params**: `[Query / Path Params or N/A]`<br>**Body** (`json` / `urlencoded`): `[Payload or N/A]` | **Case 1 - Status**: `[Status code]`<br>**Headers**: `[Expected headers or N/A]`<br>**Case 2 - Schema**: `[required keys, nested keys as a.b]`<br>**Case 3 - Business data**:<br>- `[field] = [value]` (eql)<br>- `[field]` = `[string / number / boolean / object / array]` (add `\| null` if nullable)<br>- `[field]` is empty / `> 0` / ISO date<br>**Save**: `[env_var = field or N/A]`<br>**DB Check**: `[Required for POST/PUT/DELETE, otherwise N/A]` |

## 3. Response Cell → Postman Script Mapping

| Response line | Script |
|---|---|
| Case 1 - Status | `pm.response.to.have.status(n)` |
| Case 2 - Schema | `pm.expect(obj).to.haveOwnProperty('key')` |
| Case 3 - Business data | `.to.be.true` / `.to.eql(v)` / `.to.be.a('type')` / `.that.is.empty` |
| Save | `pm.environment.set('var', value)` |

- Case 2 lists keys only (including resolved nested `$ref` keys). Case 3 checks values and types only. Do not repeat.
- Error cases (401/403/429): Case 2 = `success`, `error`; Case 3 = `success = false`, `error.code`.
- Dynamic values (timestamps, IDs): assert by type, not by hardcoded value.
- **Strict Atomicity & Mandatory Checks**: 1 test case = 1 request / 1 condition (never merge 2 roles, 2 invalid inputs, or ghost vs cross-trip IDOR in one row). Include global SLA `Response Time < 2000ms` (Case 1), invalid param types, malformed JSON / wrong `Content-Type`, Unicode/Emoji & XSS/SQLi where applicable.
