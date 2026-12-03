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
          <h1 id="route-heading" tabIndex={-1}>🏗️ Dise-os-wm</h1>
        <p>Construction & Project Management</p>
      </header>

      <main className="app-main">
        <section id="features" className="welcome-section">
          <h2>Bienvenido a Dise-os-wm</h2>
          <p>Tu herramienta integral para la gestión de proyectos de construcción</p>
          <div className="cta-buttons">
            <a href="#features" className="btn-primary">Explorar Características</a>
            <a href="#contact" className="btn-secondary">Contacto</a>
          </div>
        </section>
      </main>

      <footer id="contact" className="app-footer">
        <p>
          {user ? `Usuario: ${user.email || 'UID: ' + user.uid}` : 'No autenticado'}
          | Desarrollado con ❤️ usando React + Vite | 2026
        </p>
        <p>¿Necesitas acceso? Contacta al administrador del proyecto.</p>
      </footer>
    </div>
  )
}

export default App
