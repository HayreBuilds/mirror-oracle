import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Globe, CloudLightning, MapPin, AlertTriangle } from 'lucide-react'
import DashboardPage from './pages/DashboardPage'
import RiskPage from './pages/RiskPage'
import SatellitePage from './pages/SatellitePage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">ORACLE</span>
                <span className="text-xs text-gray-500 block -mt-1">Climate Intelligence Platform</span>
              </div>
            </div>
            <nav className="flex gap-1">
              {[
                { to: '/', label: 'Dashboard', icon: CloudLightning },
                { to: '/risk', label: 'Risk Assessment', icon: AlertTriangle },
                { to: '/satellite', label: 'Satellite', icon: MapPin },
              ].map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} end={to === '/'}
                  className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
                  <Icon className="w-4 h-4" />{label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/risk" element={<RiskPage />} />
            <Route path="/satellite" element={<SatellitePage />} />
          </Routes>
        </main>
        <footer className="border-t border-gray-800 py-4 text-center text-xs text-gray-600">
          ORACLE — FourCastNet + Nemotron-Ultra · Climate Intelligence
        </footer>
      </div>
    </BrowserRouter>
  )
}
