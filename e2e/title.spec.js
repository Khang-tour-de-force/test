import { expect, test } from '@playwright/test'

test('hiển thị đúng tiêu đề trang mới', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Quản lý công việc — Todo App')
  await expect(
    page.getByRole('heading', { name: 'Quản lý công việc — Todo App' })
  ).toBeVisible()
})
