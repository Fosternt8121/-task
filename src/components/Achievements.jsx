import { useLiveQuery } from 'dexie-react-hooks'
import { db, ACHIEVEMENTS } from '../db'

const ICONS = {
  first_step: '👣',
  streak_7: '🔥',
  honest_10: '🎯',
  accurate: '🎯',
  hardworker: '💪',
  self_critic: '🪞'
}

export default function Achievements() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const unlocked = hero?.achievements || []

  return (
    <section className="achievements-card">
      <div className="achievements-title">🏆 Достижения</div>
      <div className="achievements-grid">
        {ACHIEVEMENTS.map(a => {
          const isUnlocked = unlocked.includes(a.code)
          return (
            <div
              key={a.code}
              className={`ach-item ${isUnlocked ? 'ach-unlocked' : 'ach-locked'}`}
            >
              <div className="ach-icon">{ICONS[a.code] || '🏅'}</div>
              <div className="ach-content">
                <div className="ach-name">{a.label}</div>
                <div className="ach-desc">{a.desc}</div>
              </div>
              <div className="ach-status">
                {isUnlocked ? 'Получено' : 'Закрыто'}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
