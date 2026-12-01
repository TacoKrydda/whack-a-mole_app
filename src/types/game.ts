export type CellContent = "empty" | "target" | "bomb";

export interface CellData {
  id: number;
  content: CellContent;
}
