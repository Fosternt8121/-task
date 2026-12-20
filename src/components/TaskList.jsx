import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db, updateTask, deleteTask } from '../db'
import { FAILURE_REASONS, HORIZONS, TASK_TYPES } from '../constants'

export default function TaskList() {
  const tasks = useLiveQuery(() => db.tasks.reverse().toArray(), []) || []
  const [failingId, setFailingId] = useState(null)
  const [reason, setReason] = useState('')
  const [actualMinutes, setActualMinutes] = useState('')

  async function markDone(task) {
    await updateTask(task.id, {
      status: 'done',
      actualMinutes: actualMinutes ? Number(actualMinutes) : task.estimatedMinutes
    })
  }

  async function markFailed(task) {
    if (!reason) return
    await updateTask(task.id, {
      status: 'failed',
      failureReason: reason,
      actualMinutes: actualMinutes ? Number(actualMinutes) : null
    })
    setFailingId(null)
    setReason('')
    setActualMinutes('')
  }

  return (
    <div>
      {tasks.length === 0 && <p>Пока нет задач.</p>}
      {tasks.map(task => (
        <div key={task.id} style={{ border: '1px solid #444', padding: 12, marginBottom: 8, borderRadius: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <strong>{task.title}</strong>
            <span>{task.status}</span>
          </div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>
            {HORIZONS[task.horizon]} · {TASK_TYPES[task.taskType]} · оценка {task.estimatedMinutes} мин
            {task.dueDate ? ` · до ${task.dueDate}` : ''}
          </div>

          {task.status === 'planned' && failingId !== task.id && (
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              <input
                type="number"
                placeholder="Факт, мин"
                value={actualMinutes}
                onChange={e => setActualMinutes(e.target.value)}
                style={{ width: 100, padding: 6 }}
              />
              <button onClick={() => markDone(task)}>Готово</button>
              <button onClick={() => setFailingId(task.id)}>Не выполнено</button>
            </div>
          )}

          {failingId === task.id && (
            <div style={{ marginTop: 8, display: 'grid', gap: 6 }}>
              <select value={reason} onChange={e => setReason(e.target.value)} style={{ padding: 6 }}>
                <option value="">— выбери причину —</option>
                {Object.entries(FAILURE_REASONS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => markFailed(task)} disabled={!reason}>Сохранить</button>
                <button onClick={() => setFailingId(null)}>Отмена</button>
              </div>
            </div>
          )}

          {task.status === 'failed' && (
            <div style={{ fontSize: 12, color: '#f87171', marginTop: 6 }}>
              Причина: {FAILURE_REASONS[task.failureReason]?.label || task.failureReason}
            </div>
          )}

          <button
            onClick={() => deleteTask(task.id)}
            style={{ marginTop: 8, fontSize: 12, opacity: 0.6 }}
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  )
}