import React from 'react'
import ReactDOM from 'react-dom/client'
import AppNavigator from './components/AppNavigator'
import './index.css'
import { registerSW } from './registerServiceWorker'

// Render the AppNavigator which handles authentication state internally
registerSW()

const root = ReactDOM.createRoot(document.getElementById('root')!)
root.render(
  <React.StrictMode>
    <AppNavigator />
  </React.StrictMode>
)