import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import Retrospective from './components/Retrospective'

export default function App() {
  const [tab, setTab] = useState('tasks')

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16, fontFamily: 'system-ui' }}>
      <h1>Task Analytics</h1>
      <nav style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setTab('tasks')} disabled={tab === 'tasks'}>Задачи</button>
        <button onClick={() => setTab('retro')} disabled={tab === 'retro'}>Ретроспектива</button>
      </nav>
      {tab === 'tasks' && (
        <>
          <TaskForm />
          <TaskList />
        </>
      )}
      {tab === 'retro' && <Retrospective />}
    </div>
  )
}