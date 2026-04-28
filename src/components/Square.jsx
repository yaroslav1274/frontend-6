const Square = ({ value, onSquareClick, isWinningSquare }) => {
  const baseClasses = "w-20 h-20 bg-gray-800 border-2 border-gray-700 text-4xl font-bold flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-gray-700";
  
  const winningClasses = isWinningSquare ? "bg-green-500 border-green-400 text-black shadow-[0_0_15px_rgba(34,197,94,0.8)]" : "";
  
  let textColor = "";
  if (!isWinningSquare) {
    textColor = value === 'X' ? "text-emerald-400" : "text-lime-400";
  }

  return (
    <button 
      className={`${baseClasses} ${winningClasses} ${textColor}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
};

export default Square;