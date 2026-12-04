import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut, type User } from 'firebase/auth'
import { auth, db } from '../firebaseConfig'
import Login from './Login'
import App from '../App'

export default function AppNavigator() {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const location = useLocation()
  const navigate = useNavigate()
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('theme')
    return stored === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authenticatedUser) => {
      setUser(authenticatedUser)
      setAuthLoading(false)
    })
    return () => unsubscribe()
  }, [])

  useEffect(() => {
    if (authLoading) return
    document.getElementById(user ? 'route-heading' : 'login-heading')?.focus()
  }, [authLoading, location.pathname, user])

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/login')
  }

  if (authLoading) {
    return <main><p role="status">Verificando sesión...</p></main>
  }

  if (!user) {
    return <Login onLoginSuccess={() => navigate('/')} />
  }

  return (
    <div className="app-shell">
      <nav className="primary-nav" aria-label="Navegación principal">
        <div className="nav-brand" aria-label="Dise-os-wm">
          <span className="nav-mark" aria-hidden="true">W</span>
          <div><strong>Dise-os</strong><span>WM</span></div>
        </div>
        <ul>
          <li><Link to="/" aria-current={location.pathname === '/' ? 'page' : undefined}><span className="nav-label">Inicio</span></Link></li>
          <li><Link to="/projects" aria-current={location.pathname === '/projects' ? 'page' : undefined}><span className="nav-label">Proyectos</span></Link></li>
          <li><Link to="/budgets" aria-current={location.pathname === '/budgets' ? 'page' : undefined}><span className="nav-label">Presupuestos</span></Link></li>
          <li className="nav-reports"><Link to="/reports" aria-current={location.pathname === '/reports' ? 'page' : undefined}><span className="nav-label">Reportes</span></Link></li>
          <li className="nav-settings"><Link to="/settings" aria-current={location.pathname === '/settings' ? 'page' : undefined}><span className="nav-label">Configuración</span></Link></li>
          <li>
            <button onClick={handleLogout} className="btn-logout" aria-label="Cerrar Sesión">Cerrar Sesión</button>
          </li>
        </ul>
      </nav>
      <main className="app-content">
        <button
          type="button"
          className="theme-button"
          aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
          onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
          title={`Modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
        >
          {theme === 'light' ? 'Oscuro' : 'Claro'}
        </button>
        <Routes>
          <Route path="/" element={<App user={user} db={db} />} />
          <Route path="/projects" element={<App user={user} db={db} />} />
          <Route path="/budgets" element={<App user={user} db={db} />} />
          <Route path="/reports" element={<App user={user} db={db} />} />
          <Route path="/settings" element={<App user={user} db={db} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}