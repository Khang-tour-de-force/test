# BÁO CÁO THỰC HÀNH: CI/CD VỚI GITHUB ACTIONS, VERCEL VÀ GIÁM SÁT ỨNG DỤNG

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Cao Hoàng Khang
- **Mã số sinh viên:** 24520752
- **Link repository GitHub:** https://github.com/Khang-tour-de-force/test
- **Link website Production (Vercel):** https://test-orpin-eight-13.vercel.app
- **Phạm vi thực hiện:** Hoàn thành đầy đủ **Phần bắt buộc (Phần 1–4)** và **Phần mở rộng B (Firebase Analytics)** trên gói Spark miễn phí *(không thực hiện Phần mở rộng A do Firebase Crashlytics cho Web yêu cầu gói trả phí Blaze)*.

---

## Phần 1: Xây dựng website đơn giản kèm 3 mức test

### Số lượng test từng mức

| Mức test | Thư mục / File | Số lượng test (Phần 1 → Hiện tại) | Nội dung kiểm tra |
| --- | --- | --- | --- |
| Unit test | `src/lib/todo.test.js` | 10 → **11** | Các hàm thuần trong `todo.js` (gồm giá trị biên 0, khoảng trắng, 1, 100, 101 ký tự; `toggleTask`, `removeTask`, `filterTasks`, `countRemaining`, `clearCompleted`, `loadTasks`) |
| Giao diện (Integration) | `src/App.test.jsx`, `src/analytics.test.jsx` | 5 → **7** | Render `App`, thêm việc & cập nhật bộ đếm, báo lỗi khi tên rỗng/quá 100 ký tự, hoàn thành & lọc, xóa việc, dọn việc hoàn thành; kiểm tra 5 sự kiện Analytics không gửi nội dung công việc |
| E2E | `e2e/*.spec.js` | 3 → **5** | Trình duyệt thật Chromium: thêm → hoàn thành → lọc (`todo.spec.js`), tải lại trang vẫn còn dữ liệu `localStorage`, báo lỗi & xóa việc, kiểm tra `aria-pressed` nút lọc (`ui.spec.js`), kiểm tra tiêu đề trang (`title.spec.js`) |

### Ảnh chụp kết quả chạy test trên máy

- Kết quả chạy `npm test`:

  ![Kết quả npm test](./images/phan1-npm-test.png)

- Kết quả chạy `npm run test:e2e`:

  ![Kết quả npm run test:e2e](./images/phan1-e2e-test.png)

---

## Phần 2: GitHub Actions chạy test tự động

- Ảnh chụp workflow chạy xanh cả 2 job (`unit-and-build` và `e2e`):

  ![Workflow xanh](./images/phan2-workflow-xanh.png)

- Ảnh chụp Pull Request nhánh `thu-loi` ([#1](https://github.com/Khang-tour-de-force/test/pull/1)) bị CI báo đỏ kèm dòng log chỉ ra test sai (`src/App.test.jsx:19:19`):

  ![PR CI báo đỏ kèm log](./images/phan2-pr-do-log.png)

---

## Phần 3: Pull Request, bảo vệ nhánh `main` và Merge

### 1. Cấu hình bảo vệ nhánh `main`

- Đã bật: yêu cầu Pull Request trước khi merge (0 người duyệt bắt buộc), yêu cầu status check bắt buộc (`unit-and-build` và `e2e`), yêu cầu nhánh phải cập nhật với `main` trước khi merge, và không cho phép bỏ qua quy tắc (`Do not allow bypassing the above settings`).

![Cấu hình bảo vệ nhánh main](./images/phan3-branch-protection.png)

### 2. Thông báo GitHub trả về khi thử push thẳng lên `main`

```text
remote: error: GH006: Protected branch update failed for refs/heads/main.
remote:
remote: - Changes must be made through a pull request.
remote:
remote: - 2 of 2 required status checks are expected.
To https://github.com/Khang-tour-de-force/test.git
 ! [remote rejected] main -> main (protected branch hook declined)
error: failed to push some refs to 'https://github.com/Khang-tour-de-force/test.git'
```

### 3. Nút Merge bị khóa khi CI báo đỏ

![Nút Merge bị khóa khi CI đỏ](./images/phan3-merge-bi-khoa.jpg)

### 4. Danh sách Pull Request đã merge (vượt mức tối thiểu 3 PR)

1. **PR #2** (`feature/xoa-viec-da-xong`): Thêm chức năng dọn việc hoàn thành (`clearCompleted`) kèm unit test và integration test — https://github.com/Khang-tour-de-force/test/pull/2
2. **PR #3** (`feature/cai-thien-giao-dien`): Cải thiện giao diện responsive và bổ sung E2E test kiểm tra trạng thái `aria-pressed` của bộ lọc — https://github.com/Khang-tour-de-force/test/pull/3
3. **PR #4** (`feature/doi-tieu-de`): Cập nhật tiêu đề trang (`Quản lý công việc — Todo App`) và bổ sung E2E test tiêu đề — https://github.com/Khang-tour-de-force/test/pull/4
4. **PR #5** (`docs/bao-cao`): Nộp báo cáo và ảnh chụp Phần 1–4 — https://github.com/Khang-tour-de-force/test/pull/5
5. **PR #6** (`feature/firebase-analytics`): Tích hợp Firebase Analytics (Phần mở rộng B) theo dõi 5 sự kiện hành vi người dùng kèm test kiểm chứng — https://github.com/Khang-tour-de-force/test/pull/6
6. **PR #7** (`fix/analytics-debug-mode`): Hỗ trợ tham số `?debug_mode=1` gửi sự kiện trực tiếp lên Firebase DebugView — https://github.com/Khang-tour-de-force/test/pull/7

---

## Phần 4: Deploy lên Vercel

- **Link bản Preview (từ PR #4 `feature/doi-tieu-de`):** https://test-git-feature-doi-tieu-de-acme-af89.vercel.app
- **Link bản Production:** https://test-orpin-eight-13.vercel.app
- **Thời gian đo được từ lúc bấm Merge PR #4 đến lúc bản Production cập nhật tiêu đề mới:** khoảng **7 giây**

---

## Phần mở rộng B: Firebase Analytics quan sát hành vi người dùng

### 1. Cài đặt sự kiện theo dõi

Ứng dụng tích hợp Firebase Analytics qua `src/lib/firebase.js` và `src/lib/analytics.js`, cấu hình 7 biến môi trường `VITE_FIREBASE_*` trên Vercel (không commit secret vào Git; trên GitHub Actions không có biến môi trường nên tự động bỏ qua).

5 sự kiện tối thiểu được gắn tại `src/App.jsx` (chỉ gửi con số và mã phân loại, **không gửi nội dung công việc hay thông tin cá nhân**):

| Sự kiện | Gọi khi | Tham số gửi lên |
| --- | --- | --- |
| `add_task` | Thêm công việc thành công | `title_length` (số ký tự) |
| `task_invalid` | Nhập tên công việc sai quy tắc | `reason` (`empty` hoặc `too_long`) |
| `complete_task` | Đánh dấu hoàn thành công việc | — |
| `delete_task` | Xóa công việc | `was_done` (`true` / `false`) |
| `change_filter` | Đổi bộ lọc hiển thị | `filter` (`all`, `active`, `done`) |

### 2. Ảnh chụp Firebase Analytics DebugView

![Firebase Analytics DebugView](./images/morong-b-debugview.jpg)

### 3. Bảng số liệu thật thu được

> **Ghi chú minh bạch về dữ liệu:** Tại thời điểm lập báo cáo ngay sau khi triển khai, dữ liệu thực tế mới được ghi nhận từ **1 người dùng** kiểm thử trực tiếp trên bản Production (chưa đủ 5 người dùng và chưa qua 24 giờ để báo cáo Events tổng hợp cập nhật). Dưới đây là toàn bộ số liệu thật ghi nhận trong 30 phút gần nhất trên **Firebase DebugView** (tổng **11 sự kiện**):

| Sự kiện | Số lần ghi nhận (thật) | Ghi chú |
| --- | --- | --- |
| `add_task` | 3 | Thêm mới 3 công việc hợp lệ |
| `complete_task` | 4 | Đánh dấu hoàn thành 4 lần |
| `delete_task` | 4 | Xóa công việc 4 lần liên tiếp |
| `change_filter` | 0 | Chưa phát sinh trong phiên kiểm thử này |
| `task_invalid` | 0 | Chưa phát sinh lỗi nhập liệu trong phiên kiểm thử này |
| **Tổng cộng** | **11** | Ghi nhận từ **1 người dùng** trên `test-orpin-eight-13.vercel.app` |

### 4. Ba nhận xét từ số liệu thật và ba đề xuất cải tiến

1. **Nhận xét 1 (Tỉ lệ `complete_task` / `add_task` = 4 / 3 ≈ 133%):** Số lần đánh dấu hoàn thành cao hơn số công việc thêm mới trong cùng phiên, cho thấy người dùng có thể đã hoàn thành công việc được lưu từ phiên trước trong `localStorage` hoặc thực hiện bỏ tick rồi tick lại cùng một công việc.
   - **Đề xuất 1:** Bổ sung theo dõi thao tác bỏ đánh dấu hoàn thành (ví dụ sự kiện `uncomplete_task` hoặc tham số `done: true/false`) để đo chính xác tỉ lệ hoàn thành thực tế của từng công việc.
2. **Nhận xét 2 (Số lần `delete_task` = 4 lần liên tiếp trong vòng 1 giây, từ `10:40:42` đến `10:40:43`):** Người dùng có xu hướng bấm nút `"Xóa"` từng công việc một liên tục sau khi đã hoàn thành, thay vì sử dụng nút dọn hàng loạt `"Dọn việc hoàn thành"`.
   - **Đề xuất 2:** Làm nổi bật hơn nút `"Dọn việc hoàn thành"` kèm bộ đếm số việc đã xong (ví dụ `"Dọn việc hoàn thành (4)"`) và bổ sung nút hoàn tác (Undo) ngắn sau khi xóa để cải thiện trải nghiệm và tránh xóa nhầm.
3. **Nhận xét 3 (`change_filter` = 0 và `task_invalid` = 0 trong phiên kiểm thử ngắn):** Khi số lượng công việc còn ít (3–4 việc), người dùng ít có nhu cầu chuyển đổi bộ lọc và không gặp lỗi nhập liệu.
   - **Đề xuất 3:** Hiển thị trực tiếp số lượng công việc trên từng nút lọc (ví dụ `"Chưa xong (2)"`, `"Đã xong (1)"`) để khuyến khích người dùng khai thác bộ lọc khi danh sách dài hơn, đồng thời tiếp tục mời thêm ít nhất 4 người dùng khác trải nghiệm trong ngày tiếp theo để thu thập mẫu dữ liệu lớn hơn cho các sự kiện lọc và nhập liệu sai.
