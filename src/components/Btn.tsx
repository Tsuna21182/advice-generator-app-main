type BtnProps = {
  onClick: () => void;
};

function Btn({ onClick }: BtnProps) {
  return (
    <button
      className="flex items-center justify-center p-1 transition-colors duration-300 rounded-full cursor-pointer h-14 w-14 bg-Green300 hover:brightness-125 hover:shadow-[0_0_10px_2px_#52ffa8ff]"
      onClick={onClick}
    >
      <img src="/images/icon-dice.svg" alt="imagen boton" />
    </button>
  );
}

export default Btn;
