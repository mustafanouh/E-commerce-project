import { useState } from 'react'

import './App.css'
import Calculater from './component/Calculater'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Calculater />
      </div>
    </>
  )
}

export default App
