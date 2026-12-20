import Dexie from 'dexie'

export const db = new Dexie('TaskAnalyticsDB')

db.version(1).stores({
  tasks: '++id, status, horizon, taskType, failureReason, dueDate, createdAt'
})

export async function addTask(task) {
  return db.tasks.add({
    ...task,
    createdAt: new Date().toISOString(),
    status: task.status || 'planned'
  })
}

export async function updateTask(id, changes) {
  return db.tasks.update(id, changes)
}

export async function deleteTask(id) {
  return db.tasks.delete(id)
}