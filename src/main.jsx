import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted fonts used in the Figma design (work offline on localhost)
import '@fontsource/rancho'
import '@fontsource/redressed'
import '@fontsource/monoton'
import '@fontsource/kalnia/400.css'
import '@fontsource/kalnia/500.css'
import '@fontsource/inter/400.css'
import '@fontsource/madimi-one'
import '@fontsource/ravi-prakash'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
