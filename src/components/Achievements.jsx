import { useLiveQuery } from 'dexie-react-hooks'
import { db, ACHIEVEMENTS } from '../db'

const ICONS = {
  first_step: '👣',
  first_fail: '💥',
  streak_3: '🔥',
  streak_7: '🔥',
  streak_14: '🔥',
  streak_30: '🏆',
  done_10: '🚀',
  done_50: '💪',
  done_100: '💯',
  done_500: '🤖',
  honest_10: '🎯',
  accurate_1: '🎯',
  accurate_10: '🛡',
  self_critic: '🪞',
  level_5: '⭐',
  level_10: '🌟',
  level_20: '✨',
  boss_slain: '⚔️',
  boss_slain_3: '🗡️',
  collector_5: '🎒',
  week_goal: '📅',
  deep_20: '🧠'
}

export default function Achievements() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const unlocked = hero?.achievements || []

  return (
    <section className="achievements-card">
      <div className="achievements-title">🏆 Достижения ({unlocked.length} / {ACHIEVEMENTS.length})</div>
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
