import React, { useEffect } from 'react'
import { doc, getDoc, setDoc, type Firestore } from 'firebase/firestore'
import type { User } from 'firebase/auth'
import './App.css'

// Main application component with responsive design
// Works on mobiles, tablets, laptops and all screen sizes/orientations
// Integrated with Firebase for authentication and database

interface AppProps {
  user: User | null
  db: Firestore
}

const App: React.FC<AppProps> = ({ user, db }) => {
  // Initialize Firebase database schema on first load
  useEffect(() => {
    // Initialize 'settings' collection with default values if empty
    const setupDatabase = async () => {
      try {
        const settingsRef = doc(db, 'settings', 'default')
        const settingsSnap = await getDoc(settingsRef)
        
        if (!settingsSnap.exists()) {
          // Create default settings
          await setDoc(settingsRef, {
            projectName: 'Dise-os-wm',
            currency: 'USD',
            themeColor: '#1976d2',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          })
          console.log('Default settings created in Firestore')
        }
      } catch (error) {
        console.error('Error initializing database:', error)
      }
    }

    setupDatabase()
  }, [db])

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1 id="route-heading" tabIndex={-1}>🏗️ Dise-os-wm</h1>
          <p>Construction &amp; Project Management</p>
        </div>
      </header>

      <main className="app-main">
        <section id="features" className="dashboard-grid" aria-label="Resumen del proyecto">
          <article className="welcome-section dashboard-hero">
            <span className="status-chip">Resumen ejecutivo</span>
            <h2>Bienvenido a Dise-os-wm</h2>
            <p>Tu herramienta integral para la gestión de proyectos de construcción.</p>
            <div className="cta-buttons">
              <a href="#features" className="btn-primary">Explorar Características</a>
              <a href="#contact" className="btn-secondary">Contacto</a>
            </div>
          </article>

          <article className="metric-card">
            <p>Proyectos activos</p>
            <strong className="metric-value">12</strong>
            <span className="metric-trend">+3 este mes</span>
          </article>

          <article className="metric-card">
            <p>Presupuesto en ejecución</p>
            <strong className="metric-value">USD 284K</strong>
            <span className="metric-trend">68% asignado</span>
          </article>

          <article className="surface-card dashboard-list">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Actividad</p>
                <h2>Avance reciente</h2>
              </div>
              <span className="status-chip status-neutral">Esta semana</span>
            </div>
            <div className="progress-row">
              <div><strong>Edificio Norte</strong><span>85% completado</span></div>
              <div className="progress-track" aria-label="85 por ciento completado"><span style={{ width: '85%' }} /></div>
            </div>
            <div className="progress-row">
              <div><strong>Centro Comercial</strong><span>62% completado</span></div>
              <div className="progress-track" aria-label="62 por ciento completado"><span style={{ width: '62%' }} /></div>
            </div>
          </article>
        </section>
      </main>

      <footer id="contact" className="app-footer">
        <p>
          {user ? `Usuario: ${user.email || 'UID: ' + user.uid}` : 'No autenticado'}
          {' '}| React + Vite | 2026
        </p>
        <p>¿Necesitas acceso? Contacta al administrador del proyecto.</p>
      </footer>
    </div>
  )
}

export default App
