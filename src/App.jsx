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
              <div className="bar-fill bar
