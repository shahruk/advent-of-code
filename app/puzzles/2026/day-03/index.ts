import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

// Paste the example input from the puzzle page here.
export const sampleInput = `#...#
.....
.....
.....
#...#`;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: `https://adventofcode.com/2026/day/3`,
    solution: partOne,
    prompt: `
--- Day 3: Foggy Forest ---
`,
    sampleInput,
  },
  {
    srcUrl: `https://adventofcode.com/2026/day/3#part2`,
    solution: partTwo,
    prompt: `
--- Part Two ---
`,
    sampleInput,
  },
];

export default metadata;
