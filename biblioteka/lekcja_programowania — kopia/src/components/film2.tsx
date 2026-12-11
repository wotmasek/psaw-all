import { useState } from 'react'
import film from '../assets/film2.jpg'
import '../App.css'

function Film2() {
  const [count, setCount] = useState(0)

  return (
    <div className='film'>
        <img src={film} alt="Film 2" />
        <h1>Luter</h1>
        <h2>i rewolucja protestancka</h2>
    </div>
  )
}

export default Film2; 