
import { useState } from 'react'
import './App.css'
import NavBar from './components/navbar'
import Header from './components/header'

function App() {
  const [bgColor, setBgColor] = useState('');

  return (
    <div className="App" style={bgColor ? { background: bgColor } : {}}>
      <NavBar />
      <Header onCharacterClick={setBgColor} />
    </div>
  )
}

export default App
