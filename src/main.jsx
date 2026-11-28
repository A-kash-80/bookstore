import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import SearchContext from './context/SearchContext.jsx'
import RouterGuardContext from './context/RouterGuardContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='681616983543-9sv2ucbfc59hbcbik62dendnci7v6spo.apps.googleusercontent.com'> 
        <SearchContext>
          <RouterGuardContext>
            <App />
          </RouterGuardContext>
        </SearchContext>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
