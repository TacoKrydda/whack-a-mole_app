import React from "react";
import type { CellData } from "../../types/game";
import "./GameCell.scss";

interface GameCellProps {
  cell: CellData;
  disabled: boolean;
  onClick: (id: number) => void;
}

export const GameCell: React.FC<GameCellProps> = ({
  cell,
  disabled,
  onClick,
}) => {
  const getIcon = () => {
    if (cell.content === "target") return "🐱";
    if (cell.content === "bomb") return "💣";
    return null;
  };

  const getAriaLabel = () => {
    if (cell.content === "target") return "Mål - Klicka för poäng";
    if (cell.content === "bomb") return "Bomb - Undvik";
    return "Tom ruta";
  };

  return (
    <button
      type="button"
      className={`game-cell game-cell--${cell.content}`}
      onClick={() => onClick(cell.id)}
      disabled={disabled}
      aria-label={getAriaLabel()}
    >
      <span className="game-cell__icon" aria-hidden="true">
        {getIcon()}
      </span>
    </button>
  );
};
