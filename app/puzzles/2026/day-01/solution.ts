import type { PuzzleSolutionMetadata } from "~/lib/types";

const getSortedByFrequency = (userInput: string, direction = 1) => {
  const numbers = userInput.split("\n");
  const counters: { [key: string]: number } = {};
  numbers.map((num: string) => (counters[num] ? (counters[num] += 1) : (counters[num] = 1)));

  // Sort our counters based on appearance frequency.
  // Direction of the sort is determined by direction paramter
  const priorityKeys = Object.keys(counters).sort((a: string, b: string) => {
    return direction == 1 ? counters[a] - counters[b] : counters[b] - counters[a];
  });

  return priorityKeys;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const priorityKeys = getSortedByFrequency(userInput, -1);
  let result = 1;
  priorityKeys.slice(0, 3).map((num) => (result *= parseInt(num)));
  return { result, messages: ["Keys sorted:", ...priorityKeys], benchmark: performance.now() - benchmark };
};

export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const priorityKeys = getSortedByFrequency(userInput);
  let result = 1;
  priorityKeys.slice(0, 3).map((num) => (result *= parseInt(num)));
  return { result, messages: ["Keys sorted:", ...priorityKeys], benchmark: performance.now() - benchmark };
};
