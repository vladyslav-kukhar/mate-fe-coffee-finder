import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<App />}></Route>
      </Routes>
    </Router>
  </StrictMode>,
)
