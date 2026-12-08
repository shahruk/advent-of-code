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

const findPartsOfMap = (mappings: Mappings, mappingKeys: string[]): [string[], string[], string[], number] => {
  let corners: string[] = [];
  let edges: string[] = [];
  let inners: string[] = [];
  const length = Math.sqrt(mappingKeys.length);
  mappingKeys.map(key => {
    if (mappings[key].size === 2) corners.push(key);
    if (mappings[key].size === 3) edges.push(key);
    if (mappings[key].size === 4) inners.push(key);
  });
  return [corners, edges, inners, length];
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  const mappings: Mappings = getAllPairings(userInput);
  const mappingKeys = Object.keys(mappings);
  const [corners, edges, inners, length] = findPartsOfMap(mappings, mappingKeys);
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
  let visited: {[key: string]: number} = {};
  if (point1 === point2) return paths[0];
  
  visited[point1] = 1;
  while (!results.length) {
    let newPaths: string[][] = [];
    paths.forEach((path, index) => {
      let connections = [...mappings[path[path.length - 1]]].filter(node => nodesToVisit.has(node) && (!visited[node]));
      connections.map(node => {
        const newPath = [...path, node];
        newPaths.push(newPath);
        visited[node] = newPath.length;
        if (node === point2) {
          results = newPath;
        }
      });
    })
    paths = newPaths;
  }

  return results;
};

export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  const mappings: Mappings = getAllPairings(userInput);
  const mappingKeys = Object.keys(mappings);
  const [corners, edges, inners, length] = findPartsOfMap(mappings, mappingKeys);
  const _coordinates: { [key: string]: number[] } = {
    '1': [47, 30],
    '2': [29, 59],
    '3': [56, 35]
  };

  let visited: {[key: string]: boolean } = {};
  
  const grid: string[][] = [];
  for(let i = 0; i < length; i++) {
    for(let j = 0; j < length; j++) {
      if (!grid[i]) grid[i] = [];
      grid[i][j] = '';
    }
  }

  let coordinates = [0, 0];
  let pointer = corners[0];
  grid[0][0] = corners[0];
  let movements = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  let movementDirectionPointer = 0;
  for(let iterations = 1; iterations < (length - 1) * 4; iterations++) {
    let paths = [...mappings[pointer]].filter(connection => [...corners, ...edges].includes(connection) && !visited[connection]);
    pointer = paths[0];
    visited[pointer] = true;
    coordinates = [coordinates[0] + movements[movementDirectionPointer][0], coordinates[1] + movements[movementDirectionPointer][1]];
    grid[coordinates[0]][coordinates[1]] = pointer;
    
    if (mappings[pointer].size == 2) {
      movementDirectionPointer++;
    }
  }

  console.log(grid);

  let starting = corners[0];
  let coordinateY = 0;
  let coordinateX = 0;

  grid[coordinateY][coordinateX] = starting;
  let connections = [...mappings[starting]].filter(connection => edges.includes(connection) && !visited[connection]);
  

  


  const findAllPossibleCoordinates = (path: string[]) => {
    let currentY = coordinates[path[0]][0];
    let currentX = coordinates[path[0]][1];
    let visited: {[key: string]: boolean } = {};
    let results = [[[currentY, currentX]]];
    let oldConnections = mappings[path[0]];
    
    for(let i = 1; i < path.length; i++) {
      let newResults: number[][][] = [];
      let newConnections = mappings[path[i]];
      if (results.length === 1 && i === 1) {
        results.map(possibleCoordinate => {
          newResults.push([...[[currentY, currentX]], ...[[currentY + 1, currentX]]]);
          newResults.push([...[[currentY, currentX]], ...[[currentY, currentX + 1]]]);
          newResults.push([...[[currentY, currentX]], ...[[currentY - 1, currentX]]]);
          newResults.push([...[[currentY, currentX]], ...[[currentY, currentX - 1]]]);
        });
      } else {
        results.map(possibleCoordinate => {
          let lastCoordinates = possibleCoordinate[possibleCoordinate.length - 1];
          let direction = [lastCoordinates[0] - possibleCoordinate[possibleCoordinate.length - 2][0], lastCoordinates[1] - possibleCoordinate[possibleCoordinate.length - 2][1]];
          if (newConnections.size == oldConnections.size) {
            // continue trajectory
            let exploreCoord = [lastCoordinates[0] + direction[0], lastCoordinates[1] + direction[1]];
            newResults.push([[...lastCoordinates], [...exploreCoord]]);
          } else {
            let exploreCoord = [lastCoordinates[0] + direction[1], lastCoordinates[1] + direction[0]];
            newResults.push([[...lastCoordinates], [...exploreCoord]]);
            exploreCoord = [lastCoordinates[0] - direction[1], lastCoordinates[1] - direction[0]];
            newResults.push([[...lastCoordinates], [...exploreCoord]]);
          }
        });
      }
      oldConnections = newConnections;
      results = newResults;
    }

    return results;

  };
 


  const allPoints = [...corners, ...edges, ...inners];

  // Arbitrarily define [0, 0]


  // allPoints.map(item => {
  //   let tower1 = findPathBetween(mappings, new Set(allPoints), '1', item);
  //   let tower2 = findPathBetween(mappings, new Set(allPoints), '2', item);
  //   let tower3 = findPathBetween(mappings, new Set(allPoints), '3', item);

  //   let allResults: {[key: string]: number} = {};

  //   [tower1, tower2, tower3].map(tower => findAllPossibleCoordinates(tower).map(coord => {
  //     let key = coord.join(',');
  //     if (!allResults[key]) {
  //       allResults[key] = 1;
  //     } else {
  //       allResults[key]++;
  //     }
  //   }));

  //   Object.keys(allResults).sort((a, b) => allResults[b] - allResults[a]).map(top => {
  //     if (allResults[top] > 1) console.log(allResults[top], top)
  //   })


  // });



  

  
  // console.log(findPathBetween(mappings, [...edges, ...corners], corners[0], corners[1]));

  // console.log(findPathBetween(mappings, [...edges, ...corners], corners[0], corners[2]));

  // console.log(findPathBetween(mappings, [...edges, ...corners], corners[0], corners[3]));

  // console.log('path:', nodes);

  return { result, messages: [], benchmark: performance.now() - benchmark };
};
