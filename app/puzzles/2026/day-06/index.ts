import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

// Paste the example input from the puzzle page here.
export const sampleInput = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: `https://adventofcode.com/2026/day/6`,
    solution: partOne,
    prompt: `
--- Day 6: Obscured Airfield ---
`,
    sampleInput,
  },
  {
    srcUrl: `https://adventofcode.com/2026/day/6#part2`,
    solution: partTwo,
    prompt: `
--- Day 6: Part Two ---
`,
    sampleInput,
  },
];

export default metadata;
