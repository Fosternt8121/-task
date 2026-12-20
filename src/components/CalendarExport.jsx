import { db } from '../db'

export default function CalendarExport() {
  async function exportICS() {
    const tasks = await db.tasks.where('status').equals('planned').toArray()
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//HeroLog//RU'
    ]
    tasks.forEach(t => {
      if (!t.dueDate) return
      const date = t.dueDate.replace(/-/g, '')
      lines.push('BEGIN:VEVENT')
      lines.push(`UID:${t.id}@herolog`)
      lines.push(`DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`)
      lines.push(`DTSTART;VALUE=DATE:${date}`)
      lines.push(`SUMMARY:${t.title}`)
      lines.push('END:VEVENT')
    })
    lines.push('END:VCALENDAR')
    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tasks.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <button className="btn" onClick={exportICS}>
      📆 В календарь (.ics)
    </button>
  )
}
