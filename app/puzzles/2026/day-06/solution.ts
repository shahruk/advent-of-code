import type { PuzzleSolutionMetadata } from "~/lib/types";

type Mappings = { [key: string]: Set<string> };

const fillConnection = (oldMappings: Mappings, key: string, connections: string[]) => {
  let mappings = { ...oldMappings };
  if (!mappings[key]) {
    mappings[key] = new Set();
  }
  connections.map((node) => {
    mappings[key].add(node);
    if (!mappings[node]) {
      mappings[node] = new Set();
    }
    mappings[node].add(key);
  });
  return mappings;
};

export const getAllPairings = (userInput: string): Mappings => {
  let mappings: Mappings = {};
  userInput.split("\n").map((line) => {
    let fragments = line.split("-");
    let connections = fragments[1].split(",");
    mappings = fillConnection(mappings, fragments[0], connections);
  });
  return mappings;
};

const exploreLinearPath = (
  mappings: Mappings,
  nodesToExplore: string[],
  startingNode: string,
  steps: number,
  visited: { [key: string]: boolean } = {}
) => {
  let results: string[][] = [[startingNode]];
  while (steps > 0) {
    let newResults: string[][] = [];
    // Find the next step for our node
    results.map((path) => {
      let availablePaths = mappings[path[0]];
      [...availablePaths].map((node) => {
        if (visited[node] || !nodesToExplore.includes(node)) return;
        visited[node] = true;
        newResults.push([node]);
      });
    });
    results = newResults;
    steps--;
  }
  return results;
};

const exploreRecursivePath = (
  mappings: Mappings,
  nodesToExplore: string[],
  startingNode: string,
  counter: number,
  steps: number,
  visited: { [key: string]: boolean } = {}
): string[] => {
  let queue: string[] = [startingNode];
  while (counter < steps && queue.length) {
    let newQueue: string[] = [];
    queue.map((lastNode: string) => {
      let nextNodes = [...mappings[lastNode]].filter((node) => !visited[node] && nodesToExplore.includes(node));
      nextNodes.map((node) => {
        if (visited[node]) return;
        visited[node] = true;
        newQueue.push(node);
      });
    });
    queue = newQueue;
    counter++;
  }
  return queue;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  let mappings: Mappings = getAllPairings(userInput);
  const mappingKeys = Object.keys(mappings);
  let length = Math.sqrt(mappingKeys.length);
  let midpoint = Math.floor(length / 2);
  let corners = mappingKeys.filter((key) => mappings[key].size == 2);
  let edges = mappingKeys.filter((key) => mappings[key].size == 3);
  let inners = mappingKeys.filter((key) => mappings[key].size == 4);

  let trackVisitedEndpoints: { [key: string]: number } = {};
  let currentMax = 0;
  corners.map((corner) => {
    let midEdge = exploreLinearPath(mappings, [...edges], corner, midpoint);
    midEdge.map((path) => {
      let connections = [...mappings[path[path.length - 1]]].filter((node) => inners.includes(node));
      let possibleMidpoints = connections.map((node) => exploreRecursivePath(mappings, inners, node, 0, midpoint - 1));
      possibleMidpoints.map((cornerStart: string[]) => {
        cornerStart.map((item) => {
          if (!trackVisitedEndpoints[item]) trackVisitedEndpoints[item] = 1;
          else trackVisitedEndpoints[item]++;
          if (trackVisitedEndpoints[item] > currentMax) {
            currentMax = trackVisitedEndpoints[item];
            result = parseInt(item);
          }
        });
      });
    });
  });

  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (_userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
