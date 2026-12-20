import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

export default function TomorrowPlan() {
  const tasks = useLiveQuery(
    () => db.tasks.where('status').equals('planned').toArray(),
    []
  ) || []
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const [selected, setSelected] = useState(null)

  const planIds = hero?.tomorrowPlan || []

  async function toggle(id) {
    const newPlan = planIds.includes(id)
      ? planIds.filter(x => x !== id)
      : [...planIds, id].slice(0, 3)
    await db.hero.update(1, { tomorrowPlan: newPlan })
  }

  if (tasks.length === 0) return null

  return (
    <section className="tomorrow-card">
      <div className="tomorrow-title">📅 План на завтра (до 3 задач)</div>
      <div className="tomorrow-list">
        {tasks.map(t => {
          const active = planIds.includes(t.id)
          return (
            <button
              key={t.id}
              className={`tomorrow-item ${active ? 'tomorrow-active' : ''}`}
              onClick={() => toggle(t.id)}
            >
              {active ? '✅ ' : ''}{t.title}
            </button>
          )
        })}
      </div>
    </section>
  )
}
