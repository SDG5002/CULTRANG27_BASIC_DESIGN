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
import '@fontsource/arima/400.css'
import '@fontsource/baloo-2/400.css'
import '@fontsource/jomolhari/400.css'
import '@fontsource/big-shoulders-inline-text/400'
import '@fontsource/jost/200.css'
import '@fontsource/jost/300.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
