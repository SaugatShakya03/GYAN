import { createRoot } from 'react-dom/client'
import './styles/global.css'
import { PAL_NAME } from './lib/palette'
import App from './App'

document.documentElement.dataset.pal = PAL_NAME

// No StrictMode: its dev double-mount creates and destroys an extra WebGL
// context on every load, which can exhaust contexts alongside HMR.
createRoot(document.getElementById('root')!).render(<App />)
