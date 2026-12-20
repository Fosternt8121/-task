import { useLiveQuery } from 'dexie-react-hooks'
import { db, updateTask, rewardHero, punishHero } from '../db'
import { FAILURE_REASONS } from '../constants'
import { useState } from 'react'

export default function FocusMode({ onClose }) {
  const tasks = useLiveQuery(
    () => db.tasks.where('status').equals('planned').limit(3).toArray(),
    []
  ) || []
  const [reason, setReason] = useState('')
  const [failingId, setFailingId] = useState(null)

  return (
    <div className="focus-overlay">
      <div className="focus-box">
        <div className="focus-header">
          <h2>🎧 Фокус-режим</h2>
          <button className="btn btn-ghost" onClick={onClose}>Выйти</button>
        </div>
        <p className="focus-sub">Только 3 главные задачи. Всё остальное подождёт.</p>
        {tasks.length === 0 && <p className="focus-empty">Нет запланированных задач</p>}
        {tasks.map(t => (
          <div key={t.id} className="focus-task">
            <strong>{t.title}</strong>
            {failingId === t.id ? (
              <div className="focus-fail">
                <select
                  className="input"
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                >
                  <option value="">Причина провала</option>
                  {Object.entries(FAILURE_REASONS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
                <button
                  className="btn btn-danger"
                  disabled={!reason}
                  onClick={async () => {
                    await updateTask(t.id, { status: 'failed', failureReason: reason })
                    await punishHero(reason, t.title)
                    setFailingId(null)
                    setReason('')
                  }}
                >
                  Подтвердить
                </button>
              </div>
            ) : (
              <div className="focus-actions">
                <button
                  className="btn btn-success"
                  onClick={async () => {
                    await updateTask(t.id, { status: 'done' })
                    await rewardHero(t)
                  }}
                >
                  Готово
                </button>
                <button className="btn" onClick={() => setFailingId(t.id)}>Не вышло</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
