import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './AuthContext.jsx'
import { SettingsProvider } from '../../shared/SettingConext.jsx';

import "yet-another-react-lightbox/styles.css";

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <SettingsProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </SettingsProvider>

  </StrictMode>
)
