import type { PuzzleMetadata } from "~/lib/types";

/**
 * Every puzzle lives in `app/puzzles/<year>/day-<NN>/index.ts` and is discovered automatically.
 * The glob is lazy, so each day is split into its own chunk and only loaded when needed.
 */
const modules = import.meta.glob<{ default: PuzzleMetadata[] }>("./*/day-*/index.ts");

export type PuzzleDay = { year: number; day: number };

const PATH_PATTERN = /^\.\/(\d{4})\/day-(\d{2})\/index\.ts$/;

export const puzzleDays: PuzzleDay[] = Object.keys(modules)
  .flatMap((path) => {
    const match = path.match(PATH_PATTERN);
    return match ? [{ year: Number(match[1]), day: Number(match[2]) }] : [];
  })
  .sort((a, b) => a.year - b.year || a.day - b.day);

/** Years with at least one puzzle, newest first. */
export const years: number[] = [...new Set(puzzleDays.map((d) => d.year))].sort((a, b) => b - a);

export const daysForYear = (year: number): number[] => puzzleDays.filter((d) => d.year === year).map((d) => d.day);

export const dayFolder = (year: number, day: number) => `${year}/day-${String(day).padStart(2, "0")}`;

export const dayUrl = (year: number, day: number) => `/${year}/day/${day}`;

export const loadPuzzle = async (year: number, day: number): Promise<PuzzleMetadata[] | undefined> => {
  const load = modules[`./${dayFolder(year, day)}/index.ts`];
  return load ? (await load()).default : undefined;
};
