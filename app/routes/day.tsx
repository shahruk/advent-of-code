import { useEffect, useState } from "react";
import { data } from "react-router";
import type { Route } from "./+types/day";
import { Button } from "~/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { SolutionArea } from "~/components/solution-area";
import { dayFolder, loadPuzzle } from "~/puzzles";
import { GITHUB_BRANCH, GITHUB_REPO_URL } from "~/lib/site";
import type { PuzzlePart, PuzzleSolutionHandler } from "~/lib/types";

// Runs at build time (pre-rendering), so only puzzle text is sent to the page, never solution code.
export async function loader({ params }: Route.LoaderArgs) {
  const year = Number(params.year);
  const day = Number(params.day);
  const puzzle = Number.isInteger(year) && Number.isInteger(day) ? await loadPuzzle(year, day) : undefined;
  if (!puzzle) throw data("Puzzle not found", { status: 404 });

  const parts: PuzzlePart[] = puzzle.map(({ srcUrl, prompt, sampleInput }) => ({ srcUrl, prompt, sampleInput }));
  return { year, day, parts };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: "Puzzle not found" }];
  return [{ title: `Day ${loaderData.day} · Advent of Code ${loaderData.year}` }];
}

export default function PuzzleDayPage({ loaderData }: Route.ComponentProps) {
  // Keying by year/day resets all per-puzzle state when navigating between days.
  return <PuzzleDay key={`${loaderData.year}-${loaderData.day}`} {...loaderData} />;
}

function PuzzleDay({ year, day, parts }: { year: number; day: number; parts: PuzzlePart[] }) {
  const sourceUrl = `${GITHUB_REPO_URL}/tree/${GITHUB_BRANCH}/app/puzzles/${dayFolder(year, day)}`;
  const [userValues, setUserValues] = useState(parts.map((part) => part.sampleInput));
  // Solution code isn't part of the pre-rendered page, so load it in the browser.
  const [solutions, setSolutions] = useState<PuzzleSolutionHandler[]>();

  useEffect(() => {
    loadPuzzle(year, day).then((puzzle) => setSolutions(puzzle?.map((part) => part.solution)));
  }, [year, day]);

  return (
    <div className="flex w-full min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="block min-h-screen w-full max-w-6xl flex-col items-center justify-between py-8 px-16 dark:bg-black sm:items-start">
        <h1 className="text-3xl mb-8 font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Advent of Code {year} · Day {day}
        </h1>
        <Tabs defaultValue="0">
          <TabsList>
            {parts.map((_part, index) => (
              <TabsTrigger key={index} value={index.toString()}>
                Part {index + 1}
              </TabsTrigger>
            ))}
          </TabsList>
          {parts.map((part, index) => (
            <TabsContent key={index} value={index.toString()}>
              <div className="mb-4 flex flex-wrap gap-2">
                <Button size="sm" asChild>
                  <a target="_blank" href={part.srcUrl} rel="noopener noreferrer">
                    Day {day} Puzzle Link
                  </a>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a target="_blank" href={sourceUrl} rel="noopener noreferrer">
                    Browse Github Puzzle Source Code
                  </a>
                </Button>
              </div>
              <div className="flex flex-col w-full justify-between align-top">
                <pre className="text-sm px-4 py-2 pb-4 border-2 border-slate-300 max-h-[50vh] block w-full overflow-scroll whitespace-break-spaces">
                  <h2 className="scroll-m-20 border-b pb-2 mb-4 text-xl font-semibold tracking-tight first:mt-0">
                    Part {index + 1}
                  </h2>
                  {part.prompt.trim()}
                </pre>
                {solutions?.[index] && (
                  <SolutionArea
                    defaultValue={userValues[index]}
                    solutionHandler={solutions[index]}
                    onUserInputChanged={(value: string) => {
                      if (value !== undefined) {
                        let newUserValues = [...userValues];
                        newUserValues[index] = value;
                        setUserValues(newUserValues);
                      }
                    }}
                  />
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
