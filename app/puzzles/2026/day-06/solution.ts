import type { PuzzleSolutionMetadata } from "~/lib/types";

type Mappings = {[key: string]: Set<string>};

const fillConnection = (oldMappings: Mappings, key: string, connections: string[]) => {
  let mappings = {...oldMappings};
  if (!mappings[key]) {
    mappings[key] = new Set();
  }
  connections.map(node => {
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
  userInput.split('\n').map(line => {
    let fragments = line.split('-');
    let connections = fragments[1].split(',');
    mappings = fillConnection(mappings, fragments[0], connections);
  });
  return mappings;
}

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  let largestKey: string = '';
  let mappings: Mappings = getAllPairings(userInput);


  Object.keys(mappings).map(key => {
    if (!largestKey.length || mappings[key].size > mappings[largestKey].size) {
      largestKey = key;
    }
  });

  console.log('largest:', largestKey)
  result = parseInt(largestKey);

  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (_userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
