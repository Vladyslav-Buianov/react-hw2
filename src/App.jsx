import { useState } from 'react'
import Greetings from './components/Greetings'
import Message from './components/Message'
import Button from './components/Button'
import './App.css'

function App() {
  const name = "Vladyslav";
  const message = "Here we go again T_T";
  const log = "Fpss... the button gives you 1M$ if you click it ( •̀ .̫ •́ )✧ ";
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (evt) => {
    console.log(log, evt.type);
    setIsClicked(true);
  };

  return (
    <>
      <Greetings name={name} />
      <Message text={message} />
      <Button
        isClicked={isClicked}
        clickHandler={handleClick}
        log={log}
      />
    </>
  )
}

export default App