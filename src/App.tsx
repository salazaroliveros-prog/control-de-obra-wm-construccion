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
          <p className="header-kicker">Espacio de operaciones</p>
          <h1 id="route-heading" tabIndex={-1}>🏗️ Dise-os-wm</h1>
          <p>Construction &amp; Project Management</p>
        </div>
        <div className="header-period" aria-label="Periodo actual">
          <span>Periodo actual</span>
          <strong>Diciembre 2026</strong>
        </div>
      </header>

      <main className="app-main">
        <section id="features" className="dashboard-grid" aria-label="Resumen del proyecto">
          <article className="welcome-section dashboard-hero">
            <div className="hero-topline">
              <span className="status-chip"><span className="live-dot" aria-hidden="true" />Sistema operativo</span>
              <span className="hero-index">08 / 12</span>
            </div>
            <div className="hero-copy">
              <p className="eyebrow">Resumen ejecutivo</p>
              <h2>Bienvenido a Dise-os-wm</h2>
              <p>Tu herramienta integral para la gestión de proyectos de construcción.</p>
            </div>
            <div className="cta-buttons">
              <a href="#features" className="btn-primary">Explorar Características</a>
              <a href="#contact" className="btn-secondary">Contacto</a>
            </div>
          </article>

          <article className="metric-card metric-card-primary">
            <div className="metric-heading">
              <p>Proyectos activos</p>
              <span className="metric-icon" aria-hidden="true">↗</span>
            </div>
            <strong className="metric-value">12</strong>
            <div className="metric-footer">
              <span className="metric-trend positive">+3 este mes</span>
              <span>+25%</span>
            </div>
          </article>

          <article className="metric-card">
            <div className="metric-heading">
              <p>Presupuesto en ejecución</p>
              <span className="metric-icon" aria-hidden="true">$</span>
            </div>
            <strong className="metric-value"><span>USD</span> 284K</strong>
            <div className="metric-footer">
              <span className="metric-trend">68% asignado</span>
              <span>194K restante</span>
            </div>
          </article>

          <article className="surface-card performance-card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Rendimiento mensual</p>
                <h2>Avance general</h2>
              </div>
              <span className="status-chip status-neutral">2026</span>
            </div>
            <div className="chart-summary">
              <strong>74%</strong>
              <span>Avance promedio</span>
            </div>
            <div className="bar-chart" role="img" aria-label="Avance mensual de julio a diciembre: 48, 58, 63, 72, 69 y 74 por ciento">
              {[48, 58, 63, 72, 69, 74].map((value, index) => (
                <div className="bar-column" key={value + index}>
                  <div className="bar-track"><span style={{ height: `${value}%` }} /></div>
                  <span>{['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'][index]}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="surface-card budget-card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Control financiero</p>
                <h2>Distribución</h2>
              </div>
              <button type="button" className="icon-button" aria-label="Más opciones">•••</button>
            </div>
            <div className="budget-layout">
              <div className="donut" role="img" aria-label="68 por ciento del presupuesto asignado">
                <div><strong>68%</strong><span>Asignado</span></div>
              </div>
              <div className="budget-legend">
                <div><span className="legend-dot assigned" /><p>Asignado<strong>USD 284K</strong></p></div>
                <div><span className="legend-dot available" /><p>Disponible<strong>USD 134K</strong></p></div>
              </div>
            </div>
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
              <div className="progress-track" role="progressbar" aria-label="Edificio Norte" aria-valuemin={0} aria-valuemax={100} aria-valuenow={85}><span style={{ width: '85%' }} /></div>
            </div>
            <div className="progress-row">
              <div><strong>Centro Comercial</strong><span>62% completado</span></div>
              <div className="progress-track" role="progressbar" aria-label="Centro Comercial" aria-valuemin={0} aria-valuemax={100} aria-valuenow={62}><span style={{ width: '62%' }} /></div>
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
