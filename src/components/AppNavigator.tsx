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
    <div className="app-container">
      <nav aria-label="Navegación principal">
        <ul>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/projects">Proyectos</Link></li>
          <li><Link to="/budgets">Presupuestos</Link></li>
          <li><Link to="/reports">Reportes</Link></li>
          <li><Link to="/settings">Configuración</Link></li>
          <li><button onClick={handleLogout} className="btn-logout">Cerrar Sesión</button></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<App user={user} db={db} />} />
        <Route path="/projects" element={<App user={user} db={db} />} />
        <Route path="/budgets" element={<App user={user} db={db} />} />
        <Route path="/reports" element={<App user={user} db={db} />} />
        <Route path="/settings" element={<App user={user} db={db} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}