import { expect, test } from '@playwright/test'

test('thêm, đánh dấu hoàn thành và lọc công việc', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: 'Thêm' }).click()

  await page.getByLabel('Tên công việc').fill('Ôn tập vấn đáp')
  await page.getByRole('button', { name: 'Thêm' }).click()

  await expect(page.getByText('Còn 2 việc')).toBeVisible()

  await page.getByRole('checkbox', { name: 'Nộp báo cáo' }).check()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()

  await page.getByRole('button', { name: 'Đã xong' }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Ôn tập vấn đáp')).toBeHidden()

  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByText('Ôn tập vấn đáp')).toBeVisible()
  await expect(page.getByText('Nộp báo cáo')).toBeHidden()

  await page.getByRole('button', { name: 'Tất cả' }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await expect(page.getByText('Ôn tập vấn đáp')).toBeVisible()
})

test('tải lại trang vẫn còn danh sách đã lưu trong localStorage', async ({
  page,
}) => {
  await page.goto('/')

  await page.getByLabel('Tên công việc').fill('Kiểm tra lưu trữ')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByText('Kiểm tra lưu trữ')).toBeVisible()

  await page.reload()
  await expect(page.getByText('Kiểm tra lưu trữ')).toBeVisible()
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('báo lỗi khi nhập rỗng và xóa được công việc', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByRole('alert')).toBeVisible()

  await page.getByLabel('Tên công việc').fill('Việc tạm')
  await page.getByRole('button', { name: 'Thêm' }).click()
  await expect(page.getByText('Việc tạm')).toBeVisible()

  await page.getByRole('button', { name: 'Xóa' }).click()
  await expect(page.getByText('Việc tạm')).toBeHidden()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
})
