import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

function BossCard({ title, boss, icon }) {
  if (!boss) return null
  const hpLeft = Math.max(0, boss.target - (boss.progress || 0))
  const percent = Math.min(100, ((boss.progress || 0) / boss.target) * 100)
  const rage = !boss.defeated && hpLeft <= boss.target * 0.3

  return (
    <div className={`boss-card ${boss.defeated ? 'boss-defeated' : ''} ${rage ? 'boss-rage' : ''}`}>
      <div className="boss-header">
        <div className="boss-title">{icon} {title}</div>
        <div className="boss-name">{boss.name}</div>
      </div>
      <div className="boss-desc">
        {boss.desc}
        {rage && <span className="boss-rage-tag"> ⚠ Ярость!</span>}
      </div>
      <div className="boss-hp-bar">
        <div className="boss-hp-fill" style={{ width: `${percent}%` }} />
      </div>
      <div className="boss-footer">
        <span>{boss.progress || 0} / {boss.target}</span>
        <span>{boss.defeated ? 'Побеждён! 🏆' : `Осталось HP: ${hpLeft}`}</span>
      </div>
    </div>
  )
}

export default function BossPanel() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  if (!hero) return null

  return (
    <section className="boss-panel">
      <BossCard title="Босс месяца" boss={hero.monthlyBoss} icon="👹" />
      <BossCard title="Недельный босс" boss={hero.weeklyBoss} icon="👾" />
      <BossCard title="Дневной рейд" boss={hero.dailyBoss} icon="👻" />
    </section>
  )
}
