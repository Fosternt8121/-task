export const FAILURE_REASONS = {
  // A. Оценка и планирование
  underestimated: { label: 'Недооценил объём работы', group: 'A' },
  overestimated: { label: 'Переоценил свои силы', group: 'A' },
  unclear_scope: { label: 'Размытый объём задачи', group: 'A' },
  no_plan: { label: 'Не было плана действий', group: 'A' },
  planning_fallacy: { label: 'Ошибка планирования', group: 'A' },

  // B. Приоритеты и фокус
  priority_conflict: { label: 'Конфликт приоритетов', group: 'B' },
  priority_unclear: { label: 'Неясные приоритеты', group: 'B' },
  scope_creep: { label: 'Расползание объёма', group: 'B' },
  distracted: { label: 'Отвлёкся', group: 'B' },
  context_switch: { label: 'Частая смена фокуса', group: 'B' },

  // C. Ресурсы и компетенции
  no_time: { label: 'Не хватило времени', group: 'C' },
  no_energy: { label: 'Не хватило сил', group: 'C' },
  no_skill: { label: 'Не хватило навыка', group: 'C' },
  no_info: { label: 'Не хватило информации', group: 'C' },
  dependency: { label: 'Зависимость от других', group: 'C' },
  no_tools: { label: 'Не было инструментов', group: 'C' },

  // D. Мотивация и психология
  no_motivation: { label: 'Пропала мотивация', group: 'D' },
  fear_of_failure: { label: 'Страх неудачи', group: 'D' },
  perfectionism: { label: 'Перфекционизм', group: 'D' },
  boredom: { label: 'Скука', group: 'D' },
  anxiety: { label: 'Тревога', group: 'D' },
  procrastination: { label: 'Прокрастинация', group: 'D' },

  // E. Внешние обстоятельства
  external_emergency: { label: 'Форс-мажор', group: 'E' },
  life_event: { label: 'Личное событие', group: 'E' },
  no_stakeholder_support: { label: 'Нет поддержки окружения', group: 'E' },
  regulatory: { label: 'Внешние ограничения', group: 'E' },

  // F. Смысл и актуальность
  deprioritized: { label: 'Задача потеряла актуальность', group: 'F' },
  goal_changed: { label: 'Изменилась цель', group: 'F' },
  not_my_goal: { label: 'Навязанная цель', group: 'F' }
}

export const TASK_TYPES = {
  deep_work: 'Глубокая работа',
  admin: 'Административное',
  communication: 'Коммуникация',
  learning: 'Обучение',
  creative: 'Творческая',
  routine: 'Рутина',
  research: 'Исследование',
  decision: 'Принятие решения'
}

export const HORIZONS = {
  day: 'День',
  week: 'Неделя',
  month: 'Месяц',
  quarter: 'Квартал',
  year: 'Год',
  someday: 'Когда-нибудь'
}

export const SOLUTIONS = {
  // A
  underestimated: ['add_buffer', 'use_history', 'break_down'],
  overestimated: ['limit_wip', 'reduce_scope', 'daily_top3'],
  unclear_scope: ['define_done', 'break_down', 'simplify'],
  no_plan: ['break_down', 'template_plan', 'two_minute_rule'],
  planning_fallacy: ['use_history', 'add_buffer'],

  // B
  priority_conflict: ['daily_top3', 'limit_wip', 'eisenhower_filter'],
  priority_unclear: ['eisenhower_filter', 'review_goals'],
  scope_creep: ['define_done', 'reduce_scope', 'communicate_delay'],
  distracted: ['focus_mode', 'time_block'],
  context_switch: ['limit_wip', 'time_block', 'focus_mode'],

  // C
  no_time: ['time_block', 'reduce_scope', 'reschedule'],
  no_energy: ['reschedule', 'reduce_scope', 'two_minute_rule'],
  no_skill: ['schedule_learning', 'ask_for_help', 'simplify'],
  no_info: ['find_info', 'ask_for_help', 'escalate_dependency'],
  dependency: ['escalate_dependency', 'communicate_delay'],
  no_tools: ['ask_for_help', 'find_info', 'simplify'],

  // D
  no_motivation: ['two_minute_rule', 'reward', 'accountability', 'reframe'],
  fear_of_failure: ['lower_bar', 'accept_imperfection', 'two_minute_rule'],
  perfectionism: ['lower_bar', 'accept_imperfection'],
  boredom: ['pomodoro', 'reward', 'reframe'],
  anxiety: ['break_down', 'two_minute_rule', 'ask_for_help'],
  procrastination: ['pomodoro', 'lower_bar', 'two_minute_rule', 'accountability'],

  // E
  external_emergency: ['reschedule', 'communicate_delay', 'drop_task'],
  life_event: ['reschedule', 'reduce_scope', 'ask_extension'],
  no_stakeholder_support: ['communicate_delay', 'escalate_dependency', 'ask_for_help'],
  regulatory: ['reschedule', 'ask_extension', 'communicate_delay'],

  // F
  deprioritized: ['archive', 'review_goals'],
  goal_changed: ['review_goals', 'replace', 'archive'],
  not_my_goal: ['review_goals', 'archive', 'reframe']
}

export const SOLUTION_LABELS = {
  add_buffer: 'Добавлять 30–50% к оценке времени',
  use_history: 'Смотреть, сколько заняло в прошлый раз',
  break_down: 'Разбить на шаги ≤30 минут',
  time_block: 'Забронировать слот в календаре',
  reduce_scope: 'Урезать до минимальной версии',
  reschedule: 'Осознанно перенести срок',
  two_minute_rule: 'Начать с действия на 2 минуты',
  reward: 'Пообещать себе награду',
  accountability: 'Рассказать кому-то о сроке',
  pomodoro: 'Работать 25 минут, отдых 5',
  lower_bar: 'Разрешить сделать «достаточно хорошо»',
  daily_top3: 'Каждый день выбирать 3 главных задачи',
  limit_wip: 'Не брать в работу больше 2–3 задач',
  eisenhower_filter: 'Прогнать через матрицу срочности',
  escalate_dependency: 'Напомнить о себе, уточнить срок',
  communicate_delay: 'Предупредить о задержке заранее',
  define_done: 'Сформулировать критерий «готово»',
  focus_mode: 'Включить режим «не беспокоить»',
  accept_imperfection: 'Принять неидеальный результат',
  ask_for_help: 'Попросить помощи у коллеги/наставника',
  find_info: 'Найти недостающую информацию до старта',
  simplify: 'Упростить задачу до минимальной версии',
  delegate: 'Делегировать или попросить о помощи',
  schedule_learning: 'Выделить время на освоение навыка',
  reframe: 'Переформулировать: зачем мне эта задача',
  template_plan: 'Создать шаблон плана для типовых задач',
  review_goals: 'Пересмотреть цели: задача всё ещё ведёт к ним?',
  archive: 'Архивировать задачу без чувства вины',
  replace: 'Заменить на более актуальную задачу',
  ask_extension: 'Попросить продление срока',
  drop_task: 'Отказаться от задачи, если она не критична'
}