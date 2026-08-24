import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// StrictMode is intentionally off: its double-invoked effects fight
// ScrollTrigger's pinning during development.
createRoot(document.getElementById('root')!).render(<App />)
