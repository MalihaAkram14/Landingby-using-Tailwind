import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginTailwind from './components/LoginTailwind'
import { PrimeReactProvider } from 'primereact/api';
import 'primeicons/primeicons.css';




function App() {
  const [count, setCount] = useState(0)

  return (
   
   <PrimeReactProvider>
            <LoginTailwind/>
        </PrimeReactProvider>
  )
}

export default App
