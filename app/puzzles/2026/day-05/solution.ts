import type { PuzzleSolutionMetadata } from "~/lib/types";

export const calculateButtonPress = (button: string, value: number): number => {
  let result = value;
  button = button.slice(1, -1);
  if (button[0] === "*") {
    if (value === 0) return result;
    result *= parseInt(button.slice(1));
  } else if (button[0] === "/") {
    result = Math.floor(value / parseInt(button.slice(1)));
  } else if (button.includes("->")) {
    let digitsToUse = button.split("->");
    result = parseInt(value.toString().replaceAll(digitsToUse[0], digitsToUse[1]));
  } else if (button === "oct") {
    result = parseInt(value.toString(8));
  } else if (button === "bksp") {
    if (value.toString().length > 1) result = parseInt(value.toString().slice(0, -1));
    else result = 0;
  } else {
    if (value == 0) result = parseInt(button);
    else result = parseInt(`${value}${button}`);
  }

  return result;
};

export const partOne = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const buttons = userInput.split(" ");
  const queue: string[][] = buttons.map((button) => [button]);
  const allDigits: { [key: string]: boolean } = {};
  while (queue.length > 0) {
    const buttonPress = queue.pop() as string[];
    if (buttonPress.length === 3) {
      let value = 0;
      while (buttonPress.length) {
        const button = buttonPress.shift() as string;
        value = calculateButtonPress(button, value);
        allDigits[value] = true;
      }
    } else buttons.map((button) => queue.push([...buttonPress, button]));
  }
  let result = 0;
  Object.keys(allDigits).map((key) => (result += parseInt(key)));
  return { result, messages: [], benchmark: performance.now() - benchmark };
};

export const partTwo = (userInput: string): PuzzleSolutionMetadata => {
  const benchmark = performance.now();
  const buttons = userInput.split(" ");
  const queue: string[][] = buttons.map((button) => [button]);
  const allDigits: { [key: string]: boolean } = {};
  let iterations = 0;
  while (queue.length > 0) {
    const buttonPress = queue.pop() as string[];
    const buttonsPressedSaved = [...buttonPress];
    let value = 0;
    // calculate the current value
    while (buttonPress.length) {
      const button = buttonPress.shift() as string;
      value = calculateButtonPress(button, value);
      allDigits[value] = true;
    }
    buttons.map((button) => {
      let nextValue = calculateButtonPress(button, value);
      if (nextValue.toString().length > 4 || allDigits[nextValue]) return;
      allDigits[nextValue] = true;
      queue.push([...buttonsPressedSaved, button]);
    });
  }
  let result = 0;
  Object.keys(allDigits).map((key) => (result += parseInt(key)));
  return { result, messages: [], benchmark: performance.now() - benchmark };
};
