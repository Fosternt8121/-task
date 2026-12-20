import { useEffect } from 'react'
import { db } from './db'

export default function useReminders() {
  useEffect(() => {
    if (!('Notification' in window)) return

    async function check() {
      if (Notification.permission === 'default') {
        await Notification.requestPermission()
      }
      if (Notification.permission !== 'granted') return

      const tasks = await db.tasks.where('status').equals('planned').toArray()
      const today = new Date().toISOString().slice(0, 10)

      tasks.forEach(task => {
        if (!task.dueDate) return
        if (task.dueDate !== today) return
        if (sessionStorage.getItem(`reminded_${task.id}`)) return

        new Notification('Задача на сегодня', {
          body: task.title,
          icon: '/-task/pwa-192x192.png'
        })
        sessionStorage.setItem(`reminded_${task.id}`, '1')
      })
    }

    check()
    const interval = setInterval(check, 60 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])
}
