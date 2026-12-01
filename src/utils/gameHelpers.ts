import type { CellData } from "../types/game";

export const createEmptyGrid = (size: number): CellData[] => {
  return Array.from({ length: size }, (_, index) => ({
    id: index,
    content: "empty",
  }));
};

export const getRandomGridIndex = (max: number): number => {
  return Math.floor(Math.random() * max);
};
