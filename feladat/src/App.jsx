import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [autoCount, setAutoCount] = useState(0)
  const [inputValue, setInputValue] = useState('')

  // localStorage-ból olvasás mountkor
  useEffect(() => {
    const savedValue = localStorage.getItem('inputValue')
    if (savedValue) {
      setInputValue(savedValue)
    }
  }, [])

  // localStorage-ba mentés az input változásakor
  useEffect(() => {
    localStorage.setItem('inputValue', inputValue)
  }, [inputValue])

  useEffect(() => {
    const interval = setInterval(() => {
      setAutoCount(prevCount => prevCount + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <h1>Egyszerű számláló</h1>

      <div id="counter">
      <button className='Up' onClick={() => setCount(count + 1)}>+</button>
      <p style={{margin: 0, fontSize: '24px'}}>{count}</p>
      <button className='Down' onClick={() => setCount(count - 1)}>-</button>
      </div>

      <h1>Automatikus számláló</h1>
      <div id="autoCounter">
      <p id='ido'>{autoCount}</p>
      <button onClick={() => setAutoCount(0)}>Reset</button>
      </div>

      <h1>Input mező (localStorage)</h1>
      <div id="inputSection">
      <input 
        type="text" 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Írj valamit..."
      />
      <button onClick={() => setInputValue('')}>Törlés</button>
      <p>Mentett érték: {inputValue}</p>
      </div>
    </>
  )
}

export default App
