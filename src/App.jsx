import { useState } from 'react'
import Greetings from './components/Greetings'
import Message from './components/Message'
import Button from './components/Button'
import './App.css'

function App() {
  const name = "Vladyslav";
  const [isClicked, setIsClicked] = useState(false);
  return (
    <>
      <Greetings name={name}></Greetings>
      <Message text="Here we go again T_T"></Message>
      <Button isClicked={isClicked}></Button>
    </>
  )
}

export default App