import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

export default function MonthlyBoss() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const boss = hero?.monthlyBoss

  if (!boss) return null

  const hpLeft = Math.max(0, boss.target - boss.progress)
  const percent = Math.min(100, (boss.progress / boss.target) * 100)

  return (
    <div className={`boss-card ${boss.defeated ? 'boss-defeated' : ''}`}>
      <div className="boss-header">
        <div className="boss-title">👹 Босс месяца</div>
        <div className="boss-name">{boss.name}</div>
      </div>
      <div className="boss-desc">{boss.desc}</div>
      <div className="boss-hp-bar">
        <div className="boss-hp-fill" style={{ width: `${percent}%` }} />
      </div>
      <div className="boss-footer">
        <span>{boss.progress} / {boss.target}</span>
        <span>{boss.defeated ? 'Побеждён! 🏆' : `Осталось HP: ${hpLeft}`}</span>
      </div>
    </div>
  )
}
