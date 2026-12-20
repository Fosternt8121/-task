import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Retrospective from './components/Retrospective'

export default function App() {
  const [tab, setTab] = useState('tasks')

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>Task Analytics</h1>
          <p className="app-subtitle">Планируй. Анализируй. Расти.</p>
        </div>
        <div className="app-date">
          {new Date().toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${tab === 'tasks' ? 'active' : ''}`}
          onClick={() => setTab('tasks')}
        >
          Задачи
        </button>
        <button
          className={`nav-btn ${tab === 'retro' ? 'active' : ''}`}
          onClick={() => setTab('retro')}
        >
          Ретроспектива
        </button>
      </nav>

      <main className="app-main">
        {tab === 'tasks' && (
          <>
            <TaskForm />
            <TaskList />
          </>
        )}
        {tab === 'retro' && <Retrospective />}
      </main>
    </div>
  )
}
