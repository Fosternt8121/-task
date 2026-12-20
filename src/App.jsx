import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, initHero, getTitle } from './db'
import useReminders from './useReminders'
import Advice from './components/Advice'
import DailyQuests from './components/DailyQuests'
import Achievements from './components/Achievements'
import WeeklyGoal from './components/WeeklyGoal'
import BossPanel from './components/BossPanel'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Archive from './components/Archive'
import Retrospective from './components/Retrospective'
import CheckIn from './components/CheckIn'
import Shop from './components/Shop'
import SkillTree from './components/SkillTree'
import Chronicle from './components/Chronicle'
import TomorrowPlan from './components/TomorrowPlan'
import Pomodoro from './components/Pomodoro'
import WeeklyChallenge from './components/WeeklyChallenge'
import ExportButton from './components/ExportButton'
import CalendarExport from './components/CalendarExport'
import FocusMode from './components/FocusMode'

const THEMES = ['dark', 'light', 'nord', 'solarized', 'cyberpunk']

export default function App() {
  const [tab, setTab] = useState('tasks')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [focus, setFocus] = useState(false)
  const hero = useLiveQuery(() => db.hero.get(1), [])

  useEffect(() => {
    initHero()
  }, [])

  useReminders()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  function cycleTheme() {
    const idx = THEMES.indexOf(theme)
    setTheme(THEMES[(idx + 1) % THEMES.length])
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-text">
          <h1>Hero Log</h1>
          <p>Твоя жизнь — это RPG. Прокачивай себя.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={cycleTheme} title="Сменить тему">
            🎨 {theme}
          </button>
          <button className="btn btn-ghost" onClick={() => setFocus(true)} title="Фокус-режим">
            🎧
          </button>
          <span className="date-chip">
            {new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
          </span>
        </div>
      </header>

      {hero && (
        <section className="hero-card">
          <div className="hero-top">
            <div className="hero-level">LVL {hero.level}</div>
            <div className="hero-title">{getTitle(hero.level)}</div>
            <div className="hero-stats">
              <span title="Интеллект">🧠 {hero.stats.intellect}</span>
              <span title="Дисциплина">⚔️ {hero.stats.discipline}</span>
              <span title="Ловкость">⚡ {hero.stats.agility}</span>
            </div>
            <div className="hero-streak">🔥 {hero.streak} дн.</div>
            <div className="hero-coins">🪙 {hero.coins || 0}</div>
          </div>

          <div className="bar-wrap">
            <div className="bar-label">
              <span>Опыт</span>
              <span>{hero.xp} / {hero.xpNext} XP</span>
            </div>
            <div className="bar">
              <div
                className="bar-fill bar-xp"
                style={{ width: `${Math.min(100, (hero.xp / hero.xpNext) * 100)}%` }}
              />
            </div>
          </div>

          <div className="bar-wrap">
            <div className="bar-label">
              <span>Стамина</span>
              <span>{hero.stamina} / {hero.maxStamina}</span>
            </div>
            <div className="bar">
              <div
                className="bar-fill bar-stamina"
                style={{ width: `${Math.min(100, (hero.stamina / hero.maxStamina) * 100)}%` }}
              />
            </div>
          </div>

          <div className="hero-extra">
            <span>🛡 Дней без провалов: {hero.noFailStreak || 0}</span>
            {hero.shop?.shield && <span>🛡 Щит активен</span>}
            {hero.shop?.doubleXpUntil && new Date(hero.shop.doubleXpUntil) > new Date() && <span>⚡ x2 XP</span>}
          </div>

          {hero.inventory.length > 0 && (
            <div className="inventory">
              <span className="inv-label">Инвентарь:</span>
              {hero.inventory.slice(-5).map((item, i) => (
                <span key={i} className="inv-item" title={item.name}>{item.name}</span>
              ))}
            </div>
          )}
        </section>
      )}

      <nav className="tabs">
        <button className={`tab ${tab === 'tasks' ? 'tab-active' : ''}`} onClick={() => setTab('tasks')}>Задачи</button>
        <button className={`tab ${tab === 'archive' ? 'tab-active' : ''}`} onClick={() => setTab('archive')}>Архив</button>
        <button className={`tab ${tab === 'retro' ? 'tab-active' : ''}`} onClick={() => setTab('retro')}>Аналитика</button>
        <button className={`tab ${tab === 'shop' ? 'tab-active' : ''}`} onClick={() => setTab('shop')}>Магазин</button>
        <button className={`tab ${tab === 'skills' ? 'tab-active' : ''}`} onClick={() => setTab('skills')}>Навыки</button>
        <button className={`tab ${tab === 'chronicle' ? 'tab-active' : ''}`} onClick={() => setTab('chronicle')}>Хроника</button>
      </nav>

      <main className="content">
        {tab === 'tasks' && (
          <>
            <CheckIn />
            <Advice />
            <DailyQuests />
            <WeeklyChallenge />
            <BossPanel />
            <WeeklyGoal />
            <TomorrowPlan />
            <Pomodoro />
            <TaskForm />
            <TaskList />
            <div className="export-row">
              <ExportButton />
              <CalendarExport />
            </div>
            <Achievements />
          </>
        )}
        {tab === 'archive' && <Archive />}
        {tab === 'retro' && <Retrospective />}
        {tab === 'shop' && <Shop />}
        {tab === 'skills' && <SkillTree />}
        {tab === 'chronicle' && <Chronicle />}
      </main>

      {focus && <FocusMode onClose={() => setFocus(false)} />}
    </div>
  )
}
