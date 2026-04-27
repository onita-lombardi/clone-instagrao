import { useState } from 'react'
import './App.css'
import LateralEsquerda from "./LateralEsquerda/LateralEsquerda"
import LateralDireita from "./LateralDireita/LateralDireita"
import Principal from "./Principal/Principal"



function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">

      <LateralEsquerda />

      <div className='Scroll'>
        <Principal />
        <LateralDireita />
      </div>
      
    </div>
  )
}

export default App
