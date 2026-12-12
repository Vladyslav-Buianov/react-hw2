import { useState } from 'react'
import Greetings from './components/Greetings'
import Message from './components/Message'
import Button from './components/Button'
import './App.css'

function App() {
  const name = "Vladyslav";
  const message = "Fpss... the button gives you 1M$ if you click it ( •̀ .̫ •́ )✧ ";
  const money = "( •̀ .̫ •́ )✧ Here's a Money Rain!!! 💵💲💸💵💲💸💵💲💸💵💲💸💵💲"
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (evt) => {
    console.log(money, evt.type);
    setIsClicked(true);
  };

  return (
    <>
      <Greetings name={name} />
      <Message text={message} />
      <Button
        isClicked={isClicked}
        clickHandler={handleClick}
      />
    </>
  )
}

export default App