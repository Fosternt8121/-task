import { useLiveQuery } from 'dexie-react-hooks'
import { db, ACHIEVEMENTS } from '../db'

export default function Achievements() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const unlocked = hero?.achievements || []

  return (
    <div className="achievements-card">
      <div className="achievements-title">🏆 Достижения</div>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map(a => {
          const isUnlocked = unlocked.includes(a.code)
          return (
            <div key={a.code} className={`ach-item ${isUnlocked ? 'ach-unlocked' : ''}`}>
              <div className="ach-name">{a.label}</div>
              <div className="ach-desc">{a.desc}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
