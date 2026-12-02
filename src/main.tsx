import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { registerSW } from './registerServiceWorker'
import { app, db, auth, onAuthStateChanged } from './firebaseConfig'

// Wait for auth state before rendering app
onAuthStateChanged((user) => {
  // User is signed in or out - render the app
  const root = ReactDOM.createRoot(document.getElementById('root')!)
  root.render(
    <React.StrictMode>
      <App user={user} db={db} auth={auth} />
    </React.StrictMode>
  )
  
  // Register service worker after app is mounted
  registerSW()
})