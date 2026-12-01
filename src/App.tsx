import { useWhacAMole } from "./hooks/useWhacAMole";
import { ScoreBoard } from "./components/ScoreBoard/ScoreBoard";
import { GameBoard } from "./components/GameBoard/GameBoard";
import "./App.scss";

export default function App() {
  const {
    grid,
    score,
    timeLeft,
    lives,
    isPlaying,
    isGameOver,
    startGame,
    handleCellClick,
  } = useWhacAMole();

  return (
    <main className="app">
      <ScoreBoard score={score} timeLeft={timeLeft} lives={lives} />

      <GameBoard
        grid={grid}
        isPlaying={isPlaying}
        onCellClick={handleCellClick}
      />

      {!isPlaying && (
        <div className="app__controls">
          {isGameOver && (
            <p className="app__game-over">Spelet slut! Poäng: {score}</p>
          )}
          <button type="button" className="app__start-btn" onClick={startGame}>
            {isGameOver ? "Spela igen" : "Starta spel"}
          </button>
        </div>
      )}
    </main>
  );
}
