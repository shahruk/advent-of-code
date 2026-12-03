import type { PuzzleSolutionMetadata } from "~/lib/types";

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const numbers = userInput.split('\n');
  const counters: {[key: string]: number} = {};
  numbers.map((num: string) => counters[num] ? counters[num] += 1 : counters[num] = 1);

  const priorityKeys = Object.keys(counters).sort((a: string, b: string) => {
    return counters[b] - counters[a];
  });

  let result = 1;
  priorityKeys.slice(0, 3).map(num => result *= parseInt(num))


  return { result, messages: numbers, benchmark: performance.now() - benchmark };
};

export const partTwo = (_userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  
  return { result: 0, messages: ["Not implemented yet."], benchmark: performance.now() - benchmark };
};
