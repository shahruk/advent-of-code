// Creates the files for a new puzzle day.
// Usage: npm run new-day <day>          (uses the current year)
//        npm run new-day <year> <day>
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2).map(Number);
const [year, day] = args.length === 1 ? [new Date().getFullYear(), args[0]] : args;

if (!Number.isInteger(year) || year < 2015 || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run new-day <day>  or  npm run new-day <year> <day>");
  process.exit(1);
}

const dir = `app/puzzles/${year}/day-${String(day).padStart(2, "0")}`;
if (existsSync(dir)) {
  console.error(`${dir} already exists.`);
  process.exit(1);
}

const files = {
  "index.ts": `import type { PuzzleMetadata } from "~/lib/types";
import { partOne, partTwo } from "./solution";

// Paste the example input from the puzzle page here.
export const sampleInput = \`\`;

const metadata: PuzzleMetadata[] = [
  {
    srcUrl: \`https://adventofcode.com/${year}/day/${day}\`,
    solution: partOne,
    prompt: \`
--- Day ${day}: TODO ---
\`,
    sampleInput,
  },
  {
    srcUrl: \`https://adventofcode.com/${year}/day/${day}#part2\`,
    solution: partTwo,
    prompt: \`
--- Day ${day}: TODO ---
\`,
    sampleInput,
  },
];

export default metadata;
`,
  "solution.ts": `import type { PuzzleSolutionMetadata } from "~/lib/types";

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (_userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
`,
  "solution.test.ts": `import { describe, expect, it } from "vitest";
import { partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("${year} day ${day}", () => {
  it.todo("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(undefined);
  });

  it.todo("partTwo returns the expected result for the sample", () => {
    expect(partTwo(sampleInput).result).toEqual(undefined);
  });
});
`,
};

mkdirSync(dir, { recursive: true });
for (const [name, contents] of Object.entries(files)) writeFileSync(`${dir}/${name}`, contents);
console.log(`Created ${dir}. It will appear in the sidebar automatically.`);
