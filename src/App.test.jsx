import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('thêm việc mới và cập nhật bộ đếm', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByText('Mua sữa')).toBeInTheDocument()
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  })

  it('hiện thông báo lỗi và không thêm khi tên chỉ có khoảng trắng', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), '   ')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
  })

  it('hiện thông báo lỗi khi tên vượt quá 100 ký tự', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'x'.repeat(101))
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
  })

  it('đánh dấu hoàn thành và lọc theo Chưa xong / Đã xong / Tất cả', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Việc 1')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    await user.type(screen.getByLabelText('Tên công việc'), 'Việc 2')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    await user.click(screen.getByRole('checkbox', { name: 'Việc 1' }))
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
    expect(screen.queryByText('Việc 1')).not.toBeInTheDocument()
    expect(screen.getByText('Việc 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Đã xong' }))
    expect(screen.getByText('Việc 1')).toBeInTheDocument()
    expect(screen.queryByText('Việc 2')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tất cả' }))
    expect(screen.getByText('Việc 1')).toBeInTheDocument()
    expect(screen.getByText('Việc 2')).toBeInTheDocument()
  })

  it('xóa công việc và cập nhật lại bộ đếm', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Đi siêu thị')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Xóa' }))
    expect(screen.queryByText('Đi siêu thị')).not.toBeInTheDocument()
    expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
  })

  it('xóa toàn bộ các việc đã hoàn thành bằng nút Dọn việc hoàn thành', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('Tên công việc'), 'Việc xong')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))
    await user.type(screen.getByLabelText('Tên công việc'), 'Việc chưa xong')
    await user.click(screen.getByRole('button', { name: 'Thêm' }))

    await user.click(screen.getByRole('checkbox', { name: 'Việc xong' }))
    await user.click(
      screen.getByRole('button', { name: 'Dọn việc hoàn thành' })
    )

    expect(screen.queryByText('Việc xong')).not.toBeInTheDocument()
    expect(screen.getByText('Việc chưa xong')).toBeInTheDocument()
    expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
  })
})
