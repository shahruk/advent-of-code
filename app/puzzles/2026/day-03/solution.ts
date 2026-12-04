import type { PuzzleSolutionMetadata } from "~/lib/types";

const inputToGrid = (userInput:string): string[][] => {
  const results: string[][] = [];
  const splitInput = userInput.split('\n');
  splitInput.map(line => results.push([]));
  results.map((arr, index: number) => {
    const line = splitInput[index];
    for(let i = 0; i < line.length; i++) {
      arr.push(line[i]);
    }
  })
  return results;
};

const countSquaresFromPoint = (grid: string[][], startRow: number, startCol: number): number => {
  let results = 0;
  for(let column = startCol; column < grid[startRow].length; column++) {
    if (column === startCol) continue;
    let character = grid[startRow][column];
    if (character === '#') {
      let distance = column - startCol;
      if (startRow + distance >= grid.length) continue;
      if (grid[startRow + distance][startCol] === '#' && grid[startRow + distance][column] === '#') {
        results++;
      }
    }
  }
  
  return results;
};

const findSquares = (grid: string[][]): number => {
  let results = 0;
  for(let row = 0; row < grid.length; row++) {
    for(let column = 0; column < grid[row].length; column++) {
      let letter = grid[row][column];
      if (letter === '#') {
        results += countSquaresFromPoint(grid, row, column)
      }
    }
  }
  return results;
};


export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const grid = inputToGrid(userInput);
  const result = findSquares(grid);
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (_userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
