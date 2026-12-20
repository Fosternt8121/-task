import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import { FAILURE_REASONS, SOLUTIONS, SOLUTION_LABELS, TASK_TYPES } from '../constants'
import { Bar, Scatter } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  PointElement, Title, Tooltip, Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, Title, Tooltip, Legend)

export default function Retrospective() {
  const tasks = useLiveQuery(() => db.tasks.toArray(), []) || []
  const failed = tasks.filter(t => t.status === 'failed')
  const done = tasks.filter(t => t.status === 'done')

  // 1. Причины провалов
  const reasonCounts = {}
  failed.forEach(t => {
    reasonCounts[t.failureReason] = (reasonCounts[t.failureReason] || 0) + 1
  })
  const reasonEntries = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])

  const reasonChart = {
    labels: reasonEntries.map(([k]) => FAILURE_REASONS[k]?.label || k),
    datasets: [{
      label: 'Количество провалов',
      data: reasonEntries.map(([, v]) => v),
      backgroundColor: '#f87171'
    }]
  }

  // 2. Оценка vs Факт (scatter)
  const scatterData = {
    datasets: [{
      label: 'Задачи',
      data: done
        .filter(t => t.estimatedMinutes && t.actualMinutes)
        .map(t => ({ x: t.estimatedMinutes, y: t.actualMinutes })),
      backgroundColor: '#6366f1'
    }]
  }
  const scatterOptions = {
    scales: {
      x: { title: { display: true, text: 'Оценка, мин' } },
      y: { title: { display: true, text: 'Факт, мин' } }
    }
  }

  // 3. Провалы по типам задач
  const typeCounts = {}
  failed.forEach(t => {
    typeCounts[t.taskType] = (typeCounts[t.taskType] || 0) + 1
  })
  const typeChart = {
    labels: Object.keys(typeCounts).map(k => TASK_TYPES[k] || k),
    datasets: [{
      label: 'Провалы по типам',
      data: Object.values(typeCounts),
      backgroundColor: '#fbbf24'
    }]
  }

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div>
        <h2>Всего задач: {tasks.length} · выполнено: {done.length} · провалено: {failed.length}</h2>
      </div>

      <div>
        <h3>Топ причин провала</h3>
        {reasonEntries.length === 0
          ? <p>Провалов пока нет.</p>
          : <Bar data={reasonChart} />}
        {reasonEntries.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <h4>Рекомендации</h4>
            {reasonEntries.slice(0, 3).map(([code]) => (
              <div key={code} style={{ marginBottom: 8 }}>
                <strong>{FAILURE_REASONS[code]?.label}</strong>
                <ul>
                  {(SOLUTIONS[code] || []).map(s => (
                    <li key={s}>{SOLUTION_LABELS[s] || s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3>Оценка vs Факт</h3>
        {done.length === 0
          ? <p>Нет выполненных задач с оценкой и фактом.</p>
          : <Scatter data={scatterData} options={scatterOptions} />}
      </div>

      <div>
        <h3>Провалы по типам задач</h3>
        {Object.keys(typeCounts).length === 0
          ? <p>Нет данных.</p>
          : <Bar data={typeChart} />}
      </div>
    </div>
  )
}