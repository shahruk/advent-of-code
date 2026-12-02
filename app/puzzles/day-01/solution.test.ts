import { describe, expect, it } from "vitest";
import { partOne } from "./solution";
import { sampleInput } from ".";

describe("Day one", () => {
  describe("partOne", () => {
    it("returns the product of the three most common IDs in the sample", () => {
      expect(partOne(sampleInput).result).toEqual(186276);
    });
  });

  describe("partTwo", () => {
    it.todo("returns the expected result for the sample");
  });
});
