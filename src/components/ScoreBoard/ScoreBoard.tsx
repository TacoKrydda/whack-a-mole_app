import React from "react";
import "./ScoreBoard.scss";

interface ScoreBoardProps {
  score: number;
  timeLeft: number;
  lives: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  timeLeft,
  lives,
}) => {
  return (
    <header className="scoreboard" aria-label="Poängställning">
      <div className="scoreboard__item">
        <span>SCORE:</span> <strong>{score}</strong>
      </div>
      <div className="scoreboard__item">
        <span>TIME:</span> <strong>{timeLeft}s</strong>
      </div>
      <div className="scoreboard__item" aria-label={`Liv kvar: ${lives}`}>
        <span>LIVES:</span>
        <span className="scoreboard__hearts">
          {"♥".repeat(lives)}
          {"♡".repeat(Math.max(0, 3 - lives))}
        </span>
      </div>
    </header>
  );
};
