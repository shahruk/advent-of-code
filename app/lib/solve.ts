import type { PuzzleSolutionHandler, SolveResponse } from "~/lib/types";

/** Runs a solution and turns its output (or error) into a message the page can display. */
export const solve = (solution: PuzzleSolutionHandler, input: string): SolveResponse => {
  try {
    const { result, messages = [], benchmark } = solution(input);
    return { ok: true, result, messages, benchmark };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.toString() : `Unknown error: ${String(e)}` };
  }
};
