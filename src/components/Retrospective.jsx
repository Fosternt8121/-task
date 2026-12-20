import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'
import { FAILURE_REASONS, SOLUTIONS, SOLUTION_LABELS, TASK_TYPES } from '../constants'
import { Bar, Doughnut, Radar, Scatter } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  Title,
  Tooltip,
  Legend
)

const chartTextColor = '#9aa0ae'
const chartGridColor = '#2a2e37'

const TYPE_COLORS = {
  deep_work: '#6366f1',
  admin: '#f59e0b',
  communication: '#10b981',
  learning: '#3b82f6',
  creative: '#ec4899',
  routine: '#8b5cf6',
  research: '#06b6d4',
  decision: '#f43f5e',
  planning: '#84cc16',
  coding: '#22c55e',
  testing: '#14b8a6',
  documentation: '#64748b',
  design: '#e879f9',
  analytics: '#0ea5e9',
  email: '#f97316',
  meetings: '#a855f7',
  errands: '#eab308',
  health: '#ef4444',
  finance: '#059669',
  personal: '#d946ef'
}

export default function Retrospective() {
  const tasks = useLiveQuery(() => db.tasks.toArray(), []) || []
  const hero = useLiveQuery(() => db.hero.get(1), [])

  const done = tasks.filter(t => t.status === 'done')
  const failed = tasks.filter(t => t.status === 'failed')
  const planned = tasks.filter(t => t.status === 'planned')

  const statusData = {
    labels: ['Выполнено', 'Провалено', 'В плане'],
    datasets: [
      {
        data: [done.length, failed.length, planned.length],
        backgroundColor: ['#10b981', '#ef4444', '#6366f1'],
        borderColor: '#16181d',
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  }

  const doughnutOptions = {
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: chartTextColor, padding: 16, usePointStyle: true }
      }
    }
  }

  const reasonCounts = {}
  failed.forEach(t => {
    reasonCounts[t.failureReason] = (reasonCounts[t.failureReason] || 0) + 1
  })
  const reasonEntries = Object.entries(reasonCounts).sort((a, b) => b[1] - a[1])

  const reasonChart = {
    labels: reasonEntries.map(([k]) => FAILURE_REASONS[k]?.label || k),
    datasets: [
      {
        label: 'Количество',
        data: reasonEntries.map(([, v]) => v),
        backgroundColor: 'rgba(239, 68, 68, 0.65)',
        borderColor: '#ef4444',
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 40
      }
    ]
  }

  const barOptions = {
    plugins: { legend: { display: false } },
    scales: {
      x: {
        ticks: { color: chartTextColor, font: { size: 11 } },
        grid: { display: false }
      },
      y: {
        ticks: { color: chartTextColor, stepSize: 1 },
        grid: { color: chartGridColor }
      }
    }
  }

  const typeCounts = {}
  failed.forEach(t => {
    typeCounts[t.taskType] = (typeCounts[t.taskType] || 0) + 1
  })
  const typeChart = {
    labels: Object.keys(typeCounts).map(k => TASK_TYPES[k] || k),
    datasets: [
      {
        label: 'Провалы',
        data: Object.values(typeCounts),
        backgroundColor: 'rgba(245, 158, 11, 0.65)',
        borderColor: '#f59e0b',
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 40
      }
    ]
  }

  const scatterPoints = done
    .filter(t => t.estimatedMinutes && t.actualMinutes)
    .map(t => ({ x: Number(t.estimatedMinutes), y: Number(t.actualMinutes) }))

  const maxVal = Math.max(60, ...scatterPoints.flatMap(p => [p.x, p.y]), 1) * 1.1

  const scatterData = {
    datasets: [
      {
        label: 'Задачи',
        data: scatterPoints,
        backgroundColor: '#34d399',
        pointRadius: 6,
        pointHoverRadius: 8
      },
      {
        label: 'Идеал',
        data: [{ x: 0, y: 0 }, { x: maxVal, y: maxVal }],
        borderColor: '#6366f1',
        borderDash: [6, 6],
        borderWidth: 2,
        pointRadius: 0,
        showLine: true,
        fill: false
      }
    ]
  }

  const scatterOptions = {
    plugins: {
      legend: { labels: { color: chartTextColor, usePointStyle: true } }
    },
    scales: {
      x: {
        title: { display: true, text: 'Оценка, мин', color: chartTextColor },
        ticks: { color: chartTextColor },
        grid: { color: chartGridColor },
        min: 0,
        max: maxVal
      },
      y: {
        title: { display: true, text: 'Факт, мин', color: chartTextColor },
        ticks: { color: chartTextColor },
        grid: { color: chartGridColor },
        min: 0,
        max: maxVal
      }
    }
  }

  const statsSafe = hero?.stats || { intellect: 1, discipline: 1, agility: 1 }

  const radarData = {
    labels: ['Интеллект', 'Дисциплина', 'Ловкость', 'Стрик', 'Уровень'],
    datasets: [
      {
        label: 'Герой',
        data: [
          statsSafe.intellect || 1,
          statsSafe.discipline || 1,
          statsSafe.agility || 1,
          (hero?.streak || 0) + 1,
          hero?.level || 1
        ],
        backgroundColor: 'rgba(99, 102, 241, 0.25)',
        borderColor: '#6366f1',
        borderWidth: 2,
        pointBackgroundColor: '#818cf8',
        pointBorderColor: '#fff',
        pointRadius: 4
      }
    ]
  }

  const radarOptions = {
    plugins: { legend: { display: false } },
    scales: {
      r: {
        angleLines: { color: chartGridColor },
        grid: { color: chartGridColor },
        pointLabels: { color: chartTextColor, font: { size: 12 } },
        ticks: { display: false, stepSize: 2 },
        suggestedMin: 0
      }
    }
  }

  const last7 = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    last7.push({
      iso: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('ru-RU', { weekday: 'short' })
    })
  }

  const activityData = {
    labels: last7.map(x => x.label),
    datasets: [
      {
        label: 'Выполнено',
        data: last7.map(x => done.filter(t => (t.createdAt || '').slice(0, 10) === x.iso).length),
        backgroundColor: 'rgba(99, 102, 241, 0.65)',
        borderColor: '#6366f1',
        borderWidth: 1,
        borderRadius: 8,
        maxBarThickness: 32
      }
    ]
  }

  const allTypes = Object.keys(TASK_TYPES)
  const stackedDatasets = allTypes.map(type => ({
    label: TASK_TYPES[type],
    data: last7.map(x =>
      done.filter(
        t => (t.createdAt || '').slice(0, 10) === x.iso && t.taskType === type
      ).length
    ),
    backgroundColor: TYPE_COLORS[type] || '#6366f1',
    borderRadius: 4,
    stack: 'tasks'
  }))

  const stackedData = {
    labels: last7.map(x => x.label),
    datasets: stackedDatasets
  }

  const stackedOptions = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: chartTextColor, usePointStyle: true, boxWidth: 10 }
      }
    },
    scales: {
      x: {
        stacked: true,
        ticks: { color: chartTextColor },
        grid: { display: false }
      },
      y: {
        stacked: true,
        ticks: { color: chartTextColor, stepSize: 1 },
        grid: { color: chartGridColor }
      }
    }
  }

  const completionRate = tasks.length
    ? Math.round((done.length / tasks.length) * 100)
    : 0

  return (
    <div className="retro">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{tasks.length}</div>
          <div className="stat-label">Всего задач</div>
        </div>
        <div className="stat-card stat-success">
          <div className="stat-value">{done.length}</div>
          <div className="stat-label">Выполнено</div>
        </div>
        <div className="stat-card stat-danger">
          <div className="stat-value">{failed.length}</div>
          <div className="stat-label">Провалено</div>
        </div>
        <div className="stat-card stat-primary">
          <div className="stat-value">{completionRate}%</div>
          <div className="stat-label">Успешность</div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Статусы задач</h3>
          {tasks.length === 0
            ? <p className="chart-empty">Нет данных</p>
            : <Doughnut data={statusData} options={doughnutOptions} />}
        </div>

        <div className="chart-card">
          <h3>Активность за 7 дней</h3>
          <Bar data={activityData} options={barOptions} />
        </div>

        <div className="chart-card">
          <h3>Профиль героя</h3>
          <Radar data={radarData} options={radarOptions} />
        </div>

        <div className="chart-card">
          <h3>Оценка vs Факт</h3>
          {scatterPoints.length === 0
            ? <p className="chart-empty">Нет выполненных задач с оценкой</p>
            : <Scatter data={scatterData} options={scatterOptions} />}
        </div>

        <div className="chart-card chart-wide">
          <h3>Выполнено по типам за 7 дней</h3>
          {done.length === 0
            ? <p className="chart-empty">Нет выполненных задач</p>
            : <Bar data={stackedData} options={stackedOptions} />}
        </div>

        <div className="chart-card chart-wide">
          <h3>Топ причин провала</h3>
          {reasonEntries.length === 0
            ? <p className="chart-empty">Провалов пока нет</p>
            : <Bar data={reasonChart} options={barOptions} />}
        </div>

        <div className="chart-card chart-wide">
          <h3>Провалы по типам задач</h3>
          {Object.keys(typeCounts).length === 0
            ? <p className="chart-empty">Нет данных</p>
            : <Bar data={typeChart} options={barOptions} />}
        </div>
      </div>

      {reasonEntries.length > 0 && (
        <div className="recommendations">
          <h3>Рекомендации</h3>
          {reasonEntries.slice(0, 3).map(([code]) => (
            <div key={code} className="rec-item">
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
  )
}
