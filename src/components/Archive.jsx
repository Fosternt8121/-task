import { useLiveQuery } from 'dexie-react-hooks'
import { db, deleteTask } from '../db'
import { HORIZONS, TASK_TYPES } from '../constants'

export default function Archive() {
  const tasks = useLiveQuery(
    () => db.tasks.where('status').equals('done').reverse().toArray(),
    []
  ) || []

  if (tasks.length === 0) {
    return (
      <div className="empty">
        <p className="empty-title">Архив пуст</p>
        <p className="empty-sub">Выполненные задачи появятся здесь</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className="task-card task-done">
          <div className="task-head">
            <strong className="task-title">{task.title}</strong>
            <span className="badge badge-done">Готово</span>
          </div>
          <div className="task-meta">
            {HORIZONS[task.horizon]} · {TASK_TYPES[task.taskType]} · оценка {task.estimatedMinutes} мин
            {task.actualMinutes ? ` · факт ${task.actualMinutes} мин` : ''}
          </div>
          {task.note && <div className="task-note">Заметка: {task.note}</div>}
          <button
            className="btn btn-ghost task-delete"
            onClick={() => deleteTask(task.id)}
          >
            Удалить
          </button>
        </li>
      ))}
    </ul>
  )
}
