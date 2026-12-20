import { useLiveQuery } from 'dexie-react-hooks'
import { db, SKILL_TREE, learnSkill } from '../db'

const BRANCH_LABELS = {
  intellect: '🧠 Интеллект',
  discipline: '⚔️ Дисциплина',
  agility: '⚡ Ловкость'
}

export default function SkillTree() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  if (!hero) return null

  async function handleLearn(branch, skillId, cost) {
    await learnSkill(branch, skillId, cost)
  }

  return (
    <section className="skills-card">
      <div className="skills-title">🌳 Дерево навыков</div>
      <div className="skills-grid">
        {Object.entries(SKILL_TREE).map(([branch, skills]) => (
          <div key={branch} className="skill-branch">
            <div className="skill-branch-title">
              {BRANCH_LABELS[branch]}: {hero.stats[branch]}
            </div>
            {skills.map(sk => {
              const learned = hero.skills?.includes(sk.id)
              const canLearn = !learned && hero.stats[branch] >= sk.cost
              return (
                <div key={sk.id} className={`skill-item ${learned ? 'skill-learned' : ''}`}>
                  <div>
                    <div className="skill-name">{sk.name}</div>
                    <div className="skill-desc">{sk.desc}</div>
                  </div>
                  <button
                    className="btn btn-primary"
                    disabled={!canLearn}
                    onClick={() => handleLearn(branch, sk.id, sk.cost)}
                  >
                    {learned ? 'Изучено' : `Изучить (${sk.cost})`}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
