import { describe, it, expect, beforeEach } from 'vitest'
import {
  clearCompleted,
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  toggleTask,
} from './todo'

describe('createTask', () => {
  it('từ chối chuỗi rỗng (0 ký tự)', () => {
    expect(() => createTask('')).toThrow()
  })

  it('từ chối tên chỉ có khoảng trắng', () => {
    expect(() => createTask('   ')).toThrow()
  })

  it('chấp nhận tên đúng 1 ký tự và cắt khoảng trắng hai đầu', () => {
    const task = createTask('  a  ')
    expect(task.title).toBe('a')
    expect(task.title).toHaveLength(1)
    expect(task.done).toBe(false)
    expect(task.id).toBeTruthy()
  })

  it('chấp nhận tên đúng 100 ký tự', () => {
    const task = createTask('a'.repeat(100))
    expect(task.title).toHaveLength(100)
  })

  it('từ chối tên 101 ký tự', () => {
    expect(() => createTask('a'.repeat(101))).toThrow()
  })
})

describe('các hàm xử lý danh sách công việc', () => {
  const sampleTasks = [
    { id: '1', title: 'Học Git', done: false },
    { id: '2', title: 'Viết test', done: true },
    { id: '3', title: 'Deploy Vercel', done: false },
  ]

  it('toggleTask đảo trạng thái hoàn thành mà không sửa mảng gốc', () => {
    const updated = toggleTask(sampleTasks, '1')
    expect(updated[0].done).toBe(true)
    expect(sampleTasks[0].done).toBe(false)
  })

  it('removeTask xóa đúng công việc theo id', () => {
    const updated = removeTask(sampleTasks, '2')
    expect(updated).toHaveLength(2)
    expect(updated.find((t) => t.id === '2')).toBeUndefined()
  })

  it('filterTasks lọc đúng theo all, active và done', () => {
    expect(filterTasks(sampleTasks, 'all')).toHaveLength(3)
    expect(filterTasks(sampleTasks, 'active')).toHaveLength(2)
    expect(filterTasks(sampleTasks, 'done')).toHaveLength(1)
  })

  it('countRemaining đếm chính xác số việc chưa hoàn thành', () => {
    expect(countRemaining(sampleTasks)).toBe(2)
  })

  it('clearCompleted chỉ giữ lại các việc chưa hoàn thành', () => {
    const activeOnly = clearCompleted(sampleTasks)
    expect(activeOnly).toHaveLength(2)
    expect(activeOnly.every((t) => !t.done)).toBe(true)
  })
})

describe('loadTasks', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('đọc danh sách từ localStorage với khóa todos', () => {
    expect(loadTasks()).toEqual([])
    const saved = [{ id: '1', title: 'Mua sữa', done: false }]
    localStorage.setItem('todos', JSON.stringify(saved))
    expect(loadTasks()).toEqual(saved)
  })
})
