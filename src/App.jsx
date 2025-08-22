import { useState } from 'react'
import './App.css'
import Header from './Header'
import Us from './Us'
import Weserve from './Weserve'
import Services from './Services'
import Contact from './Contact'
import Team from './Team'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Header/>
        <Us/>
        <Weserve/>
        <Services/>
        <Team/>
        <Contact/>


        </div>
    </>
  )
}

export default App
