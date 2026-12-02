import React, { useEffect } from 'react'
import './App.css'

// Main application component with responsive design
// Works on mobiles, tablets, laptops and all screen sizes/orientations
// Integrated with Firebase for authentication and database

interface AppProps {
  user: import('firebase/auth').User | null
  db: import('firebase/firestore').Firestore
  auth: import('firebase/auth').Auth
}

const App: React.FC<AppProps> = ({ user, db, auth }) => {
  // Initialize Firebase database schema on first load
  useEffect(() => {
    // Initialize 'settings' collection with default values if empty
    const setupDatabase = async () => {
      try {
        // Check if settings document exists by listening once
        const settingsRef = db.collection('settings')
        const settingsSnap = await settingsRef.get()
        
        if (settingsSnap.empty) {
          // Create default settings
          await settingsRef.doc('default').set({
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

  // Set up real-time database listener on component mount
  useEffect(() => {
    // Example: Listen to a 'settings' collection or document
    // Replace 'collectionPath' with your actual Firestore path
    const unwatch = db.collection('settings').onSnapshot((snapshot) => {
      // Handle real-time updates to the settings document
      const settings = snapshot.docs.map(doc => doc.data())
      // console.log('Settings updated:', settings)
    }, (error) => {
      console.error('Error listening to settings:', error)
    })

    // Cleanup function - unsubscribe on unmount
    return () => unwatch()
  }, [db])

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🏗️ Dise-os-wm</h1>
        <p>Construction & Project Management</p>
      </header>

      <main className="app-main">
        <section className="welcome-section">
          <h2>Bienvenido a Dise-os-wm</h2>
          <p>Tu herramienta integral para la gestión de proyectos de construcción</p>
          <div className="cta-buttons">
            <a href="#features" className="btn-primary">Explorar Características</a>
            <a href="#contact" className="btn-secondary">Contacto</a>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>
          {user ? `Usuario: ${user.email || 'UID: ' + user.uid}` : 'No autenticado'}
          | Desarrollado con ❤️ usando React + Vite | 2026
        </p>
      </footer>
    </div>
  )
}

export default App
