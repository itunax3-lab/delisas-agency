import { Navigate, Route, Routes } from 'react-router-dom'
import { StatusBar } from './components/StatusBar'
import { Cart } from './pages/Cart'
import { Detail } from './pages/Detail'
import { Home } from './pages/Home'
import { Tracking } from './pages/Tracking'

export default function App() {
  return (
    <div className="stage">
      <div className="phone">
        <div className="phone-screen">
          <StatusBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detail" element={<Detail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
