import type { PuzzleSolutionMetadata } from "~/lib/types";

const letters = ["r", "o", "y", "g", "b", "v"];

export const calculateSteps = (currentPosition = 0, color = "r"): number => {
  let numIndex = letters.indexOf(color);
  let position = currentPosition % letters.length;
  let steps = 0;
  // We passed it
  if (position >= numIndex) {
    steps = letters.length - position + numIndex;
  } else {
    steps = numIndex - position;
  }
  return steps;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  for (let i = 0; i < userInput.length; i++) {
    result += calculateSteps(result, userInput[i]);
  }
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;

  let nextLetterIndex = 0;
  let nextSteps = 0;
  let remainingLetters = [...userInput];
  let completedLetters = [];
  while (remainingLetters.length) {
    // Greedy search algorithm to find the next largest letter
    for (let i = 0; i < remainingLetters.length; i++) {
      if (calculateSteps(result, remainingLetters[i]) >= nextSteps) {
        nextSteps = calculateSteps(result, remainingLetters[i]);
        nextLetterIndex = i;
      }
    }

    // Keep track of what was used
    completedLetters.push(remainingLetters[nextLetterIndex]);
    remainingLetters.splice(nextLetterIndex, 1);
    result += nextSteps;
    // Reset so old values are not used for comparison
    nextLetterIndex = 0;
    nextSteps = 0;
  }

  return {
    result,
    messages: [`${userInput} was converted to ${completedLetters.join("")}`],
    benchmark: performance.now() - benchmark,
  };
};
