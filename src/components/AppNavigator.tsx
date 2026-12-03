import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { app, auth, db } from '../firebaseConfig'
import Login from './Login'
import App from '../App'

export default function AppNavigator() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
    })
    return () => unsubscribe()
  }, [auth])

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/login')
  }

  if (!user) {
    return <Login onLoginSuccess={() => navigate('/dashboard')} />
  }

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>🏗️ Dise-os-wm</h1>
          <p>Construction & Project Management</p>
        </header>

        <main className="app-main">
          <nav>
            <ul>
              <li><Link to="/projects">Proyectos</Link></li>
              <li><Link to="/budgets">Presupuestos</Link></li>
              <li><Link to="/reports">Reportes</Link></li>
              <li><Link to="/settings">Configuración</Link></li>
              <button onClick={handleLogout} className="btn-logout">
                Cerrar Sesión
              </button>
            </ul>
          </nav>

          <Routes>
            <Route path="/" element={<App user={user} db={db} auth={auth} />} />
            <Route path="/projects" element={<App user={user} db={db} auth={auth} />} />
            <Route path="/budgets" element={<App user={user} db={db} auth={auth} />} />
            <Route path="/reports" element={<App user={user} db={db} auth={auth} />} />
            <Route path="/settings" element={<App user={user} db={db} auth={auth} />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>
            {user ? `Usuario: ${user.email || 'UID: ' + user.uid}` : 'No autenticado'}
            | Desarrollado con ❤️ usando React + Vite | 2026
          </p>
        </footer>
      </div>
    </Router>
  )
}