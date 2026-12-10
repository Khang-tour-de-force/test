import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import * as analytics from './lib/analytics'
import App from './App'

describe('Firebase Analytics tracking events', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('gửi đủ 5 sự kiện Analytics hợp lệ mà không gửi nội dung công việc', async () => {
    const trackSpy = vi.spyOn(analytics, 'track')
    const user = userEvent.setup()
    render(<App />)

    // 1. task_invalid (empty)
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(trackSpy).toHaveBeenCalledWith('task_invalid', { reason: 'empty' })

    // 2. task_invalid (too_long)
    await user.type(screen.getByLabelText('Tên công việc'), 'a'.repeat(101))
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(trackSpy).toHaveBeenCalledWith('task_invalid', {
      reason: 'too_long',
    })

    // 3. add_task (chỉ gửi title_length, không gửi nội dung)
    await user.clear(screen.getByLabelText('Tên công việc'))
    await user.type(screen.getByLabelText('Tên công việc'), 'Học Firebase')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(trackSpy).toHaveBeenCalledWith('add_task', { title_length: 12 })

    // 4. complete_task
    await user.click(screen.getByRole('checkbox', { name: 'Học Firebase' }))
    expect(trackSpy).toHaveBeenCalledWith('complete_task')

    // 5. change_filter
    await user.click(screen.getByRole('button', { name: 'Đã xong' }))
    expect(trackSpy).toHaveBeenCalledWith('change_filter', { filter: 'done' })

    // 6. delete_task
    await user.click(screen.getByRole('button', { name: 'Xóa' }))
    expect(trackSpy).toHaveBeenCalledWith('delete_task', { was_done: true })
  })
})
