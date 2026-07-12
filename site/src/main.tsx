import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App'

// No StrictMode: its dev double-mount creates and destroys an extra WebGL
// context on every load, which can exhaust contexts alongside HMR.
createRoot(document.getElementById('root')!).render(<App />)
