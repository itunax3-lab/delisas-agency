import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ingredients, products, sizes } from '../data'
import { IconBack, IconHeart, IconShare, IconTrash } from '../icons'

export function Detail() {
  const product = products[0]
  const [sizeId, setSizeId] = useState('m')
  const [selected, setSelected] = useState<string[]>(['chicken'])
  const [qty, setQty] = useState(1)

  const total = useMemo(() => {
    const sizePrice = sizes.find((s) => s.id === sizeId)?.price ?? 0
    const extras = ingredients
      .filter((i) => selected.includes(i.id))
      .reduce((sum, i) => sum + i.price, 0)
    return (sizePrice + extras) * qty
  }, [sizeId, selected, qty])

  const toggleIngredient = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  return (
    <>
      <div className="page no-nav" style={{ paddingBottom: 100 }}>
        <div className="top-nav">
          <Link to="/" className="icon-btn ghost" aria-label="Back">
            <IconBack />
          </Link>
          <div className="right">
            <button className="icon-btn ghost" aria-label="Favorite">
              <IconHeart />
            </button>
            <button className="icon-btn ghost" aria-label="Share">
              <IconShare />
            </button>
          </div>
        </div>

        <img className="hero-food" src={product.image} alt={product.name} />
        <h1 className="detail-title">{product.name}</h1>
        <div className="detail-sub">
          <span>🍕 {product.store}</span>
          <span className="rating">★ {product.rating}</span>
          <span>›</span>
        </div>

        <div className="size-row">
          {sizes.map((size) => (
            <button
              key={size.id}
              className={`size-card${sizeId === size.id ? ' active' : ''}`}
              onClick={() => setSizeId(size.id)}
            >
              <div className="radio" />
              <div className="name">{size.label}</div>
              <div className="price">${size.price.toFixed(2)}</div>
            </button>
          ))}
        </div>

        <div className="section-head">
          <h3>Add Ingredients</h3>
        </div>

        <div className="ingredients">
          {ingredients.map((item) => {
            const on = selected.includes(item.id)
            return (
              <button
                key={item.id}
                className="ing-card"
                onClick={() => toggleIngredient(item.id)}
              >
                <img src={item.image} alt={item.name} />
                <div className="info">
                  <strong>
                    {item.name} {item.detail}
                  </strong>
                  <span>+${item.price.toFixed(2)}</span>
                </div>
                <div className={`check${on ? ' on' : ''}`}>{on ? '✓' : ''}</div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="sticky-bar">
        <div className="qty-pill">
          <button
            aria-label="Decrease"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            {qty === 1 ? <IconTrash size={16} /> : '−'}
          </button>
          <span>{qty}</span>
          <button className="plus" aria-label="Increase" onClick={() => setQty((q) => q + 1)}>
            +
          </button>
        </div>
        <Link to="/cart" className="primary-btn">
          Add to Cart • ${total.toFixed(2)}
        </Link>
      </div>
    </>
  )
}
