import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

console.log(
  '%cNOXELUM%c  Fullstack Developer Intern · đang tìm OJT\n  danghaibui6@gmail.com · github.com/NOXELUM',
  'font:700 20px monospace;color:#38d4f2',
  'font:12px monospace;color:#7f9db0',
)
