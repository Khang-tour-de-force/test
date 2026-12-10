# BÁO CÁO THỰC HÀNH: CI/CD VỚI GITHUB ACTIONS VÀ VERCEL

## Thông tin sinh viên

- **Họ và tên:** <Điền họ tên của bạn>
- **Mã số sinh viên:** <Điền MSSV của bạn>
- **Link repository GitHub:** https://github.com/Khang-tour-de-force/test
- **Link website Production (Vercel):** <Điền link https://....vercel.app sau Phần 4>

---

## Phần 1: Xây dựng website đơn giản kèm 3 mức test

### Số lượng test từng mức

| Mức test | Thư mục / File | Số lượng test | Nội dung kiểm tra |
| --- | --- | --- | --- |
| Unit test | `src/lib/todo.test.js` | 10 | Các hàm thuần trong `todo.js` (gồm giá trị biên 0, khoảng trắng, 1, 100, 101 ký tự; `toggleTask`, `removeTask`, `filterTasks`, `countRemaining`, `loadTasks`) |
| Giao diện (Integration) | `src/App.test.jsx` | 5 | Render `App`, thêm việc & cập nhật bộ đếm, kiểm tra báo lỗi khi tên rỗng/quá 100 ký tự, hoàn thành & lọc, xóa việc |
| E2E | `e2e/todo.spec.js` | 3 | Trình duyệt thật Chromium: thêm → hoàn thành → lọc; tải lại trang giữ dữ liệu `localStorage`; báo lỗi & xóa việc |

### Ảnh chụp kết quả chạy test trên máy

- Kết quả chạy `npm test`:

  ![Kết quả npm test](./images/phan1-npm-test.png)

- Kết quả chạy `npm run test:e2e`:

  ![Kết quả npm run test:e2e](./images/phan1-e2e-test.png)

---

## Phần 2: GitHub Actions chạy test tự động

- Ảnh chụp workflow chạy xanh cả 2 job (`unit-and-build` và `e2e`):

  ![Workflow xanh](./images/phan2-workflow-xanh.png)

- Ảnh chụp Pull Request nhánh `thu-loi` bị CI báo đỏ kèm dòng log chỉ ra test sai:

  ![PR CI báo đỏ](./images/phan2-pr-do-log.png)

---

## Phần 3: Pull Request, bảo vệ nhánh `main` và Merge

### 1. Cấu hình bảo vệ nhánh `main`

![Cấu hình bảo vệ nhánh main](./images/phan3-branch-protection.png)

### 2. Thông báo khi thử push thẳng lên `main`

```text
<Dán nguyên văn thông báo lỗi GitHub trả về khi chạy git push origin main>
```

### 3. Nút Merge bị khóa khi CI đỏ

![Nút Merge bị khóa khi CI đỏ](./images/phan3-merge-bi-khoa.png)

### 4. Danh sách Pull Request đã merge (tối thiểu 3 PR)

1. **PR #1** — `feature/xoa-viec-da-xong`: Thêm nút "Xóa việc đã xong" kèm unit test và integration test — Link: `<Dán link PR #1>`
2. **PR #2** — `feature/cai-thien-giao-dien`: Cải thiện giao diện responsive và bổ sung E2E test kiểm tra trạng thái nút lọc — Link: `<Dán link PR #2>`
3. **PR #3** — `feature/doi-tieu-de`: Cập nhật tiêu đề trang để kiểm nghiệm Vercel Preview và Production — Link: `<Dán link PR #3>`

---

## Phần 4: Deploy lên Vercel

- **Link bản Preview (từ PR đổi tiêu đề):** `<Dán link https://...-git-feature-doi-tieu-de-....vercel.app>`
- **Link bản Production:** `<Dán link https://....vercel.app>`
- **Thời gian đo được từ lúc bấm Merge đến lúc bản Production cập nhật tiêu đề mới:** `<Điền thời gian thật bạn đo được, ví dụ: 38 giây>`
