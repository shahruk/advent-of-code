import type { PuzzleSolutionMetadata } from "~/lib/types";

const letters = ['r','o','y','g','b','v'];

export const calculateSteps = (currentPosition = 0, color = 'r'): number => {
  let numIndex = letters.indexOf(color);
  let position = currentPosition % letters.length;
  let steps = 0;
  // We passed it
  if (position >= numIndex) {
    steps = (letters.length - position) + numIndex;
  } else {
    steps = numIndex - position;
  }
  return steps;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  for(let i = 0; i < userInput.length; i++) {
    result += calculateSteps(result, userInput[i]);
  }
  return { result, messages: [], benchmark: performance.now() - benchmark };
};


export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
