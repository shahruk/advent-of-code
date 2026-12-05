import { describe, expect, it } from "vitest";
import { calculateButtonPress, partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("2026 day 5", () => {
  describe("calculateButtonPress", () => {
    it("[3] replaces 0 with 3", () => {
      expect(calculateButtonPress("[3]", 0)).toEqual(3);
    });

    it.only("[3] appends 3 to 3", () => {
      expect(calculateButtonPress("[3]", 3)).toEqual(33);
    });

    it("[*11] leaves 0 as 0", () => {
      expect(calculateButtonPress("[*11]", 0)).toEqual(0);
    });

    it("[*11] multiplies 123 by 11", () => {
      expect(calculateButtonPress("[*11]", 123)).toEqual(1353);
    });

    it("[/7] divides 118 by 7, rounded down", () => {
      expect(calculateButtonPress("[/7]", 118)).toEqual(16);
    });

    it("[/7] divides 16 by 7, rounded down", () => {
      expect(calculateButtonPress("[/7]", 16)).toEqual(2);
    });

    it("[1->8] replaces every 1 in 101 with 8", () => {
      expect(calculateButtonPress("[1->8]", 101)).toEqual(808);
    });

    it("[0->8] replaces 0 with 8", () => {
      expect(calculateButtonPress("[0->8]", 0)).toEqual(8);
    });

    it("[oct] converts 123 to octal", () => {
      expect(calculateButtonPress("[oct]", 123)).toEqual(173);
    });

    it("[oct] converts 173 to octal", () => {
      expect(calculateButtonPress("[oct]", 173)).toEqual(255);
    });

    it("[bksp] removes the rightmost digit of 26", () => {
      expect(calculateButtonPress("[bksp]", 26)).toEqual(2);
    });

    it("[bksp] turns a single digit into 0", () => {
      expect(calculateButtonPress("[bksp]", 2)).toEqual(0);
    });

    it("[bksp] leaves 0 as 0", () => {
      expect(calculateButtonPress("[bksp]", 0)).toEqual(0);
    });
  });

  it("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(4268);
  });

  it.todo("partTwo returns the expected result for the sample", () => {
    expect(partTwo(sampleInput).result).toEqual(undefined);
  });
});
