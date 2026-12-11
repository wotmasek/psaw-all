import { useState } from 'react'
import film from '../assets/film1.jpg'
import '../App.css'

function Film1() {
  const [count, setCount] = useState(0)

  return (
    <div className='film'>
        <img src={film} alt="Film 1" />
        <h1>Mein Kampf</h1>
        <h2>Adolf Hitler</h2>
    </div>
  )
}

export default Film1; 