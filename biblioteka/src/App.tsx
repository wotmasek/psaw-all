import { useState } from 'react'
import './App.css'
import Film1 from './components/film1'
import Film2 from './components/film2'
import Film3 from './components/film3'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='films'>
      <Film1/>
      <Film2/>
      <Film3/>
    </div>
  )
}

export default App