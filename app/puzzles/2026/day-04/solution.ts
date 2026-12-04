import type { PuzzleSolutionMetadata } from "~/lib/types";

export const isRepeatingFragment = (needle: string, haystack: string): boolean => {
  let result = true;
  let pointer = 0;
  while (pointer < haystack.length) {
    let needlePointer = pointer % needle.length;
    if (needle[needlePointer] == "?") {
      if (haystack[pointer] !== "?") {
        needle = `${needle.slice(0, needlePointer)}${haystack[pointer]}${needle.slice(needlePointer + 1)}`
      }
      pointer++;
    } else if (haystack[pointer] == "?") pointer++;
    else if (needle[needlePointer] !== haystack[pointer]) {
      result = false;
      pointer = haystack.length;
    } else {
      pointer++;
    }
  }
  return result;
};

export const findKnownLetters = (str: string): string[] => {
  let results = [];
  const known: { [key: string]: boolean } = {};
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== "?" && !known[str[i]]) {
      known[str[i]] = true;
      results.push(str[i]);
    }
  }
  return results;
};

export const findMinimumToComplete = (haystack: string): string[] => {
  let result: string[] = [];
  let knownLetters = findKnownLetters(haystack);
  let candidates: string[] = [];
  if (!knownLetters.length) return ["r"];
  for (let i = 0; i < haystack.length; i++) {
    let newCandidates: string[] = [];
    if (haystack[i] === "?") {
      if (!candidates.length) {
        knownLetters.map((letter) => newCandidates.push(letter));
      } else {
        candidates.map((candidate) => {
          newCandidates.push(candidate + haystack[i]);
          // knownLetters.map((letter) => newCandidates.push(candidate + letter));
        });
      }
    } else {
      if (!candidates.length) {
        newCandidates.push(haystack[i]);
      } else {
        candidates.map((candidate) => {
          newCandidates.push(candidate + haystack[i]);
        });
      }
    }
    candidates = newCandidates;
    candidates.map((candidate) => {
      if (isRepeatingFragment(candidate, haystack)) {
        result.push(candidate);
      }
    });
    
    if (result.length) {
      i = haystack.length;
    }
  }

  return result;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let allStrings = userInput.split("\n");
  const result = allStrings.reduce((acc, str) => {
    const answers = findMinimumToComplete(str);
    if (answers[0]) acc += answers[0].length;
    return acc;
  }, 0);
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const answers = findMinimumToComplete(userInput.split('\n').join(''));
  const result = answers[0].length;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
