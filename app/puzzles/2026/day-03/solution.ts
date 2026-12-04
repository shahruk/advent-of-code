import type { PuzzleSolutionMetadata } from "~/lib/types";

const inputToGrid = (userInput: string): string[][] => {
  const results: string[][] = [];
  const splitInput = userInput.split("\n");
  splitInput.map((line) => results.push([]));
  results.map((arr, index: number) => {
    const line = splitInput[index];
    for (let i = 0; i < line.length; i++) {
      arr.push(line[i]);
    }
  });
  return results;
};

const countSquaresFromPoint = (grid: string[][], startRow: number, startCol: number): number => {
  let results = 0;
  for (let column = startCol; column < grid[startRow].length; column++) {
    if (column === startCol) continue;
    let character = grid[startRow][column];
    if (character === "#") {
      let distance = column - startCol;
      if (startRow + distance >= grid.length) continue;
      if (grid[startRow + distance][startCol] === "#" && grid[startRow + distance][column] === "#") {
        results++;
      }
    }
  }

  return results;
};

const findStartingCorners = (grid: string[][]): number[][] => {
  let results = [];
  for (let row = 0; row < grid.length; row++) {
    for (let column = 0; column < grid[row].length; column++) {
      let letter = grid[row][column];
      if (letter === "#") {
        results.push([row, column]);
      }
    }
  }
  return results;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const grid = inputToGrid(userInput);
  const corners = findStartingCorners(grid);
  let result = 0;
  corners.map((corner) => {
    result += countSquaresFromPoint(grid, corner[0], corner[1]);
  });
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const grid = inputToGrid(userInput);
  const corners = findStartingCorners(grid);
  const remainingVisits = [...corners];
  const visited = {};
  let result = 0;
  corners.map((corner) => {
    remainingVisits.map((corner2) => {
      if (corner2[0] === corner[0] && corner2[1] === corner[1]) return;
      if (grid[corner2[0]][corner2[1]] !== "#" || corner2[1] < corner[1]) return;
      const rowDiff = corner2[0] - corner[0];
      const colDiff = corner2[1] - corner[1];
      const corner3Row = corner[0] + colDiff;
      const corner3Col = corner[1] - rowDiff;

      const corner4Row = corner2[0] + colDiff;
      const corner4Col = corner2[1] - rowDiff;

      if (!grid[corner3Row] || !grid[corner3Row][corner3Col] || !grid[corner4Row] || !grid[corner4Row][corner4Col])
        return;
      const corner3 = [corner3Row, corner3Col];
      const corner4 = [corner4Row, corner4Col];
      if (grid[corner3[0]][corner3[1]] === "#" && grid[corner4[0]][corner4[1]] === "#") {
        grid[corner[0]][corner[1]] = "."; // Remove this evaluated point
        result++;
      }
    });
  });

  return { result, messages: [], benchmark: performance.now() - benchmark };
};
