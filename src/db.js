import Dexie from 'dexie'
import { playLevelUp, playAchievement } from './sounds'

export const db = new Dexie('TaskAnalyticsDB')

db.version(5).stores({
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
  { code: 'first_step', label: 'Первый шаг', desc: 'Закрыть первую задачу' },
  { code: 'first_fail', label: 'Первый провал', desc: 'Зафиксировать первый провал с причиной' },
  { code: 'streak_3', label: '3 дня подряд', desc: 'Стрик 3 дня' },
  { code: 'streak_7', label: '7 дней подряд', desc: 'Стрик 7 дней' },
  { code: 'streak_14', label: '2 недели без срыва', desc: 'Стрик 14 дней' },
  { code: 'streak_30', label: 'Месяц дисциплины', desc: 'Стрик 30 дней' },
  { code: 'done_10', label: 'Разогрев', desc: '10 выполненных задач' },
  { code: 'done_50', label: 'Трудоголик', desc: '50 выполненных задач' },
  { code: 'done_100', label: 'Центурион', desc: '100 выполненных задач' },
  { code: 'done_500', label: 'Машина', desc: '500 выполненных задач' },
  { code: 'honest_10', label: 'Честный', desc: '10 провалов с указанной причиной' },
  { code: 'accurate_1', label: 'Точный расчёт', desc: 'Оценка и факт совпали (разница ≤10%)' },
  { code: 'accurate_10', label: 'Снайпер времени', desc: '10 точных оценок подряд' },
  { code: 'self_critic', label: 'Самокритик', desc: '5 провалов «Переоценил силы»' },
  { code: 'level_5', label: 'Пятый уровень', desc: 'Достичь 5 уровня' },
  { code: 'level_10', label: 'Десятка', desc: 'Достичь 10 уровня' },
  { code: 'level_20', label: 'Двадцатка', desc: 'Достичь 20 уровня' },
  { code: 'boss_slain', label: 'Убийца боссов', desc: 'Победить босса месяца' },
  { code: 'boss_slain_3', label: 'Легендарный охотник', desc: 'Победить 3 боссов' },
  { code: 'collector_5', label: 'Коллекционер', desc: 'Собрать 5 предметов' },
  { code: 'week_goal', label: 'Целеустремлённый', desc: 'Закрыть недельную цель' },
  { code: 'deep_20', label: 'Глубокий мыслитель', desc: '20 глубоких задач' },
  { code: 'no_fail_7', label: 'Чистая неделя', desc: '7 дней без провалов' },
  { code: 'challenge_done', label: 'Испытание пройдено', desc: 'Выполнить вызов недели' }
]

export const SHOP_ITEMS = [
  { id: 'shield', name: '🛡 Щит стрика', desc: 'Защищает от сброса один день', cost: 100 },
  { id: 'double_xp', name: '⚡ Двойной XP', desc: '+100% опыта на 24 часа', cost: 150 },
  { id: 'reroll', name: '🎲 Реролл квестов', desc: 'Заменить ежедневные квесты', cost: 50 },
  { id: 'focus', name: '🎧 Фокус-режим', desc: 'Скрыть всё, кроме 3 задач', cost: 80 }
]

export const SKILL_TREE = {
  intellect: [
    { id: 'deep_analysis', name: 'Глубокий анализ', desc: '+10% XP за research', cost: 1 },
    { id: 'fast_learn', name: 'Быстрое обучение', desc: 'Больше XP за learning', cost: 2 }
  ],
  discipline: [
    { id: 'iron_streak', name: 'Железный стрик', desc: 'Щит на 1 пропуск', cost: 2 },
    { id: 'planner', name: 'Планировщик', desc: '+50 XP за недельную цель', cost: 1 }
  ],
  agility: [
    { id: 'multitask', name: 'Многозадачность', desc: '2 задачи параллельно', cost: 2 },
    { id: 'communicator', name: 'Коммуникатор', desc: '+10% XP за meetings', cost: 1 }
  ]
}

const CHALLENGES = [
  { id: 'ch_deep_3', label: 'Сделай 3 глубокие задачи за 2 дня', type: 'deep_work', target: 3, reward: 150 },
  { id: 'ch_admin_5', label: 'Закрой 5 админ-задач', type: 'admin', target: 5, reward: 120 },
  { id: 'ch_nofail', label: 'Проведи день без провалов', type: 'nofail', target: 1, reward: 100 },
  { id: 'ch_any_10', label: 'Закрой 10 любых задач', type: 'any', target: 10, reward: 180 }
]

const MONTHLY_BOSSES = [
  { id: 'boss_deep', name: 'Повелитель Глубины', desc: 'Выполни 12 глубоких задач', target: 12, type: 'deep_work', reward: 300, rageAt: 0.3 },
  { id: 'boss_code', name: 'Демон Багов', desc: 'Закрой 10 задач разработки', target: 10, type: 'coding', reward: 280, rageAt: 0.3 },
  { id: 'boss_design', name: 'Архитектор Хаоса', desc: 'Сделай 8 дизайн-задач', target: 8, type: 'design', reward: 260, rageAt: 0.25 },
  { id: 'boss_learn', name: 'Хранитель Знаний', desc: 'Выполни 8 учебных задач', target: 8, type: 'learning', reward: 280, rageAt: 0.3 },
  { id: 'boss_admin', name: 'Бюрократ', desc: 'Закрой 10 административных задач', target: 10, type: 'admin', reward: 250, rageAt: 0.3 },
  { id: 'boss_health', name: 'Страж Здоровья', desc: 'Выполни 10 задач по здоровью', target: 10, type: 'health', reward: 300, rageAt: 0.3 },
  { id: 'boss_any', name: 'Жнец Хаоса', desc: 'Закрой 25 любых задач', target: 25, type: 'any', reward: 400, rageAt: 0.2 }
]

const WEEKLY_BOSSES = [
  { id: 'w_boss_deep', name: 'Теневой Кодер', desc: 'Закрой 5 задач разработки за неделю', target: 5, type: 'coding', reward: 120 },
  { id: 'w_boss_any', name: 'Странник Хаоса', desc: 'Закрой 10 любых задач за неделю', target: 10, type: 'any', reward: 150 },
  { id: 'w_boss_learn', name: 'Дух Знаний', desc: 'Сделай 4 учебные задачи', target: 4, type: 'learning', reward: 110 }
]

const DAILY_BOSSES = [
  { id: 'd_boss_1', name: 'Мелкий Бес', desc: 'Закрой 1 задачу сегодня', target: 1, type: 'any', reward: 40 },
  { id: 'd_boss_2', name: 'Страж Утра', desc: 'Закрой 2 задачи сегодня', target: 2, type: 'any', reward: 60 }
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

export function pushEvent(hero, text, type = 'info') {
  const events = Array.isArray(hero.events) ? [...hero.events] : []
  events.unshift({ text, type, date: new Date().toISOString() })
  return events.slice(0, 50)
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
      coins: 0,
      stats: { intellect: 1, discipline: 1, agility: 1 },
      skills: [],
      inventory: [],
      streak: 0,
      noFailStreak: 0,
      lastActiveDate: null,
      lastLoginDate: null,
      lastNoFailDate: null,
      achievements: [],
      dailyQuests: null,
      weeklyGoal: null,
      monthlyBoss: null,
      weeklyBoss: null,
      dailyBoss: null,
      bossesDefeated: 0,
      accurateStreak: 0,
      events: [],
      shop: { shield: false, doubleXpUntil: null, focusMode: false },
      challenge: null,
      tomorrowPlan: [],
      checkIn: { morning: null, evening: null },
      pomodoro: { cycles: 0 }
    })
  }
  await ensureDailyQuests()
  await ensureBosses()
  await ensureWeeklyChallenge()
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
    lastLoginDate: today,
    events: pushEvent(hero, 'Ежедневный вход: +15 XP', 'xp')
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

export async function ensureBosses() {
  const hero = await db.hero.get(1)
  if (!hero) return

  const mk = monthKey()
  const wk = weekKey()
  const td = todayKey()

  const patch = {}

  if (hero.monthlyBoss?.month !== mk) {
    const b = MONTHLY_BOSSES[Math.floor(Math.random() * MONTHLY_BOSSES.length)]
    patch.monthlyBoss = { month: mk, ...b, defeated: false, progress: 0 }
  }

  if (hero.weeklyBoss?.week !== wk) {
    const b = WEEKLY_BOSSES[Math.floor(Math.random() * WEEKLY_BOSSES.length)]
    patch.weeklyBoss = { week: wk, ...b, defeated: false, progress: 0 }
  }

  if (hero.dailyBoss?.date !== td) {
    const b = DAILY_BOSSES[Math.floor(Math.random() * DAILY_BOSSES.length)]
    patch.dailyBoss = { date: td, ...b, defeated: false, progress: 0 }
  }

  if (Object.keys(patch).length > 0) {
    await db.hero.update(1, patch)
  }
}

export async function ensureWeeklyChallenge() {
  const hero = await db.hero.get(1)
  if (!hero) return
  const wk = weekKey()
  if (hero.challenge?.week === wk) return

  const ch = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)]
  await db.hero.update(1, {
    challenge: { week: wk, ...ch, progress: 0, done: false }
  })
}

export async function addAchievement(code) {
  const hero = await db.hero.get(1)
  if (!hero) return
  if (!hero.achievements.includes(code)) {
    await db.hero.update(1, {
      achievements: [...hero.achievements, code],
      events: pushEvent(hero, `Достижение: ${code}`, 'achievement')
    })
    playAchievement()
  }
}

function bossDamage(task) {
  if (
    ['deep_work', 'coding', 'design', 'research', 'learning'].includes(task.taskType)
  ) return 2
  if (
    ['admin', 'routine', 'email', 'errands', 'finance'].includes(task.taskType)
  ) return 1
  return 1
}

export async function rewardHero(task) {
  await ensureDailyQuests()
  await ensureBosses()
  await ensureWeeklyChallenge()
  const hero = await db.hero.get(1)
  if (!hero) return

  const hours = Math.max(0.5, (task.estimatedMinutes || 30) / 60)
  let xpGain = Math.round(20 + hours * 15)
  const statGain = Math.max(1, Math.round(hours * 2))
  const staminaCost = Math.round(hours * 10)

  if (hero.shop?.doubleXpUntil && new Date(hero.shop.doubleXpUntil) > new Date()) {
    xpGain *= 2
  }

  if (hero.skills?.includes('deep_analysis') && task.taskType === 'research') xpGain = Math.round(xpGain * 1.1)
  if (hero.skills?.includes('fast_learn') && task.taskType === 'learning') xpGain = Math.round(xpGain * 1.15)
  if (hero.skills?.includes('communicator') && task.taskType === 'meetings') xpGain = Math.round(xpGain * 1.1)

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
  if (['deep_work', 'research', 'learning', 'analytics', 'planning'].includes(task.taskType)) {
    stats.intellect += statGain
  } else if (['admin', 'routine', 'email', 'finance', 'errands'].includes(task.taskType)) {
    stats.discipline += statGain
  } else {
    stats.agility += statGain
  }

  const inventory = [...hero.inventory]
  const drops = ['☕ Кофе', '⚡ Энергетик', '📜 Свиток мудрости', '🛡 Амулет фокуса', '💎 Кристалл времени']
  if (Math.random() < 0.3) {
    inventory.push({ name: drops[Math.floor(Math.random() * drops.length)], date: new Date().toISOString() })
  }

  const today = todayKey()
  let streak = hero.streak
  if (hero.lastActiveDate !== today) streak += 1

  let noFailStreak = hero.noFailStreak || 0
  if (hero.lastNoFailDate !== today) {
    noFailStreak += 1
    hero.lastNoFailDate = today
  }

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
      xp += hero.skills?.includes('planner') ? 150 : 100
      await addAchievement('week_goal')
    }
  }

  const dmg = bossDamage(task)
  let bossesDefeated = hero.bossesDefeated || 0
  const bossEvents = []

  function hitBoss(boss, label) {
    if (!boss || boss.defeated) return boss
    const matches = boss.type === 'any' || boss.type === task.taskType
    if (!matches) return boss
    const copy = { ...boss }
    copy.progress = (copy.progress || 0) + 1
    if (copy.progress >= copy.target) {
      copy.defeated = true
      xp += boss.reward
      bossesDefeated += 1
      playLevelUp()
      bossEvents.push(`Побеждён ${label}: ${boss.name} (+${boss.reward} XP)`)
      const rare = ['🏆 Золотой кубок', '💎 Кристалл силы', '⚔️ Клинок героя']
      inventory.push({ name: rare[Math.floor(Math.random() * rare.length)], date: new Date().toISOString() })
    } else {
      bossEvents.push(`Удар по ${label}: ${boss.name} (-${dmg} HP)`)
    }
    return copy
  }

  let monthlyBoss = hero.monthlyBoss ? JSON.parse(JSON.stringify(hero.monthlyBoss)) : null
  let weeklyBoss = hero.weeklyBoss ? JSON.parse(JSON.stringify(hero.weeklyBoss)) : null
  let dailyBoss = hero.dailyBoss ? JSON.parse(JSON.stringify(hero.dailyBoss)) : null

  const prevMonthlyDefeated = monthlyBoss?.defeated
  monthlyBoss = hitBoss(monthlyBoss, 'боссу месяца')
  weeklyBoss = hitBoss(weeklyBoss, 'недельному боссу')
  dailyBoss = hitBoss(dailyBoss, 'дневному рейду')

  if (!prevMonthlyDefeated && monthlyBoss?.defeated) {
    await addAchievement('boss_slain')
    if (bossesDefeated >= 3) await addAchievement('boss_slain_3')
  }

  let challenge = hero.challenge ? JSON.parse(JSON.stringify(hero.challenge)) : null
  if (challenge && !challenge.done) {
    if (challenge.type === 'any' || challenge.type === task.taskType) {
      challenge.progress = (challenge.progress || 0) + 1
      if (challenge.progress >= challenge.target) {
        challenge.done = true
        xp += challenge.reward
        await addAchievement('challenge_done')
      }
    }
  }

  const coins = (hero.coins || 0) + Math.round(xpGain / 5)

  let events = pushEvent(hero, `Закрыта задача «${task.title}» (+${xpGain} XP)`, 'done')
  bossEvents.forEach(t => { events = [{ text: t, type: 'boss', date: new Date().toISOString() }, ...events].slice(0, 50) })

  await db.hero.update(1, {
    level,
    title: getTitle(level),
    xp,
    xpNext,
    stats,
    inventory,
    stamina: Math.max(0, hero.stamina - staminaCost + 20),
    streak,
    noFailStreak,
    lastNoFailDate: hero.lastNoFailDate,
    lastActiveDate: today,
    dailyQuests: quests,
    weeklyGoal,
    monthlyBoss,
    weeklyBoss,
    dailyBoss,
    bossesDefeated,
    challenge,
    coins,
    events
  })

  if (hero.achievements.length === 0) await addAchievement('first_step')
  if (streak >= 3) await addAchievement('streak_3')
  if (streak >= 7) await addAchievement('streak_7')
  if (streak >= 14) await addAchievement('streak_14')
  if (streak >= 30) await addAchievement('streak_30')
  if (noFailStreak >= 7) await addAchievement('no_fail_7')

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

export async function punishHero(reasonCode, taskTitle) {
  const hero = await db.hero.get(1)
  if (!hero) return

  const failedCount = await db.tasks.where('status').equals('failed').count()
  if (failedCount === 1) await addAchievement('first_fail')
  if (failedCount >= 10) await addAchievement('honest_10')
  if (reasonCode === 'overestimated') {
    const over = await db.tasks.where('failureReason').equals('overestimated').count()
    if (over >= 5) await addAchievement('self_critic')
  }

  let streak = hero.streak
  const shop = { ...(hero.shop || {}) }

  if (shop.shield) {
    shop.shield = false
    await db.hero.update(1, { shop })
  } else {
    streak = 0
  }

  await db.hero.update(1, {
    stamina: Math.max(0, hero.stamina - 15),
    streak,
    noFailStreak: 0,
    events: pushEvent(hero, `Провал: «${taskTitle || 'задача'}» (${reasonCode})`, 'fail')
  })
}

export async function buyItem(itemId) {
  const hero = await db.hero.get(1)
  if (!hero) return false
  const item = SHOP_ITEMS.find(i => i.id === itemId)
  if (!item) return false
  if ((hero.coins || 0) < item.cost) return false

  const shop = { ...(hero.shop || {}) }
  if (itemId === 'shield') shop.shield = true
  if (itemId === 'double_xp') {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    shop.doubleXpUntil = d.toISOString()
  }
  if (itemId === 'focus') shop.focusMode = true

  await db.hero.update(1, {
    coins: hero.coins - item.cost,
    shop,
    events: pushEvent(hero, `Куплено: ${item.name}`, 'shop')
  })

  if (itemId === 'reroll') {
    await db.hero.update(1, { dailyQuests: null })
    await ensureDailyQuests()
  }

  return true
}

export async function learnSkill(branch, skillId, cost) {
  const hero = await db.hero.get(1)
  if (!hero) return false
  const stat = hero.stats[branch] || 0
  if (stat < cost) return false
  if (hero.skills?.includes(skillId)) return false

  await db.hero.update(1, {
    stats: { ...hero.stats, [branch]: stat - cost },
    skills: [...(hero.skills || []), skillId],
    events: pushEvent(hero, `Изучен навык: ${skillId}`, 'skill')
  })
  return true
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
