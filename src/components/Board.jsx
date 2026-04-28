import Square from './Square';

const Board = ({ xIsNext, squares, onPlay }) => {
  const { winner, winningLine, isDraw } = calculateWinner(squares);
  
  
  let status;
  if (winner) {
    status = `Переможець: ${winner}`;
  } else if (isDraw) {
    status = 'Нічия!';
  } else {
    status = `Наступний хід: ${xIsNext ? 'X' : 'O'}`;
  }

  const handleClick = (i) => {
    if (squares[i] || winner) return; 

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares); 
  };

  const renderSquare = (i) => {
    const isWinningSquare = winningLine?.includes(i);
    return (
      <Square
        key={i}
        value={squares[i]}
        onSquareClick={() => handleClick(i)}
        isWinningSquare={isWinningSquare}
      />
    );
  };

  return (
    <div className="flex flex-col items-center">
        <div className="mb-4 text-2xl font-semibold text-green-400 tracking-wide drop-shadow-[0_0_8px_rgba(34,197,94,0.7)]">
        {status}
        </div>

        <div className="grid grid-cols-3 gap-2 bg-gray-900 border-2 border-green-600 rounded-xl p-2 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => renderSquare(i))}
        </div>
    </div>
  );
};


function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], winningLine: lines[i], isDraw: false };
    }
  }
  
  const isDraw = !squares.includes(null);
  return { winner: null, winningLine: null, isDraw };
}

export default Board;