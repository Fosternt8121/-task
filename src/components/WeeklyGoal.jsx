import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

function weekKey() {
  const d = new Date()
  const day = d.getDay() || 7
  d.setDate(d.getDate() - day + 1)
  return d.toISOString().slice(0, 10)
}

export default function WeeklyGoal() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const [target, setTarget] = useState('')

  const goal = hero?.weeklyGoal
  const currentWeek = weekKey()
  const activeGoal = goal && goal.week === currentWeek ? goal : null

  async function setGoal(e) {
    e.preventDefault()
    const t = Number(target)
    if (!t || t < 1) return
    await db.hero.update(1, {
      weeklyGoal: { week: currentWeek, target: t, progress: 0 }
    })
    setTarget('')
  }

  return (
    <div className="goal-card">
      <div className="goal-title">📅 Цель на неделю</div>
      {activeGoal ? (
        <>
          <div className="goal-progress-text">
            Выполнено {activeGoal.progress} из {activeGoal.target}
          </div>
          <div className="bar">
            <div
              className="bar-fill bar-xp"
              style={{ width: `${Math.min(100, (activeGoal.progress / activeGoal.target) * 100)}%` }}
            />
          </div>
        </>
      ) : (
        <form className="goal-form" onSubmit={setGoal}>
          <input
            className="input input-min"
            type="number"
            placeholder="Сколько задач?"
            value={target}
            onChange={e => setTarget(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">Поставить цель</button>
        </form>
      )}
    </div>
  )
}
