function Button({ onClick }) {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (evt) => {
    setIsClicked(true);
    if (onClick) onClick(evt);
  };

  return (
    <button type="button" onClick={handleClick}>
      {!isClicked ? "Don't click here ►__◄ !!!" : "Well you're doomed :/"}
    </button>
  );
}

export default Button;
