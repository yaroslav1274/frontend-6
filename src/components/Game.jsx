import { useState, useEffect } from 'react';
import Board from './Board';

const Game = () => {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  
  // Використовуємо localStorage, щоб записувати кількість перемог [cite: 42]
  const [stats, setStats] = useState(() => {
    const savedStats = localStorage.getItem('ticTacToeStats');
    return savedStats ? JSON.parse(savedStats) : { xWins: 0, oWins: 0, draws: 0 };
  });

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  const handlePlay = (nextSquares) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    
    checkGameEnd(nextSquares);
  };

  const checkGameEnd = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
    ];
    let winner = null;
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        winner = squares[a];
        break;
      }
    }

    if (winner) {
      setStats(prev => ({ ...prev, [winner === 'X' ? 'xWins' : 'oWins']: prev[winner === 'X' ? 'xWins' : 'oWins'] + 1 }));
    } else if (!squares.includes(null)) {
      setStats(prev => ({ ...prev, draws: prev.draws + 1 }));
    }
  };

  useEffect(() => {
    localStorage.setItem('ticTacToeStats', JSON.stringify(stats)); // Збереження даних між перезавантаженнями сторінки [cite: 10]
  }, [stats]);

  const resetGame = () => {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  };

  const resetStats = () => {
    const newStats = { xWins: 0, oWins: 0, draws: 0 };
    setStats(newStats);
    localStorage.setItem('ticTacToeStats', JSON.stringify(newStats));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-green-400 font-mono">
        <h1 className="text-4xl font-bold mb-8 text-green-500 tracking-widest drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]">
        Хрестики-нулики
        </h1>
        
        <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
        <div className="game-board">
            <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
            
            <div className="mt-6 flex justify-center">
            <button 
                onClick={resetGame}
                className="px-6 py-2 bg-green-600 text-black font-bold rounded-lg shadow-lg 
                        hover:bg-green-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.8)] 
                        transition duration-300"
            >
                Нова гра
            </button>
            </div>
        </div>

        <div className="game-stats bg-gray-900 p-6 rounded-xl shadow-2xl border border-green-500 w-64">
            <h2 className="text-xl font-bold mb-4 text-green-400 border-b border-green-700 pb-2">
            Статистика
            </h2>

            <div className="space-y-2 text-lg">
            <p className="flex justify-between">
                <span>Перемоги X:</span> 
                <span className="font-bold text-green-300">{stats.xWins}</span>
            </p>

            <p className="flex justify-between">
                <span>Перемоги O:</span> 
                <span className="font-bold text-green-500">{stats.oWins}</span>
            </p>

            <p className="flex justify-between">
                <span>Нічиї:</span> 
                <span className="font-bold text-green-700">{stats.draws}</span>
            </p>
            </div>

            <button 
            onClick={resetStats}
            className="mt-6 w-full px-4 py-2 bg-green-700 text-black font-semibold rounded-lg 
                        shadow-md hover:bg-green-500 
                        hover:shadow-[0_0_15px_rgba(34,197,94,0.8)] 
                        transition duration-300"
            >
            Скинути статистику
            </button>
        </div>
        </div>
    </div>
    );
};

export default Game;