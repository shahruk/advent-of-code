import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

// Paste the example input from the puzzle page here.
export const sampleInput = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: `https://adventofcode.com/2026/day/4`,
    solution: partOne,
    prompt: `
--- Day 4: Perilous Pier ---
`,
    sampleInput,
  },
  {
    srcUrl: `https://adventofcode.com/2026/day/4#part2`,
    solution: partTwo,
    prompt: `
--- Part Two ---
`,
    sampleInput,
  },
];

export default metadata;
