import { Outlet } from 'react-router';
import './App.scss';
import { Header } from './components/shared/Header';
import { Footer } from './components/shared/Footer';

function App() {
  return (
    <div className='layout'>
      <Header />
      <main className='layout__main'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
