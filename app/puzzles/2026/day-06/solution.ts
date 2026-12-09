import type { PuzzleSolutionMetadata } from "~/lib/types";

type Mappings = { [key: string]: Set<string> };
type Shape = { corners: string[]; edges: string[]; inners: string[]; length: number };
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

const findPartsOfMap = (mappings: Mappings, mappingKeys: string[]): Shape => {
  let corners: string[] = [];
  let edges: string[] = [];
  let inners: string[] = [];
  const length = Math.sqrt(mappingKeys.length);
  mappingKeys.map((key) => {
    if (mappings[key].size === 2) corners.push(key);
    if (mappings[key].size === 3) edges.push(key);
    if (mappings[key].size === 4) inners.push(key);
  });
  return { corners, edges, inners, length };
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  const mappings: Mappings = getAllPairings(userInput);
  const mappingKeys = Object.keys(mappings);
  const { corners, edges, inners, length } = findPartsOfMap(mappings, mappingKeys);
  const midpoint = Math.floor(length / 2);
  const trackVisitedEndpoints: { [key: string]: number } = {};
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

const findPathBetween = (mappings: Mappings, nodesToVisit: Set<string>, point1: string, point2: string): string[] => {
  let results: string[] = [];
  let paths = [[point1]];
  let visited: { [key: string]: number } = {};
  if (point1 === point2) return paths[0];

  visited[point1] = 1;
  while (!results.length) {
    let newPaths: string[][] = [];
    paths.forEach((path, index) => {
      let connections = [...mappings[path[path.length - 1]]].filter((node) => nodesToVisit.has(node) && !visited[node]);
      connections.map((node) => {
        const newPath = [...path, node];
        newPaths.push(newPath);
        visited[node] = newPath.length;
        if (node === point2) {
          results = newPath;
        }
      });
    });
    paths = newPaths;
  }

  return results;
};

const generateGrid = (
  mappings: Mappings,
  targetsArr: string[],
  shape: Shape,
  startingCorner: string,
  orientation = 1
): [string[][], { [key: string]: number[] }] => {
  const foundTargets: { [key: string]: number[] } = {};
  const visited: { [key: string]: boolean } = {};
  const grid: string[][] = [];
  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape.length; j++) {
      if (!grid[i]) grid[i] = [];
      grid[i][j] = "";
    }
  }
  let coordinates = [0, 0];
  let pointer = startingCorner;
  grid[0][0] = startingCorner;
  if (targetsArr.includes(grid[0][0])) {
    foundTargets[grid[0][0]] = coordinates;
  }
  visited[pointer] = true;
  let movements = [
    [1, 0],
    [0, 1],
    [-1, 0],
    [0, -1],
  ];
  let movementDirectionPointer = 0;
  for (let iterations = 1; iterations < (shape.length - 1) * 4; iterations++) {
    let paths = [...mappings[pointer]].filter(
      (connection) => [...shape.corners, ...shape.edges].includes(connection) && !visited[connection]
    );
    if (orientation == -1 && paths.length > 1) {
      pointer = paths[1];
    } else {
      pointer = paths[0];
    }
    visited[pointer] = true;
    coordinates = [
      coordinates[0] + movements[movementDirectionPointer][0],
      coordinates[1] + movements[movementDirectionPointer][1],
    ];
    grid[coordinates[0]][coordinates[1]] = pointer;
    if (targetsArr.includes(grid[coordinates[0]][coordinates[1]])) {
      foundTargets[grid[coordinates[0]][coordinates[1]]] = coordinates;
    }
    if (mappings[pointer].size == 2) {
      movementDirectionPointer++;
    }
  }

  movementDirectionPointer = 0;
  coordinates = [
    coordinates[0] + movements[movementDirectionPointer][0],
    coordinates[1] + movements[movementDirectionPointer][1],
  ];

  while (grid[coordinates[0]][coordinates[1]] === "") {
    let nearbyPoints: string[] = [
      grid[coordinates[0] - 1][coordinates[1]],
      grid[coordinates[0] + 1][coordinates[1]],
      grid[coordinates[0]][coordinates[1] - 1],
      grid[coordinates[0]][coordinates[1] + 1],
    ].filter((item) => item);

    let connectionsToCheck = new Set(mappings[nearbyPoints[0]]);
    nearbyPoints.map((point) => {
      [...connectionsToCheck].map((item) => {
        if (!mappings[point].has(item) || visited[item]) {
          connectionsToCheck.delete(item);
        }
      });
    });
    grid[coordinates[0]][coordinates[1]] = [...connectionsToCheck][0];

    if (targetsArr.includes(grid[coordinates[0]][coordinates[1]])) {
      foundTargets[grid[coordinates[0]][coordinates[1]]] = coordinates;
    }

    visited[[...connectionsToCheck][0]] = true;

    if (
      grid[coordinates[0] + movements[movementDirectionPointer][0]][
        coordinates[1] + movements[movementDirectionPointer][1]
      ] != ""
    ) {
      movementDirectionPointer = (movementDirectionPointer + 1) % 4;
    }
    coordinates = [
      coordinates[0] + movements[movementDirectionPointer][0],
      coordinates[1] + movements[movementDirectionPointer][1],
    ];
  }

  return [grid, foundTargets];
};

export const partTwo = (
  userInput: string,
  targetKey = "2026",
  targets: { [key: string]: number[] } = {
    "1": [47, 30],
    "2": [29, 59],
    "3": [56, 35],
    "2026": [],
  }
): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = "";
  const mappings: Mappings = getAllPairings(userInput);

  const mappingKeys = Object.keys(mappings);
  const shape = findPartsOfMap(mappings, mappingKeys);

  let foundMatching = false;
  let orientation = 1;
  while (!foundMatching) {
    for (let i = 0; i < shape.corners.length; i++) {
      const [gridGenerate, foundTargets] = generateGrid(
        mappings,
        Object.keys(targets),
        shape,
        shape.corners[i],
        orientation
      );
      // Translate grid
      if (!foundTargets[1]) {
      }
      let translationY = targets[1][0] - foundTargets[1][0];
      let translationX = targets[1][1] - foundTargets[1][1];

      Object.keys(foundTargets).map((key) => {
        foundTargets[key] = [foundTargets[key][0] + translationY, foundTargets[key][1] + translationX];
      });
      if (
        foundTargets["1"].join(",") === targets["1"].join(",") &&
        foundTargets["2"].join(",") === targets["2"].join(",")
      ) {
        result = foundTargets[targetKey].join(",");
        foundMatching = true;
        i = shape.corners.length;
      }
    }
    orientation = -1;
  }

  return { result, messages: [], benchmark: performance.now() - benchmark };
};
