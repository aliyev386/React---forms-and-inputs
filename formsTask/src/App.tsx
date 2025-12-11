import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './companents/Header'
import './App.css'
import Title from './companents/Title'
import Products from './companents/Products'
import Login from './companents/Login'
import Buttons from './companents/Buttons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Title />
      <div id='MainContent'>
        <Products />
        <Login/>
      </div>
      <Buttons/>

    </>  
  )
}

export default App
