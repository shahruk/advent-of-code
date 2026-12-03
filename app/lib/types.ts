export type PuzzleSolutionMetadata = {
  result: string | number;
  messages?: string[];
  /** How long the solution took, in milliseconds, measured by the solution itself. */
  benchmark?: number;
};

export type PuzzleSolutionHandler = {
  (userInput: string): PuzzleSolutionMetadata;
};

export type PuzzleMetadata = {
  srcUrl: string;
  prompt: string;
  solution: PuzzleSolutionHandler;
  sampleInput: string;
};

/** The parts of a puzzle that are safe to send to the page (no solution code). */
export type PuzzlePart = Omit<PuzzleMetadata, "solution">;

export type SolveRequest = { year: number; day: number; part: number; input: string };

export type SolveResponse =
  | { ok: true; result: string | number; messages: string[]; benchmark?: number }
  | { ok: false; error: string };
