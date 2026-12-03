import type { SolveRequest, SolveResponse } from "~/lib/types";

export class SolveCancelledError extends Error {
  constructor() {
    super("Cancelled");
  }
}

/**
 * Runs a solution in a fresh Web Worker so slow puzzles don't freeze the page.
 * `cancel()` terminates the worker immediately.
 */
export const runSolution = (request: SolveRequest): { promise: Promise<SolveResponse>; cancel: () => void } => {
  const worker = new Worker(new URL("../workers/solver.worker.ts", import.meta.url), { type: "module" });
  let rejectPromise: (reason: Error) => void = () => {};

  const promise = new Promise<SolveResponse>((resolve, reject) => {
    rejectPromise = reject;
    worker.onmessage = (event: MessageEvent<SolveResponse>) => {
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = (event) => {
      worker.terminate();
      reject(new Error(event.message || "The solution crashed. Check your browser console for details."));
    };
  });

  worker.postMessage(request);

  return {
    promise,
    cancel: () => {
      worker.terminate();
      rejectPromise(new SolveCancelledError());
    },
  };
};
