import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { DashboardProvider } from './context/DashboardProvider'
import { ToastProvider } from './context/ToastContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ToastProvider>
      <DashboardProvider>
        <App />
      </DashboardProvider>
    </ToastProvider>
  </React.StrictMode>,
)
