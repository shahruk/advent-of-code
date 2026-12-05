import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

// Paste the example input from the puzzle page here.
export const sampleInput = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: `https://adventofcode.com/2026/day/5`,
    solution: partOne,
    prompt: `
--- Day 5: Rhythmic Factory ---
`,
    sampleInput,
  },
  {
    srcUrl: `https://adventofcode.com/2026/day/5#part2`,
    solution: partTwo,
    prompt: `
--- Day 5: Part Two ---
`,
    sampleInput,
  },
];

export default metadata;
