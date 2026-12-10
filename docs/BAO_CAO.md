# BÁO CÁO THỰC HÀNH: CI/CD VỚI GITHUB ACTIONS VÀ VERCEL

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Cao Hoàng Khang
- **Mã số sinh viên:** 24520752
- **Link repository GitHub:** https://github.com/Khang-tour-de-force/test
- **Link website Production (Vercel):** https://test-orpin-eight-13.vercel.app

---

## Phần 1: Xây dựng website đơn giản kèm 3 mức test

### Số lượng test từng mức

| Mức test | Thư mục / File | Số lượng test (Phần 1 → Sau 3 PR) | Nội dung kiểm tra |
| --- | --- | --- | --- |
| Unit test | `src/lib/todo.test.js` | 10 → **11** | Các hàm thuần trong `todo.js` (gồm giá trị biên 0, khoảng trắng, 1, 100, 101 ký tự; `toggleTask`, `removeTask`, `filterTasks`, `countRemaining`, `clearCompleted`, `loadTasks`) |
| Giao diện (Integration) | `src/App.test.jsx` | 5 → **6** | Render `App`, thêm việc & cập nhật bộ đếm, báo lỗi khi tên rỗng/quá 100 ký tự, hoàn thành & lọc, xóa việc, dọn việc hoàn thành |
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

- Ảnh chụp Pull Request nhánh `thu-loi` ([#1](https://github.com/Khang-tour-de-force/test/pull/1)) bị CI báo đỏ kèm dòng log chỉ ra test sai:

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

### 4. Danh sách Pull Request đã merge (3 PR)

1. **PR #2** (`feature/xoa-viec-da-xong`): Thêm chức năng dọn việc hoàn thành (`clearCompleted`) kèm unit test và integration test — https://github.com/Khang-tour-de-force/test/pull/2
2. **PR #3** (`feature/cai-thien-giao-dien`): Cải thiện giao diện responsive và bổ sung E2E test kiểm tra trạng thái `aria-pressed` của bộ lọc — https://github.com/Khang-tour-de-force/test/pull/3
3. **PR #4** (`feature/doi-tieu-de`): Cập nhật tiêu đề trang (`Quản lý công việc — Todo App`) và bổ sung E2E test tiêu đề — https://github.com/Khang-tour-de-force/test/pull/4

---

## Phần 4: Deploy lên Vercel

- **Link bản Preview (từ PR #4 `feature/doi-tieu-de`):** https://test-git-feature-doi-tieu-de-acme-af89.vercel.app
- **Link bản Production:** https://test-orpin-eight-13.vercel.app
- **Thời gian đo được từ lúc bấm Merge PR #4 đến lúc bản Production cập nhật tiêu đề mới:** khoảng **7 giây**
