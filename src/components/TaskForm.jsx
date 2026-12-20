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
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, marginBottom: 24 }}>
      <input
        placeholder="Название задачи"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ padding: 8 }}
      />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <select value={horizon} onChange={e => setHorizon(e.target.value)}>
          {Object.entries(HORIZONS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <select value={taskType} onChange={e => setTaskType(e.target.value)}>
          {Object.entries(TASK_TYPES).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          value={estimatedMinutes}
          onChange={e => setEstimatedMinutes(e.target.value)}
          placeholder="Оценка, мин"
          style={{ width: 120, padding: 8 }}
        />
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          style={{ padding: 8 }}
        />
      </div>
      <button type="submit" style={{ padding: 10 }}>Добавить задачу</button>
    </form>
  )
}