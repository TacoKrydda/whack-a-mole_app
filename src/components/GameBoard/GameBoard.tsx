import React from "react";
import type { CellData } from "../../types/game";
import { GameCell } from "../GameCell/GameCell";
import "./GameBoard.scss";

interface GameBoardProps {
  grid: CellData[];
  isPlaying: boolean;
  onCellClick: (id: number) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  grid,
  isPlaying,
  onCellClick,
}) => {
  return (
    <section className="game-board" aria-label="Spelplan">
      {grid.map((cell) => (
        <GameCell
          key={cell.id}
          cell={cell}
          disabled={!isPlaying}
          onClick={onCellClick}
        />
      ))}
    </section>
  );
};
