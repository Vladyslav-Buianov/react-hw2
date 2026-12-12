function Button({ isClicked, clickHandler, log }) {
  const handleButtonClick = (evt) => {
    if (log) {
      console.log(log);
    }
    if (clickHandler) {
      clickHandler(evt);
    }
  };

  return (
    <button type="button" onClick={handleButtonClick}>
      {!isClicked ? "Don't click here ►__◄ !!!" : "Well you're doomed :/"}
    </button>
  );
}

export default Button;