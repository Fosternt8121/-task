import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, initHero, getTitle } from './db'
import useReminders from './useReminders'
import Advice from './components/Advice'
import DailyQuests from './components/DailyQuests'
import Achievements from './components/Achievements'
import WeeklyGoal from './components/WeeklyGoal'
import MonthlyBoss from './components/MonthlyBoss'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Archive from './components/Archive'
import Retrospective from './components/Retrospective'

export default function App() {
  const [tab, setTab] = useState('tasks')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const hero = useLiveQuery(() => db.hero.get(1), [])

  useEffect(() => {
    initHero()
  }, [])

  useReminders()

  useEffect(() => {
    document.documentElement.dataset.theme =
