import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'
import './app.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>
)

if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol === 'https:' && !import.meta.env.VITE_SINGLEFILE) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => { /* offline support unavailable */ })
  })
}
