import { useState } from 'react'
import './App.css'
import { Settings } from './components/settings'
import { Table } from './components/table'

function App() {
  const [oneRm, setOneRm] = useState<number>(0)
  const [weight, setWeight] = useState<number>(0)

  return (
    <div className='app'>
      <Settings 
        weight={weight} 
        setWeight={setWeight}
        oneRm={oneRm} 
        setOneRm={setOneRm}
      />
      <Table
        weight={weight} 
        oneRm={oneRm}
      />
    </div>
  )
}

export default App
