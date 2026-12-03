/// <reference lib="webworker" />
import { solve } from "~/lib/solve";
import type { SolveRequest, SolveResponse } from "~/lib/types";
import { loadPuzzle } from "~/puzzles";

self.onmessage = async (event: MessageEvent<SolveRequest>) => {
  const { year, day, part, input } = event.data;
  let response: SolveResponse;
  try {
    const puzzle = (await loadPuzzle(year, day))?.[part];
    response = puzzle
      ? solve(puzzle.solution, input)
      : { ok: false, error: `No solution found for ${year} day ${day} part ${part + 1}.` };
  } catch (e) {
    response = { ok: false, error: e instanceof Error ? e.toString() : String(e) };
  }
  self.postMessage(response);
};
