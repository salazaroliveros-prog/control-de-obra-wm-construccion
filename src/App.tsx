import React from 'react'
import './App.css'

// Main application component with responsive design
// Works on mobiles, tablets, laptops and all screen sizes/orientations

const App: React.FC = () => {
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
        <p>Desarrollado con ❤️ usando React + Vite | 2026</p>
      </footer>
    </div>
  )
}

export default App