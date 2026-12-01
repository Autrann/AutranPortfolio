import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from './context/LanguageContext.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { XRayProvider } from './context/XRayContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <XRayProvider>
          <App />
        </XRayProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
