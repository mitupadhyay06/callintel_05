import { useState } from 'react'
import './App.css'
import HeaderSection from './component/header'
import HomeSection from './routes/home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <HeaderSection/>
    <HomeSection/>
    </>
  )
}

export default App
