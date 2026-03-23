import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import AudiencePage from './pages/AudiencePage'
import DJPage from './pages/DJPage'
import ReportPage from './pages/ReportPage'

function NavBar() {
  const base = 'flex-1 py-3 text-xs font-medium transition-colors text-center'
  const active = 'text-[#f5c842]'
  const inact = 'text-[#6b6b7a] hover:text-[#9090a0]'
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0d0d0f]/95 backdrop-blur border-t border-[#2a2a32] flex">
      <NavLink to="/"       className={({ isActive }) => `${base} ${isActive ? active : inact}`}>청중</NavLink>
      <NavLink to="/dj"     className={({ isActive }) => `${base} ${isActive ? active : inact}`}>DJ</NavLink>
      <NavLink to="/report" className={({ isActive }) => `${base} ${isActive ? active : inact}`}>리포팅</NavLink>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="pb-12">
        <Routes>
          <Route path="/"       element={<AudiencePage />} />
          <Route path="/dj"     element={<DJPage />} />
          <Route path="/report" element={<ReportPage />} />
        </Routes>
      </div>
      <NavBar />
    </BrowserRouter>
  )
}
