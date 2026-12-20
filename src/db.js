import Dexie from 'dexie'

export const db = new Dexie('TaskAnalyticsDB')

db.version(1).stores({
  tasks: '++id, status, horizon, taskType, failureReason, dueDate, createdAt'
})

// Хранилище для RPG-персонажа
export const db = new Dexie('TaskAnalyticsDB')
db.version(2).stores({
  tasks: '++id, status, horizon, taskType, failureReason, dueDate, createdAt',
  hero: 'id'
})

// Инициализация героя по умолчанию
export async function initHero() {
  const hero = await db.hero.get(1)
  if (!hero) {
    await db.hero.put({
      id: 1,
      level: 1,
      xp: 0,
      xpNext: 100,
      stamina: 100,
      maxStamina: 100,
      stats: { intellect: 1, discipline: 1, agility: 1 },
      inventory: [],
      streak: 0,
      lastActiveDate: null
    })
  }
}

// Награда за выполнение задачи
export async function rewardHero(task) {
  const hero = await db.hero.get(1)
  if (!hero) return

  const hours = Math.max(0.5, (task.estimatedMinutes || 30) / 60)
  const xpGain = Math.round(20 + hours * 15)
  const statGain = Math.max(1, Math.round(hours * 2))
  const staminaCost = Math.round(hours * 10)

  let xp = hero.xp + xpGain
  let level = hero.level
  let xpNext = hero.xpNext

  // Повышение уровня
  while (xp >= xpNext) {
    xp -= xpNext
    level += 1
    xpNext = Math.round(xpNext * 1.4)
  }

  // Бонусы к статам в зависимости от типа задачи
  const stats = { ...hero.stats }
  if (task.taskType === 'deep_work' || task.taskType === 'research') stats.intellect += statGain
  else if (task.taskType === 'admin' || task.taskType === 'routine') stats.discipline += statGain
  else if (task.taskType === 'communication' || task.taskType === 'creative') stats.agility += statGain
  else stats.intellect += 1

  // Шанс дропа предмета (30%)
  const inventory = [...hero.inventory]
  const drops = ['☕ Кофе', '⚡ Энергетик', '📜 Свиток мудрости', '🛡 Амулет фокуса', '💎 Кристалл времени']
  if (Math.random() < 0.3) {
    const item = drops[Math.floor(Math.random() * drops.length)]
    inventory.push({ name: item, date: new Date().toISOString() })
  }

  // Стрик
  const today = new Date().toISOString().slice(0, 10)
  let streak = hero.streak
  if (hero.lastActiveDate !== today) {
    streak += 1
  }

  await db.hero.update(1, {
    level,
    xp,
    xpNext,
    stats,
    inventory,
    stamina: Math.max(0, hero.stamina - staminaCost + 20),
    streak,
    lastActiveDate: today
  })
}

// Штраф за провал
export async function punishHero() {
  const hero = await db.hero.get(1)
  if (!hero) return
  await db.hero.update(1, {
    stamina: Math.max(0, hero.stamina - 15),
    streak: 0
  })
}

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
