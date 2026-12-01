import { useState, useEffect, useCallback } from "react";
import type { CellData } from "../types/game";
import { createEmptyGrid, getRandomGridIndex } from "../utils/gameHelpers";

const GRID_SIZE = 16;
const INITIAL_TIME = 30;
const INITIAL_LIVES = 3;

export const useWhacAMole = () => {
  const [grid, setGrid] = useState<CellData[]>(() =>
    createEmptyGrid(GRID_SIZE),
  );
  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_TIME);
  const [lives, setLives] = useState<number>(INITIAL_LIVES);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const isGameOver = !isPlaying && (timeLeft === 0 || lives === 0);

  const startGame = useCallback(() => {
    setGrid(createEmptyGrid(GRID_SIZE));
    setScore(0);
    setTimeLeft(INITIAL_TIME);
    setLives(INITIAL_LIVES);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const spawnRate = Math.max(400, 1000 - Math.floor(score / 100) * 50);

    const spawner = setInterval(() => {
      setGrid(() => {
        const nextGrid = createEmptyGrid(GRID_SIZE);
        const randomIndex = getRandomGridIndex(GRID_SIZE);
        const isBomb = Math.random() < 0.25;

        nextGrid[randomIndex].content = isBomb ? "bomb" : "target";
        return nextGrid;
      });
    }, spawnRate);

    return () => clearInterval(spawner);
  }, [isPlaying, score]);

  const handleCellClick = (id: number) => {
    if (!isPlaying) return;

    const clickedCell = grid[id];
    if (clickedCell.content === "empty") return;

    if (clickedCell.content === "target") {
      setScore((prev) => prev + 100);
    } else if (clickedCell.content === "bomb") {
      setLives((prev) => {
        const nextLives = prev - 1;
        if (nextLives <= 0) setIsPlaying(false);
        return nextLives;
      });
    }

    setGrid((prevGrid) =>
      prevGrid.map((cell) =>
        cell.id === id ? { ...cell, content: "empty" } : cell,
      ),
    );
  };

  return {
    grid,
    score,
    timeLeft,
    lives,
    isPlaying,
    isGameOver,
    startGame,
    handleCellClick,
  };
};
