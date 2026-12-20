import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

export default function DailyQuests() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const quests = hero?.dailyQuests?.items || []

  if (quests.length === 0) return null

  return (
    <div className="quests-card">
      <div className="quests-title">🎯 Ежедневные квесты</div>
      <div className="quests-list">
        {quests.map(q => (
          <div key={q.id} className={`quest-item ${q.done ? 'quest-done' : ''}`}>
            <span className="quest-label">{q.label}</span>
            <span className="quest-progress">
              {q.progress}/{q.target} {q.done ? '✅' : ''}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
