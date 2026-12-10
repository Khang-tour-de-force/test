import { useEffect, useState } from 'react'
import { track } from './lib/analytics'
import {
  clearCompleted,
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  toggleTask,
} from './lib/todo'

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(tasks))
  }, [tasks])

  function handleSubmit(event) {
    event.preventDefault()
    try {
      const newTask = createTask(title)
      setTasks((prev) => [...prev, newTask])
      track('add_task', { title_length: newTask.title.length })
      setTitle('')
      setError('')
    } catch (err) {
      const trimmed = title.trim()
      const reason = trimmed.length === 0 ? 'empty' : 'too_long'
      track('task_invalid', { reason })
      setError(err.message)
    }
  }

  function handleToggle(id) {
    const target = tasks.find((task) => task.id === id)
    if (target && !target.done) {
      track('complete_task')
    }
    setTasks((prev) => toggleTask(prev, id))
  }

  function handleRemove(id) {
    const target = tasks.find((task) => task.id === id)
    if (target) {
      track('delete_task', { was_done: target.done })
    }
    setTasks((prev) => removeTask(prev, id))
  }

  function handleFilterChange(nextFilter) {
    setFilter(nextFilter)
    track('change_filter', { filter: nextFilter })
  }

  function handleClearCompleted() {
    setTasks((prev) => clearCompleted(prev))
  }

  const visibleTasks = filterTasks(tasks, filter)
  const remaining = countRemaining(tasks)
  const completedCount = tasks.length - remaining

  return (
    <main className="app-container">
      <div className="todo-card">
        <header className="todo-header">
          <h1>Quản lý công việc — Todo App</h1>
          <p className="counter">Còn {remaining} việc</p>
        </header>

        <form className="todo-form" onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="task-title">Tên công việc</label>
            <div className="input-row">
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Nhập tên công việc (1–100 ký tự)..."
              />
              <button type="submit" className="btn-primary">
                Thêm
              </button>
            </div>
          </div>
          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}
        </form>

        <div className="filter-bar" role="group" aria-label="Bộ lọc công việc">
          <button
            type="button"
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
            aria-pressed={filter === 'all'}
            onClick={() => handleFilterChange('all')}
          >
            Tất cả
          </button>
          <button
            type="button"
            className={filter === 'active' ? 'filter-btn active' : 'filter-btn'}
            aria-pressed={filter === 'active'}
            onClick={() => handleFilterChange('active')}
          >
            Chưa xong
          </button>
          <button
            type="button"
            className={filter === 'done' ? 'filter-btn active' : 'filter-btn'}
            aria-pressed={filter === 'done'}
            onClick={() => handleFilterChange('done')}
          >
            Đã xong
          </button>
          {completedCount > 0 && (
            <button
              type="button"
              className="filter-btn"
              onClick={handleClearCompleted}
            >
              Dọn việc hoàn thành
            </button>
          )}
        </div>

        <ul className="todo-list">
          {visibleTasks.length === 0 ? (
            <li className="empty-state">Chưa có công việc nào</li>
          ) : (
            visibleTasks.map((task) => (
              <li key={task.id} className="todo-item">
                <label className={task.done ? 'task-label done' : 'task-label'}>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggle(task.id)}
                  />
                  <span>{task.title}</span>
                </label>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => handleRemove(task.id)}
                >
                  Xóa
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  )
}
