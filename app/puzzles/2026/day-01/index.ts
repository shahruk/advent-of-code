import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

export const sampleInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: `https://adventofcode.com/2026/day/1`,
    solution: partOne,
    prompt: `
--- Day 1: Dusty Shed ---
`,
    sampleInput,
  },
  {
    srcUrl: `https://adventofcode.com/2026/day/1#part2`,
    solution: partTwo,
    sampleInput,
    prompt: `--- Part Two ---`,
  },
];

export default metadata;
