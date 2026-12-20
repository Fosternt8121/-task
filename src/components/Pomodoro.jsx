import { useState, useEffect } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import { playDone } from '../sounds'

const WORK = 25 * 60
const BREAK = 5 * 60
const LONG_BREAK = 15 * 60

export default function Pomodoro() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  const [phase, setPhase] = useState('idle')
  const [seconds, setSeconds] = useState(WORK)
  const [cycles, setCycles] = useState(hero?.pomodoro?.cycles || 0)

  useEffect(() => {
    if (phase === 'idle') return
    if (seconds <= 0) {
      if (phase === 'work') {
        playDone()
        const newCycles = cycles + 1
        setCycles(newCycles)
        db.hero.update(1, { pomodoro: { cycles: newCycles } })
        setPhase(newCycles % 4 === 0 ? 'longbreak' : 'break')
        setSeconds(newCycles % 4 === 0 ? LONG_BREAK : BREAK)
      } else {
        setPhase('work')
        setSeconds(WORK)
      }
      return
    }
    const t = setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, seconds, cycles])

  const total = phase === 'work' || phase === 'idle'
    ? WORK
    : phase === 'longbreak'
      ? LONG_BREAK
      : BREAK
  const percent = phase === 'idle' ? 0 : ((total - seconds) / total) * 100

  return (
    <section className="pomodoro-card">
      <div className="pomodoro-title">⏱ Помодоро</div>
      <div className="pomodoro-info">
        {phase === 'idle' && 'Готов к работе'}
        {phase === 'work' && 'Работаем'}
        {phase === 'break' && 'Короткий перерыв'}
        {phase === 'longbreak' && 'Длинный перерыв'}
      </div>
      <div className="pomodoro-ring">
        <svg viewBox="0 0 120 120" width="160" height="160">
          <circle cx="60" cy="60" r="52" stroke="var(--border)" strokeWidth="8" fill="none" />
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="var(--primary)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${(percent / 100) * 327} 327`}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            style={{ transition: 'stroke-dasharray 0.5s ease' }}
          />
        </svg>
        <div className="pomodoro-time">
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
        </div>
      </div>
      <div className="pomodoro-controls">
        {phase === 'idle' ? (
          <button className="btn btn-primary" onClick={() => setPhase('work')}>Старт</button>
        ) : (
          <>
            <button className="btn" onClick={() => { setPhase('idle'); setSeconds(WORK) }}>Стоп</button>
          </>
        )}
      </div>
      <div className="pomodoro-cycles">Циклов сегодня: {cycles}</div>
    </section>
  )
}
