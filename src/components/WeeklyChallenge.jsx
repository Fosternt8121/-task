import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

export default function WeeklyChallenge() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const ch = hero?.challenge
  if (!ch) return null

  const percent = Math.min(100, ((ch.progress || 0) / ch.target) * 100)

  return (
    <div className={`challenge-card ${ch.done ? 'challenge-done' : ''}`}>
      <div className="challenge-title">🎯 Вызов недели</div>
      <div className="challenge-label">{ch.label}</div>
      <div className="bar">
        <div className="bar-fill bar-xp" style={{ width: `${percent}%` }} />
      </div>
      <div className="challenge-footer">
        <span>{ch.progress || 0} / {ch.target}</span>
        <span>{ch.done ? 'Выполнено! 🏆' : `Награда: ${ch.reward} XP`}</span>
      </div>
    </div>
  )
}
