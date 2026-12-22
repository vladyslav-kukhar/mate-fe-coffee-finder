import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { StrictMode } from 'react'
import App from './App';

export const Root = () => (
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<App />}></Route>
        <Route path='*' element={<p>Page not found!</p>} />
      </Routes>
    </Router>
  </StrictMode>
);