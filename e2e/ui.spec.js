import { expect, test } from '@playwright/test'

test('nút bộ lọc cập nhật đúng trạng thái aria-pressed khi chuyển đổi', async ({
  page,
}) => {
  await page.goto('/')

  const allBtn = page.getByRole('button', { name: 'Tất cả' })
  const activeBtn = page.getByRole('button', { name: 'Chưa xong' })
  const doneBtn = page.getByRole('button', { name: 'Đã xong' })

  await expect(allBtn).toHaveAttribute('aria-pressed', 'true')
  await expect(activeBtn).toHaveAttribute('aria-pressed', 'false')

  await activeBtn.click()
  await expect(activeBtn).toHaveAttribute('aria-pressed', 'true')
  await expect(allBtn).toHaveAttribute('aria-pressed', 'false')

  await doneBtn.click()
  await expect(doneBtn).toHaveAttribute('aria-pressed', 'true')
  await expect(activeBtn).toHaveAttribute('aria-pressed', 'false')
})
