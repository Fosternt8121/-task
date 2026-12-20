import { useLiveQuery } from 'dexie-react-hooks'
import { db, SHOP_ITEMS, buyItem } from '../db'

export default function Shop() {
  const hero = useLiveQuery(() => db.hero.get(1), [])
  if (!hero) return null

  async function handleBuy(id) {
    await buyItem(id)
  }

  return (
    <section className="shop-card">
      <div className="shop-header">
        <div className="shop-title">🛒 Магазин</div>
        <div className="shop-coins">🪙 {hero.coins || 0}</div>
      </div>
      <div className="shop-grid">
        {SHOP_ITEMS.map(item => {
          const canBuy = (hero.coins || 0) >= item.cost
          return (
            <div key={item.id} className="shop-item">
              <div className="shop-name">{item.name}</div>
              <div className="shop-desc">{item.desc}</div>
              <button
                className="btn btn-primary"
                disabled={!canBuy}
                onClick={() => handleBuy(item.id)}
              >
                Купить ({item.cost} 🪙)
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
