import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15)

  const addValue = () => {
    if (counter >= 20) {
         alert("Counter reached maximum limit (20)")
      return; // ❌ stop here
    }

    setCounter(prevCounter => prevCounter + 1)
  }

  const removeValue = () => {
    if (counter <= 0) {
    alert("Counter reached minimum limit (-1)")
      return; // ❌ stop here
    }

    setCounter(prevCounter => prevCounter - 1)
  }

  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter value: {counter}</h2>

      <button onClick={addValue}>
        Add value
      </button> 
      <br />

      <button onClick={removeValue}>
        Remove value
      </button>

      <p>footer: {counter}</p>
    </>
  )
}


export default App
