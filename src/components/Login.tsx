import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { FirebaseError } from 'firebase/app'
import { auth } from '../firebaseConfig'

interface LoginProps {
  onLoginSuccess: () => void
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      onLoginSuccess()
    } catch (error: unknown) {
      if (error instanceof FirebaseError) {
        setError(error.code === 'auth/invalid-credential'
          ? 'Correo o contraseña incorrectos.'
          : 'No fue posible iniciar sesión. Inténtalo nuevamente.')
      } else {
        setError('No fue posible iniciar sesión. Inténtalo nuevamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-container">
        {error && <div id="login-error" className="error-message" role="alert">{error}</div>}
        
        <h1 id="login-heading" tabIndex={-1}>Iniciar Sesión - Dise-os-wm</h1>
        
        <form onSubmit={handleLogin} className="login-form">
          <p>Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.</p>
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico <span aria-hidden="true">*</span></label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              aria-describedby={error ? 'login-error' : undefined}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña <span aria-hidden="true">*</span></label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              aria-describedby={error ? 'login-error' : undefined}
            />
          </div>

          <div className="form-group">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Iniciando...' : 'Ingresar'}
            </button>
          </div>

        </form>

        <p className="footer-text">
          ¿No tienes cuenta? Contacta al administrador para solicitar acceso.
        </p>
      </div>
    </main>
  )
}