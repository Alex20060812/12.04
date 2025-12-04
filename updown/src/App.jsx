import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Egyszerű számláló</h1>

      <div id="counter">
      <button className='Up' onClick={() => setCount(count + 1)}>+</button>
      <p>{count}</p>
      <button className='Down' onClick={() => setCount(count - 1)}>-</button>
      </div> 
    </>
  )
}

export default App
