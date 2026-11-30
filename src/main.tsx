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
    // updateViaCache 'none' so a new sw.js is picked up straight away, not after GitHub's 10-minute cache.
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { updateViaCache: 'none' }).then(reg => {
      reg.update().catch(() => undefined)
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => undefined) })
    }).catch(() => { /* offline support unavailable */ })
  })
}
