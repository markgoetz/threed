/** Column and row of the Cell at `cell` in a `size`×`size` world; Cells are stored row by row. */
export function cellToXY(cell: number, size: number): { x: number; y: number } {
  return { x: cell % size, y: Math.floor(cell / size) };
}
