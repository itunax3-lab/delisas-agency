import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { cartItems as initialItems } from '../data'
import { IconBack, IconTrash } from '../icons'

export function Cart() {
  const [items, setItems] = useState(initialItems)

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items],
  )
  const delivery = 5
  const total = subtotal + delivery

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item,
        )
        .filter((item) => item.qty > 0),
    )
  }

  return (
    <div className="page no-nav">
      <div className="page-title-row">
        <Link to="/detail" className="icon-btn ghost" aria-label="Back">
          <IconBack />
        </Link>
        <h1>Cart</h1>
        <button
          className="icon-btn ghost"
          aria-label="Clear cart"
          onClick={() => setItems([])}
        >
          <IconTrash />
        </button>
      </div>

      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <p className="store">{item.store}</p>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>
            <div className="qty-box">
              <button aria-label="Decrease" onClick={() => updateQty(item.id, -1)}>
                −
              </button>
              <span>{item.qty}</span>
              <button aria-label="Increase" onClick={() => updateQty(item.id, 1)}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="promo-row">
        <span>🎟</span>
        <input placeholder="Promo code" />
        <button className="apply">Apply</button>
      </div>

      <div className="summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery</span>
          <span>${delivery}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span className="value">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="cart-footer">
        <Link to="/tracking" className="primary-btn full">
          Checkout • ${total.toFixed(2)}
        </Link>
      </div>
    </div>
  )
}
