import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export default function CheckIn() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const [text, setText] = useState('')

  const today = todayKey()
  const isMorning = new Date().getHours() < 14
  const slot = isMorning ? 'morning' : 'evening'
  const doneToday = hero?.checkIn?.[slot]?.date === today

  async function save() {
    if (!text.trim()) return
    const checkIn = { ...(hero.checkIn || {}) }
    checkIn[slot] = { date: today, text: text.trim() }
    await db.hero.update(1, { checkIn })
    setText('')
  }

  if (doneToday) {
    return (
      <div className="checkin-card">
        <div className="checkin-title">
          {isMorning ? '☀️ Утренний чек-ин' : '🌙 Вечерний чек-ин'}
        </div>
        <div className="checkin-done">{hero.checkIn[slot].text}</div>
      </div>
    )
  }

  return (
    <div className="checkin-card">
      <div className="checkin-title">
        {isMorning ? '☀️ Утренний чек-ин: главный фокус?' : '🌙 Вечерний чек-ин: что получилось?'}
      </div>
      <div className="checkin-row">
        <input
          className="input"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={isMorning ? 'Например: дописать отчёт' : 'Например: закрыл 3 задачи, но завалил одну'}
        />
        <button className="btn btn-primary" onClick={save}>Сохранить</button>
      </div>
    </div>
  )
}
