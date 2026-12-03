import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

// Paste the example input from the puzzle page here.
export const sampleInput = ``;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: `https://adventofcode.com/2026/day/2`,
    solution: partOne,
    prompt: `
--- Day 2: TODO ---
`,
    sampleInput,
  },
  {
    srcUrl: `https://adventofcode.com/2026/day/2#part2`,
    solution: partTwo,
    sampleInput,
    prompt: `--- Part Two ---`
  },
];

export default metadata;
