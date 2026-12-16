import { Outlet } from 'react-router';
import './App.scss';

function App() {
  return (
    <div className='layout'>
      <main className='layout__main'>
        <span>Hello world!</span>
        <Outlet />
      </main>
    </div>
  )
}

export default App
