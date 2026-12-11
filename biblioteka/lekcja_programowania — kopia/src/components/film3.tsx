import { useState } from 'react'
import film from '../assets/film3.jpg'
import '../App.css'

function Film3() {
  const [count, setCount] = useState(0)

  return (
    <div className='film'>
        <img src={film} alt="Film 3" />
        <h1>Ku Klux Klan</h1>
        <h2>USA</h2>
    </div>
  )
}

export default Film3; 