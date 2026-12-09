import { describe, expect, it } from "vitest";
import { getAllPairings, partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("2026 day 6", () => {
  describe("getAllPairings", () => {
    it("returns the correct value", () => {
      expect(getAllPairings(sampleInput)).toEqual({
        "1": new Set(["4", "6", "3"]),
        "2": new Set(["5", "9"]),
        "3": new Set(["1", "8"]),
        "4": new Set(["1", "9"]),
        "5": new Set(["7", "6", "2"]),
        "6": new Set(["9", "8", "1", "5"]),
        "7": new Set(["8", "5"]),
        "8": new Set(["7", "6", "3"]),
        "9": new Set(["6", "2", "4"]),
      });
    });
  });
  it("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(6);
  });

  it("partTwo returns the expected result for the sample", () => {
    expect(
      partTwo(
        `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`,
        "7",
        {
          "1": [11, 20],
          "2": [10, 22],
          "3": [12, 20],
          "7": [],
        }
      ).result
    ).toEqual(`12,22`);
  });
  2;
});
