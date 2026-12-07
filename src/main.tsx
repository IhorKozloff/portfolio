import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const wakeUpUrls = [
  'https://first-server-there.onrender.com/general/awake',
  'https://wallet-8d2r.onrender.com/api/general/awake',
]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

for (const url of wakeUpUrls) {
  void fetch(url, { mode: 'no-cors', cache: 'no-store' }).catch(() => {
    // The portfolio remains usable if a project server is unavailable.
  })
}
