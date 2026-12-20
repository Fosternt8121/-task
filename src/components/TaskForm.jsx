import { useState } from 'react'
import { addTask } from '../db'
import { TASK_TYPES, HORIZONS } from '../constants'

export default function TaskForm() {
  const [title, setTitle] = useState('')
  const [horizon, setHorizon] = useState('week')
  const [taskType, setTaskType] = useState('deep_work')
  const [estimatedMinutes, setEstimatedMinutes] = useState(60)
  const [dueDate, setDueDate] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    await addTask({
      title: title.trim(),
      horizon,
      taskType,
      estimatedMinutes: Number(estimatedMinutes) || 0,
      dueDate: dueDate || null
    })
    setTitle('')
    setEstimatedMinutes(60)
    setDueDate('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="input input-title"
        placeholder="Что нужно сделать?"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <div className="form-row">
        <select
          className="input"
          value={horizon}
          onChange={e => setHorizon(e.target.value)}
        >
          {Object.entries(HORIZONS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <select
          className="input"
          value={taskType}
          onChange={e => setTaskType(e.target.value)}
        >
          {Object.entries(TASK_TYPES).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <input
          className="input input-min"
          type="number"
          min="0"
          value={estimatedMinutes}
          onChange={e => setEstimatedMinutes(e.target.value)}
          placeholder="Мин"
        />

        <input
          className="input input-date"
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
        />
      </div>

      <button className="btn btn-primary" type="submit">
        Добавить задачу
      </button>
    </form>
  )
}
