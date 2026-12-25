import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ArExperience } from './components/ArExperience'
import { ThemeProvider } from './context/ThemeContext'
import { parseArRoute } from './lib/arLink'
import './index.css'

/**
 * Minimal router: a QR scan lands on `/#/ar?a=...`, which boots straight into
 * the full-screen AR viewer instead of the Atlas shell. Hash-based so it works
 * on any static host without rewrite rules.
 */
const Root = () => {
  const [arParams, setArParams] = useState(() => parseArRoute())

  useEffect(() => {
    const sync = () => setArParams(parseArRoute())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  if (arParams) return <ArExperience params={arParams} />
  return <App />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <Root />
    </ThemeProvider>
  </React.StrictMode>,
)
