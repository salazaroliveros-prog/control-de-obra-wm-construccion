import React, { useState } from 'react'
import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { auth } from '../firebaseConfig'

interface LoginProps {
  onLoginSuccess: () => void
}

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/')
      onLoginSuccess()
    } catch (error: any) {
      setError(error.message || 'Error de inicio de sesión')
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/login')
    onLoginSuccess()
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {error && <div className="error-message">{error}</div>}
        
        <h2>Iniciar Sesión - Dise-os-wm</h2>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="salazaroliveros@gmail.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="DarianaMelisa.2026"
            />
          </div>

          <div className="form-group">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Iniciando...' : 'Ingresar'}
            </button>
          </div>

          <div className="form-group">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleLogout}
              disabled={!auth.currentUser}
            >
              Cerrar Sesión
            </button>
          </div>
        </form>

        <p className="footer-text">
{' '}¿No tienes cuenta?{' '}
          <a href="#" onClick={() => alert('Contacta al administrador para registro')}>
            Registro
          </a>
        </p>
      </div>
    </div>
  )
}