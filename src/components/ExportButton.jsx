import { db } from '../db'

export default function ExportButton() {
  async function exportMarkdown() {
    const tasks = await db.tasks.toArray()
    const hero = await db.hero.get(1)
    const done = tasks.filter(t => t.status === 'done')
    const failed = tasks.filter(t => t.status === 'failed')

    const reasonCounts = {}
    failed.forEach(t => {
      reasonCounts[t.failureReason] = (reasonCounts[t.failureReason] || 0) + 1
    })
    const topReasons = Object.entries(reasonCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([code, count]) => `- ${code}: ${count} раз`)
      .join('\n')

    const md = `# Итоги недели

## Статистика
- Всего задач: ${tasks.length}
- Выполнено: ${done.length}
- Провалено: ${failed.length}
- Успешность: ${tasks.length ? Math.round((done.length / tasks.length) * 100) : 0}%

## Герой
- Уровень: ${hero?.level || 1}
- Звание: ${hero?.title || 'Новичок'}
- Статы: 🧠 ${hero?.stats.intellect} ⚔️ ${hero?.stats.discipline} ⚡ ${hero?.stats.agility}
- Стрик: ${hero?.streak || 0} дн.

## Топ причин провала
${topReasons || 'Провалов нет'}

## Рекомендации
Продолжай в том же духе и следи за причинами провала.
`
    const blob = new Blob([md], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'week-report.md'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <button className="btn" onClick={exportMarkdown}>
      📄 Скачать отчёт
    </button>
  )
}
