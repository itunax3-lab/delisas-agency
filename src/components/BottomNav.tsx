import { Link, useLocation } from 'react-router-dom'
import { IconBag, IconHeart, IconHome, IconTicket, IconUser } from '../icons'

const items = [
  { to: '/', icon: IconHome, label: 'Home', match: '/' },
  { to: '/detail', icon: IconHeart, label: 'Fav', match: '/detail' },
  { to: '/cart', icon: IconBag, label: 'Cart', match: '/cart' },
  { to: '/tracking', icon: IconTicket, label: 'Track', match: '/tracking' },
  { to: '/', icon: IconUser, label: 'User', match: '/profile' },
]

export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav className="bottom-nav">
      {items.map(({ to, icon: Icon, label, match }) => {
        const active = pathname === match
        return (
          <Link key={label} to={to} className={`nav-item${active ? ' active' : ''}`}>
            <Icon />
            {active ? <span>{label}</span> : null}
          </Link>
        )
      })}
    </nav>
  )
}
