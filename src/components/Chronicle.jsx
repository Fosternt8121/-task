import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

const TYPE_ICONS = {
  xp: '✨',
  done: '✅',
  fail: '❌',
  achievement: '🏆',
  shop: '🛒',
  skill: '🌳',
  info: 'ℹ️'
}

export default function Chronicle() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const events = hero?.events || []

  return (
    <section className="chronicle-card">
      <div className="chronicle-title">📜 Хроника событий</div>
      {events.length === 0 ? (
        <div className="chronicle-empty">Пока пусто. Начни закрывать задачи!</div>
      ) : (
        <ul className="chronicle-list">
          {events.map((e, i) => (
            <li key={i} className={`chronicle-item chronicle-${e.type}`}>
              <span className="chronicle-icon">{TYPE_ICONS[e.type] || '•'}</span>
              <span className="chronicle-text">{e.text}</span>
              <span className="chronicle-date">
                {new Date(e.date).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
