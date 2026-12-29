import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { StrictMode } from 'react'
import App from './App';
import { HomePage } from './pages/HomePage';

export const Root = () => (
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<App />}>
          <Route index element={<HomePage/>} />
        </Route>
        <Route path='*' element={<p>Page not found!</p>} />
      </Routes>
    </Router>
  </StrictMode>
);