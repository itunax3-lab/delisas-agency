import { Link } from 'react-router-dom'
import { BottomNav } from '../components/BottomNav'
import { categories, products } from '../data'
import { IconBell, IconSearch } from '../icons'

export function Home() {
  return (
    <>
      <div className="page">
        <header className="home-header">
          <div>
            <p className="hello">Hello 👋</p>
            <h1>Delisas Agency</h1>
          </div>
          <div className="header-actions">
            <button className="icon-btn" aria-label="Search">
              <IconSearch />
            </button>
            <button className="icon-btn" aria-label="Notifications">
              <IconBell />
            </button>
          </div>
        </header>

        <div className="categories">
          {categories.map((cat) => (
            <div className="cat-card" key={cat.id}>
              <img src={cat.image} alt={cat.name} />
              <span>{cat.name}</span>
            </div>
          ))}
        </div>

        <section className="promo">
          <div>
            <p className="label">New Year Offer</p>
            <h2>30% OFF</h2>
            <p className="date">16 - 31 Dec.</p>
            <Link to="/detail" className="cta">
              Get Now
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1526367799909-0549c2cf2c0b?auto=format&fit=crop&w=400&q=80"
            alt="Delivery rider"
          />
        </section>

        <div className="section-head">
          <h3>Best Sellers</h3>
          <Link to="/detail">See All</Link>
        </div>

        <div className="product-grid">
          {products.map((item) => (
            <Link to="/detail" className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="price">${item.price.toFixed(2)}</p>
              <div className="product-meta">
                <div className="meta-left">
                  <span>🔥 {item.calories} Calories</span>
                  <span>🕒 {item.time} min</span>
                </div>
                <span className="add-btn" aria-hidden>
                  +
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <BottomNav />
    </>
  )
}
