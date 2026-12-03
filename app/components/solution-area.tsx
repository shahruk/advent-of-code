import { useEffect, useRef, useState } from "react";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { runSolution, SolveCancelledError } from "~/lib/run-solution";
import type { SolveResponse } from "~/lib/types";

type Props = { year: number; day: number; part: number; sampleInput: string };

export const SolutionArea = ({ year, day, part, sampleInput }: Props) => {
  const [input, setInput] = useState(sampleInput);
  const [response, setResponse] = useState<SolveResponse>();
  const [running, setRunning] = useState(false);
  const cancelRef = useRef<() => void>(undefined);

  // Stop any running solution when leaving the page.
  useEffect(() => () => cancelRef.current?.(), []);

  const onRun = async () => {
    cancelRef.current?.();
    const run = runSolution({ year, day, part, input });
    cancelRef.current = run.cancel;
    setRunning(true);
    setResponse(undefined);
    try {
      setResponse(await run.promise);
    } catch (e) {
      if (!(e instanceof SolveCancelledError)) {
        setResponse({ ok: false, error: e instanceof Error ? e.message : String(e) });
      }
    } finally {
      if (cancelRef.current === run.cancel) {
        cancelRef.current = undefined;
        setRunning(false);
      }
    }
  };

  const onCancel = () => {
    cancelRef.current?.();
    cancelRef.current = undefined;
    setRunning(false);
  };

  return (
    <div className="mt-2 grid w-full gap-3">
      <Label className="text-md" htmlFor={`input-${part}`}>
        Your puzzle input
      </Label>
      <Textarea
        id={`input-${part}`}
        className="max-h-[50vh]"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      {running ? (
        <Button variant="outline" onClick={onCancel}>
          Running… Cancel
        </Button>
      ) : (
        <Button onClick={onRun}>Run</Button>
      )}
      {response?.ok && (
        <div>
          <div>
            Your solution is <span className="text-lg font-bold">{response.result}</span>
          </div>
          {response.benchmark !== undefined && (
            <div className="text-lg font-bold">The solution took {response.benchmark.toFixed(2)}ms</div>
          )}
          {response.messages.length > 0 && (
            <pre className="max-h-[50vh] overflow-scroll border-2 border-slate-900 text-xs text-white bg-black whitespace-break-spaces">
              {response.messages.map((line, index) => (
                <div key={index}>{line}</div>
              ))}
            </pre>
          )}
        </div>
      )}
      {response && !response.ok && <div className="text-lg font-bold text-red-900">{response.error}</div>}
    </div>
  );
};
