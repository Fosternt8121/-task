import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import { FAILURE_REASONS, SOLUTIONS, SOLUTION_LABELS } from '../constants'

export default function Advice() {
  const tasks = useLiveQuery(() => db.tasks.toArray(), []) || []
  const failed = tasks.filter(t => t.status === 'failed')

  const reasonCounts = {}
  failed.forEach(t => {
    reasonCounts[t.failureReason] = (reasonCounts[t.failureReason] || 0) + 1
  })
  const top = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])[0]

  if (!top) {
    return (
      <div className="advice">
        <div className="advice-title">💡 Совет дня</div>
        <p>
          Начни с одной задачи. Когда закроешь или завалишь — получишь персональный
          разбор причин и рекомендации.
        </p>
      </div>
    )
  }

  const [code, count] = top
  const reason = FAILURE_REASONS[code]?.label || code
  const solutions = SOLUTIONS[code] || []

  return (
    <div className="advice">
      <div className="advice-title">💡 Совет дня</div>
      <p>
        Ты чаще всего заваливаешь задачи по причине{' '}
        <strong>«{reason}»</strong> ({count} раз). Попробуй:
      </p>
      <ul>
        {solutions.map(s => (
          <li key={s}>{SOLUTION_LABELS[s] || s}</li>
        ))}
      </ul>
    </div>
  )
}
