import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { First } from './assets/components/first/First'
import Products from './assets/components/products/Products'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <First/>
    <hr />
   <Products/>
    </>
      )
}

export default App
