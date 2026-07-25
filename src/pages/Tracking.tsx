import { Link } from 'react-router-dom'
import { timeline } from '../data'
import { IconBack, IconChat, IconPhone, IconTrash } from '../icons'

export function Tracking() {
  return (
    <div className="tracking-page">
      <div className="page-title-row">
        <Link to="/cart" className="icon-btn ghost" aria-label="Back">
          <IconBack />
        </Link>
        <h1>Tracking</h1>
        <button className="icon-btn ghost" aria-label="Delete">
          <IconTrash />
        </button>
      </div>

      <div className="map">
        <div className="map-label">New York</div>
        <div className="route">
          <div className="route-line" />
          <div className="map-pin start">🍕</div>
          <div className="map-pin courier">🛵</div>
          <div className="map-pin end">
            <span>📍</span>
          </div>
        </div>
      </div>

      <div className="sheet">
        <div className="delivery-card">
          <div className="timer">
            20
            <br />
            min
          </div>
          <div>
            <h3>Delivery</h3>
            <p>The courier is on the way</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&w=240&q=80"
            alt="Courier"
          />
        </div>

        <div className="driver">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80"
            alt="John Smith"
          />
          <div className="info">
            <strong>John Smith</strong>
            <span>Driver ★ 4.8</span>
          </div>
          <div className="actions">
            <button className="icon-btn muted" aria-label="Chat">
              <IconChat />
            </button>
            <button className="icon-btn solid" aria-label="Call">
              <IconPhone />
            </button>
          </div>
        </div>

        <div className="timeline">
          {timeline.map((step) => (
            <div className="step" key={step.label}>
              <div className={`dot${step.done ? ' done' : ''}`}>{step.done ? '✓' : ''}</div>
              <div className="label">{step.label}</div>
              <div className="time">{step.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
