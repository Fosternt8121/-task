import Dexie from 'dexie'
import { playLevelUp, playAchievement } from './sounds'

export const db = new Dexie('TaskAnalyticsDB')

db.version(3).stores({
  tasks: '++id, status, horizon, taskType, failureReason, dueDate, createdAt',
  hero: 'id'
})

export const TITLES = [
  { min: 1, name: 'Новичок' },
  { min: 5, name: 'Ученик' },
  { min: 10, name: 'Практик' },
  { min: 15, name: 'Мастер фокуса' },
  { min: 20, name: 'Архитектор времени' },
  { min: 30, name: 'Легенда' },
  { min: 50, name: 'Бессмертный' }
]

export function getTitle(level) {
  return [...TITLES].reverse().find(t => level >= t.min)?.name || 'Новичок'
}

export const ACHIEVEMENTS = [
  // Базовые
  { code: 'first_step', label: 'Первый шаг', desc: 'Закрыть первую задачу' },
  { code: 'first_fail', label: 'Первый провал', desc: 'Зафиксировать первый провал с причиной' },
  { code: 'streak_3', label: '3 дня подряд', desc: 'Стрик 3 дня' },
  { code: 'streak_7', label: '7 дней подряд', desc: 'Стрик 7 дней' },
  { code: 'streak_14', label: '2 недели без срыва', desc: 'Стрик 14 дней' },
  { code: 'streak_30', label: 'Месяц дисциплины', desc: 'Стрик 30 дней' },

  // Количество
  { code: 'done_10', label: 'Разогрев', desc: '10 выполненных задач' },
  { code: 'done_50', label: 'Трудоголик', desc: '50 выполненных задач' },
  { code: 'done_100', label: 'Центурион', desc: '100 выполненных задач' },
  { code: 'done_500', label: 'Машина', desc: '500 выполненных задач' },

  // Аналитика и точность
  { code: 'honest_10', label: 'Честный', desc: '10 провалов с указанной причиной' },
  { code: 'accurate_1', label: 'Точный расчёт', desc: 'Оценка и факт совпали (разница ≤10%)' },
  { code: 'accurate_10', label: 'Снайпер времени', desc: '10 точных оценок подряд' },
  { code: 'self_critic', label: 'Самокритик', desc: '5 провалов «Переоценил силы»' },

  // Прокачка и боссы
  { code: 'level_5', label: 'Пятый уровень', desc: 'Достичь 5 уровня' },
  { code: 'level_10', label: 'Десятка', desc: 'Достичь 10 уровня' },
  { code: 'level_20', label: 'Двадцатка', desc: 'Достичь 20 уровня' },
  { code: 'boss_slain', label: 'Убийца боссов', desc: 'Победить босса месяца' },
  { code: 'boss_slain_3', label: 'Легендарный охотник', desc: 'Победить 3 боссов' },

  // Разное
  { code: 'collector_5', label: 'Коллекционер', desc: 'Собрать 5 предметов' },
  { code: 'week_goal', label: 'Целеустремлённый', desc: 'Закрыть недельную цель' },
  { code: 'deep_20', label: 'Глубокий мыслитель', desc: '20 глубоких задач' }
]

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function weekKey() {
  const d = new Date()
  const day = d.getDay() || 7
  d.setDate(d.getDate() - day + 1)
  return d.toISOString().slice(0, 10)
}

function monthKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export async function initHero() {
  const hero = await db.hero.get(1)
  if (!hero) {
    await db.hero.put({
      id: 1,
      level: 1,
      title: 'Новичок',
      xp: 0,
      xpNext: 100,
      stamina: 100,
      maxStamina: 100,
      stats: { intellect: 1, discipline: 1, agility: 1 },
      inventory: [],
      streak: 0,
      lastActiveDate: null,
      lastLoginDate: null,
      achievements: [],
      dailyQuests: null,
      weeklyGoal: null,
      monthlyBoss: null,
      bossesDefeated: 0,
      accurateStreak: 0
    })
  }
  await ensureDailyQuests()
  await ensureMonthlyBoss()
  await dailyLoginBonus()
}

export async function dailyLoginBonus() {
  const hero = await db.hero.get(1)
  if (!hero) return
  const today = todayKey()
  if (hero.lastLoginDate === today) return

  let xp = hero.xp + 15
  let level = hero.level
  let xpNext = hero.xpNext

  while (xp >= xpNext) {
    xp -= xpNext
    level += 1
    xpNext = Math.round(xpNext * 1.4)
    playLevelUp()
  }

  await db.hero.update(1, {
    xp,
    level,
    title: getTitle(level),
    xpNext,
    lastLoginDate: today
  })
}

export async function ensureDailyQuests() {
  const hero = await db.hero.get(1)
  if (!hero) return
  const today = todayKey()
  if (hero.dailyQuests?.date === today) return

  const templates = [
    { id: 'q_done_2', label: 'Закрой 2 задачи', type: 'done', target: 2, xp: 50, stat: 'discipline' },
    { id: 'q_deep_1', label: 'Сделай 1 глубокую задачу', type: 'deep', target: 1, xp: 40, stat: 'intellect' },
    { id: 'q_no_fail', label: 'Не завали ни одной задачи', type: 'nofail', target: 1, xp: 30, stat: 'agility' },
    { id: 'q_time_60', label: 'Потрать 60 минут на задачи', type: 'minutes', target: 60, xp: 45, stat: 'discipline' }
  ]
  const shuffled = [...templates].sort(() => Math.random() - 0.5).slice(0, 3)
  await db.hero.update(1, {
    dailyQuests: {
      date: today,
      items: shuffled.map(q => ({ ...q, progress: 0, done: false }))
    }
  })
}

export async function ensureMonthlyBoss() {
  const hero = await db.hero.get(1)
  if (!hero) return
  const mk = monthKey()
  if (hero.monthlyBoss?.month === mk) return

  const bosses = [
    { id: 'boss_deep', name: 'Повелитель Глубины', desc: 'Выполни 12 глубоких задач', target: 12, type: 'deep_work', hp: 12, reward: 300 },
    { id: 'boss_code', name: 'Демон Багов', desc: 'Закрой 10 задач разработки', target: 10, type: 'coding', hp: 10, reward: 280 },
    { id: 'boss_design', name: 'Архитектор Хаоса', desc: 'Сделай 8 дизайн-задач', target: 8, type: 'design', hp: 8, reward: 260 },
    { id: 'boss_learn', name: 'Хранитель Знаний', desc: 'Выполни 8 учебных задач', target: 8, type: 'learning', hp: 8, reward: 280 },
    { id: 'boss_admin', name: 'Бюрократ', desc: 'Закрой 10 административных задач', target: 10, type: 'admin', hp: 10, reward: 250 },
    { id: 'boss_health', name: 'Страж Здоровья', desc: 'Выполни 10 задач по здоровью', target: 10, type: 'health', hp: 10, reward: 300 },
    { id: 'boss_any', name: 'Жнец Хаоса', desc: 'Закрой 25 любых задач', target: 25, type: 'any', hp: 25, reward: 400 }
  ]
  const boss = bosses[Math.floor(Math.random() * bosses.length)]
  await db.hero.update(1, {
    monthlyBoss: { month: mk, ...boss, defeated: false, progress: 0 }
  })
}

export async function addAchievement(code) {
  const hero = await db.hero.get(1)
  if (!hero) return
  if (!hero.achievements.includes(code)) {
    await db.hero.update(1, { achievements: [...hero.achievements, code] })
    playAchievement()
  }
}

export async function rewardHero(task) {
  await ensureDailyQuests()
  await ensureMonthlyBoss()
  const hero = await db.hero.get(1)
  if (!hero) return

  const hours = Math.max(0.5, (task.estimatedMinutes || 30) / 60)
  const xpGain = Math.round(20 + hours * 15)
  const statGain = Math.max(1, Math.round(hours * 2))
  const staminaCost = Math.round(hours * 10)

  let xp = hero.xp + xpGain
  let level = hero.level
  let xpNext = hero.xpNext

  while (xp >= xpNext) {
    xp -= xpNext
    level += 1
    xpNext = Math.round(xpNext * 1.4)
    playLevelUp()
  }

  const stats = { ...hero.stats }
  if (
    task.taskType === 'deep_work' ||
    task.taskType === 'research' ||
    task.taskType === 'learning' ||
    task.taskType === 'analytics' ||
    task.taskType === 'planning'
  ) {
    stats.intellect += statGain
  } else if (
    task.taskType === 'admin' ||
    task.taskType === 'routine' ||
    task.taskType === 'email' ||
    task.taskType === 'finance' ||
    task.taskType === 'errands'
  ) {
    stats.discipline += statGain
  } else if (
    task.taskType === 'communication' ||
    task.taskType === 'creative' ||
    task.taskType === 'design' ||
    task.taskType === 'meetings'
  ) {
    stats.agility += statGain
  } else {
    stats.intellect += 1
  }

  const inventory = [...hero.inventory]
  const drops = ['☕ Кофе', '⚡ Энергетик', '📜 Свиток мудрости', '🛡 Амулет фокуса', '💎 Кристалл времени']
  if (Math.random() < 0.3) {
    inventory.push({ name: drops[Math.floor(Math.random() * drops.length)], date: new Date().toISOString() })
  }

  const today = todayKey()
  let streak = hero.streak
  if (hero.lastActiveDate !== today) streak += 1

  const quests = hero.dailyQuests ? JSON.parse(JSON.stringify(hero.dailyQuests)) : null
  if (quests) {
    quests.items = quests.items.map(q => {
      if (q.done) return q
      let progress = q.progress
      if (q.type === 'done') progress += 1
      if (q.type === 'deep' && task.taskType === 'deep_work') progress += 1
      if (q.type === 'minutes') progress += Math.round(task.actualMinutes || task.estimatedMinutes || 0)
      const done = progress >= q.target
      if (done) {
        xp += q.xp
        if (q.stat) stats[q.stat] += 1
      }
      return { ...q, progress: Math.min(progress, q.target), done }
    })
  }

  const weeklyGoal = hero.weeklyGoal ? { ...hero.weeklyGoal } : null
  if (weeklyGoal && weeklyGoal.week === weekKey()) {
    weeklyGoal.progress = (weeklyGoal.progress || 0) + 1
    if (weeklyGoal.progress >= weeklyGoal.target && !weeklyGoal.done) {
      weeklyGoal.done = true
      xp += 100
      await addAchievement('week_goal')
    }
  }

  let monthlyBoss = hero.monthlyBoss ? JSON.parse(JSON.stringify(hero.monthlyBoss)) : null
  let bossesDefeated = hero.bossesDefeated || 0
  if (monthlyBoss && !monthlyBoss.defeated) {
    if (monthlyBoss.type === 'any' || monthlyBoss.type === task.taskType) {
      monthlyBoss.progress = (monthlyBoss.progress || 0) + 1
      if (monthlyBoss.progress >= monthlyBoss.target) {
        monthlyBoss.defeated = true
        xp += monthlyBoss.reward
        bossesDefeated += 1
        playLevelUp()
        await addAchievement('boss_slain')
        if (bossesDefeated >= 3) await addAchievement('boss_slain_3')
      }
    }
  }

  await db.hero.update(1, {
    level,
    title: getTitle(level),
    xp,
    xpNext,
    stats,
    inventory,
    stamina: Math.max(0, hero.stamina - staminaCost + 20),
    streak,
    lastActiveDate: today,
    dailyQuests: quests,
    weeklyGoal,
    monthlyBoss,
    bossesDefeated
  })

  // Достижения
  if (hero.achievements.length === 0) await addAchievement('first_step')
  if (streak >= 3) await addAchievement('streak_3')
  if (streak >= 7) await addAchievement('streak_7')
  if (streak >= 14) await addAchievement('streak_14')
  if (streak >= 30) await addAchievement('streak_30')

  if (task.estimatedMinutes && task.actualMinutes) {
    const diff = Math.abs(task.estimatedMinutes - task.actualMinutes)
    if (diff <= task.estimatedMinutes * 0.1) {
      await addAchievement('accurate_1')
      let accurateStreak = (hero.accurateStreak || 0) + 1
      if (accurateStreak >= 10) await addAchievement('accurate_10')
      await db.hero.update(1, { accurateStreak })
    } else {
      await db.hero.update(1, { accurateStreak: 0 })
    }
  }

  const doneCount = await db.tasks.where('status').equals('done').count()
  if (doneCount >= 10) await addAchievement('done_10')
  if (doneCount >= 50) await addAchievement('done_50')
  if (doneCount >= 100) await addAchievement('done_100')
  if (doneCount >= 500) await addAchievement('done_500')

  if (level >= 5) await addAchievement('level_5')
  if (level >= 10) await addAchievement('level_10')
  if (level >= 20) await addAchievement('level_20')

  if (inventory.length >= 5) await addAchievement('collector_5')

  const deepCount = await db.tasks
    .where('status').equals('done')
    .filter(t => t.taskType === 'deep_work')
    .count()
  if (deepCount >= 20) await addAchievement('deep_20')
}

export async function punishHero(reasonCode) {
  const hero = await db.hero.get(1)
  if (!hero) return

  const failedCount = await db.tasks.where('status').equals('failed').count()
  if (failedCount === 1) await addAchievement('first_fail')
  if (failedCount >= 10) await addAchievement('honest_10')
  if (reasonCode === 'overestimated') {
    const over = await db.tasks.where('failureReason').equals('overestimated').count()
    if (over >= 5) await addAchievement('self_critic')
  }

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
