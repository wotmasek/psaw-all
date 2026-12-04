import { useState } from 'react'
import './App.css'
import type { Hero } from "./types"; 

function App() {
  const [hero, setHero] = useState<Hero>({
    
  }); 

  return (
    <form>
      <label htmlfor="name">Imię postaci</label>
      <input type="text" name="name" minLength={3} maxLength={20} />

      <br></br>

      <label htmlfor="race">Rasa</label>
      <select name="race">
        <option value="human">Człowiek</option>
        <option value="elf">Elf</option>
        <option value="dwarf">Krasnolód</option>
        <option value="ork">Ork</option>
      </select>

      <br></br>

      <label htmlfor="class">Klasa</label>
      <select name="class">
        <option value="warrior">Wojownik</option>
        <option value="mag">Mag</option>
        <option value="archer">Łucznik</option>
      </select>

      <br></br>

      <label htmlfor="level">Poziom</label>
      <input type="number" name="level" min={1} max={100}></input>

      <br></br>

      <label htmlfor="description">Opis</label>
      <input type="textarea" name="description" maxLength={200}></input>

      <br></br>

      <label htmlfor="isPublic">Postać publiczna</label>
      <input type="checkbox" name="isPublic"></input>

      <input type="submit">Wyślij</input>
    </form>
  )
}

export default App
