import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db, updateTask, deleteTask, rewardHero, punishHero } from '../db'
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
    await rewardHero(task)
    setActualMinutes('')
  }

  async function markFailed(task) {
    if (!reason) return
    await updateTask(task.id, {
      status: 'failed',
      failureReason: reason,
      actualMinutes: actualMinutes ? Number(actualMinutes) : null
    })
    await punishHero()
    setFailingId(null)
    setReason('')
    setActualMinutes('')
  }

  if (tasks.length === 0) {
    return (
      <div className="empty">
        <p className="empty-title">Пока нет задач</p>
        <p className="empty-sub">Добавь первую задачу выше и получи опыт</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className={`task-card task-${task.status}`}>
          <div className="task-head">
            <strong className="task-title">{task.title}</strong>
            <span className={`badge badge-${task.status}`}>
              {task.status === 'planned' ? 'В плане' : task.status === 'done' ? 'Готово' : 'Провал'}
            </span>
          </div>

          <div className="task-meta">
            {HORIZONS[task.horizon]} · {TASK_TYPES[task.taskType]} · оценка {task.estimatedMinutes} мин
            {task.dueDate ? ` · до ${task.dueDate}` : ''}
          </div>

          {task.status === 'planned' && failingId !== task.id && (
            <div className="task-actions">
              <input
                className="input input-min"
                type="number"
                placeholder="Факт, мин"
                value={actualMinutes}
                onChange={e => setActualMinutes(e.target.value)}
              />
              <button className="btn btn-success" onClick={() => markDone(task)}>
                Готово (+XP)
              </button>
              <button className="btn" onClick={() => setFailingId(task.id)}>
                Не вышло
              </button>
            </div>
          )}

          {failingId === task.id && (
            <div className="fail-box">
              <select className="input" value={reason} onChange={e => setReason(e.target.value)}>
                <option value="">— выбери причину —</option>
                {Object.entries(FAILURE_REASONS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              <div className="task-actions">
                <button className="btn btn-danger" onClick={() => markFailed(task)} disabled={!reason}>
                  Сохранить (-стамина)
                </button>
                <button className="btn" onClick={() => setFailingId(null)}>
                  Отмена
                </button>
              </div>
            </div>
          )}

          {task.status === 'failed' && (
            <div className="task-fail-reason">
              Причина: {FAILURE_REASONS[task.failureReason]?.label || task.failureReason}
            </div>
          )}

          <button className="btn btn-ghost task-delete" onClick={() => deleteTask(task.id)}>
            Удалить
          </button>
        </li>
      ))}
    </ul>
  )
}
