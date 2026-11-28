# Báo Cáo Phân Tích Tác Động (Change Impact Assessment)

> **Dự án:** `<project>`  
> **Ngày phân tích:** `<YYYY-MM-DD>`  
> **Nguồn thay đổi:** `<Jira Ticket / Change Request / PR / Mô tả yêu cầu>`  
> **Mức độ rủi ro:** `<Low | Medium | High | Critical>`  
> **Chế độ dự kiến:** `<analyze | cascade>`

---

## 1. Tóm Tắt Thay Đổi (Change Summary)
- **Trước thay đổi (As-Is):** `<Mô tả ngắn quy tắc / API / UI hiện tại>`
- **Sau thay đổi (To-Be):** `<Mô tả ngắn quy tắc / API / UI mới>`
- **Lý do / Phạm vi loại trừ:** `<Out-of-scope nếu có>`

---

## 2. Ma Trận Module Bị Ảnh Hưởng (Từ `dependency-matrix.md`)

| Module | Loại tác động | Khóa / Dữ liệu liên kết | Cần cập nhật tài liệu / TC? | Ghi chú |
|---|---|---|---|---|
| `<Module chính>` | `Direct` | `<Keys / Screens / Endpoints>` | `Yes` | `<Chi tiết>` |
| `<Module liên đới>` | `Downstream` | `<Shared keys>` | `Yes / Monitor Only` | `<Chi tiết>` |

---

## 3. Kế Hoạch Cập Nhật 3 Tầng (Diff Plan)

### Tầng 1: Tài Liệu Gốc (`docs/<project>/`)
- `[MODIFY]` `<file path>` — `<Tóm tắt điểm sửa>`

### Tầng 2: Phân Tích Yêu Cầu (`outputs/requirement-analysis/`)
- `[MODIFY]` `<file path>` — `<User Story / AC / UI Element / API Analysis bị ảnh hưởng>`

### Tầng 3: Bảng Diff Test Cases (`outputs/test-cases/`)

| Action | Layer | TC-ID | Jira Key | File | Nội dung thay đổi dự kiến |
|---|---|---|---|---|---|
| `[MODIFY]` | `Functional / UI / API / E2E` | `<Existing TC-ID>` | `<PV-xxx or N/A>` | `<file path>` | `<Sửa bước / expected result nào>` |
| `[ADD]` | `Functional / UI / API / E2E` | `<Next TC-ID>` | `New` | `<file path>` | `<Kịch bản mới cần bổ sung>` |
| `[DEPRECATE]` | `Functional / UI / API / E2E` | `<Existing TC-ID>` | `<PV-xxx or N/A>` | `<file path>` | `<Lý do lỗi thời>` |

---

## 4. Phạm Vi Regression Đề Xuất (Handoff sang `test_suite_manager`)
- **Functional:** `<Danh sách module & mức Priority P1/P2>`
- **UI:** `<Màn hình bị sửa (P1)>`
- **E2E:** `<Các kịch bản E2E liên quan>`
- **API / Postman:** `<Module API / DDT cần cập nhật script & chạy Newman>`

---

## 5. Xác Nhận Từ QA Lead (`🛑 Review Gate`)
- [ ] Đồng ý với phạm vi module trực tiếp & downstream.
- [ ] Đồng ý với danh sách `[ADD] / [MODIFY] / [DEPRECATE]` ở trên để chạy đồng bộ 3 tầng (`cascade`).
