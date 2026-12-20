import { useLiveQuery } from 'dexie-react-hooks'
import { useState, useEffect } from 'react'
import { db, updateTask, deleteTask, rewardHero, punishHero } from '../db'
import { FAILURE_REASONS, HORIZONS, TASK_TYPES } from '../constants'
import { playDone, playFail } from '../sounds'
import CustomSelect from './CustomSelect'

const reasonOptions = Object.entries(FAILURE_REASONS).map(([value, v]) => ({
  value,
  label: v.label
}))

export default function TaskList() {
  const tasks = useLiveQuery(() => db.tasks.reverse().toArray(), []) || []
  const [failingId, setFailingId] = useState(null)
  const [reason, setReason] = useState('')
  const [actualMinutes, setActualMinutes] = useState('')
  const [note, setNote] = useState('')
  const [timerId, setTimerId] = useState(null)
  const [timeLeft, setTimeLeft] = useState(null)

  useEffect(() => {
    return () => {
      if (timerId) clearInterval(timerId)
    }
  }, [timerId])

  function startTimer(task) {
    if (timerId) return
    const duration = (task.estimatedMinutes || 25) * 60
    setTimeLeft(duration)
    const id = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(id)
          setTimerId(null)
          setTimeLeft(null)
          alert('Время вышло! Отметь задачу как выполненную.')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    setTimerId(id)
  }

  async function markDone(task) {
    playDone()
    await updateTask(task.id, {
      status: 'done',
      actualMinutes: actualMinutes ? Number(actualMinutes) : task.estimatedMinutes,
      note: note.trim() || null
    })
    await rewardHero(task)
    setActualMinutes('')
    setNote('')
  }

  async function markFailed(task) {
    if (!reason) return
    playFail()
    await updateTask(task.id, {
      status: 'failed',
      failureReason: reason,
      actualMinutes: actualMinutes ? Number(actualMinutes) : null,
      note: note.trim() || null
    })
    await punishHero(reason)
    setFailingId(null)
    setReason('')
    setActualMinutes('')
    setNote('')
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
              <button className="btn btn-success" onClick={() => markDone(task)}>Готово (+XP)</button>
              <button className="btn" onClick={() => setFailingId(task.id)}>Не вышло</button>
              <button className="btn" onClick={() => startTimer(task)} disabled={!!timerId}>
                {timerId ? 'Таймер идёт...' : '⏱ 25 мин'}
              </button>
              {timeLeft !== null && (
                <span className="timer-text">
                  {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </span>
              )}
            </div>
          )}

          {failingId === task.id && (
            <div className="fail-box">
              <CustomSelect
                value={reason}
                onChange={setReason}
                options={reasonOptions}
                placeholder="— выбери причину —"
              />
              <textarea
                className="input"
                placeholder="Заметка: что пошло не так? (необязательно)"
                value={note}
                onChange={e => setNote(e.target.value)}
                rows={2}
              />
              <div className="task-actions">
                <button className="btn btn-danger" onClick={() => markFailed(task)} disabled={!reason}>
                  Сохранить (-стамина)
                </button>
                <button className="btn" onClick={() => setFailingId(null)}>Отмена</button>
              </div>
            </div>
          )}

          {task.status === 'failed' && (
            <div className="task-fail-reason">
              Причина: {FAILURE_REASONS[task.failureReason]?.label || task.failureReason}
              {task.note ? ` · Заметка: ${task.note}` : ''}
            </div>
          )}

          {task.status === 'done' && task.note && (
            <div className="task-note">Заметка: {task.note}</div>
          )}

          <button className="btn btn-ghost task-delete" onClick={() => deleteTask(task.id)}>
            Удалить
          </button>
        </li>
      ))}
    </ul>
  )
}
