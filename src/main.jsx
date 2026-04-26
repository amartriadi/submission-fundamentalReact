import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LoginInput from './components/LoginInput'
import LoginPage from './pages/LoginPage'
import { BrowserRouter } from 'react-router-dom'
import App from './components/App'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  
  <App />
  </BrowserRouter>
 
)
