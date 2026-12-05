import type { PuzzleSolutionMetadata } from "~/lib/types";

export const calculateButtonPress = (button: string, value: number): number => {
  let result = value;
  button = button.slice(1, -1);
  if (button[0] === '*') {
    if (value === 0) return result;
    result *= parseInt(button.slice(1));
  } else if (button[0] === '/') {
    result = Math.floor(value / parseInt(button.slice(1)));
  } else if (button.includes('->')) {
    let digitsToUse = button.split('->');
    result =  parseInt(value.toString().replaceAll(digitsToUse[0], digitsToUse[1]));
  } else if (button === 'oct') {
    result =  parseInt(value.toString(8));
  } else if (button === 'bksp') {
    if (value.toString().length > 1) result = parseInt(value.toString().slice(0, -1));
    else result =  0;
  } else {
    if (value == 0) result = parseInt(button);
    else result = parseInt(`${value}${button}`);
  }

  return result;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const buttons = userInput.split(' ');
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (_userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  let result = 0;
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
