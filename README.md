# Todo App — Thực hành CI/CD với GitHub Actions & Vercel

Ứng dụng quản lý công việc (Todo) xây dựng bằng **Vite + React**, lưu trữ dữ liệu trên `localStorage` và đi kèm 3 mức kiểm thử tự động:

- **Unit test**: Vitest (`src/lib/todo.test.js`)
- **Integration / UI test**: Vitest + React Testing Library (`src/App.test.jsx`)
- **E2E test**: Playwright (`e2e/todo.spec.js`)

## Các lệnh thường dùng

```bash
npm install
npm run dev       # Chạy môi trường phát triển
npm run build     # Build bản production vào thư mục dist/
npm test          # Chạy unit test và integration test
npm run test:e2e  # Chạy E2E test bằng Playwright (Chromium)
```
