import { describe, expect, it } from "vitest";
import { partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("Day one", () => {
  describe("partOne", () => {
    it("returns the product of the three most common IDs in the sample", () => {
      expect(partOne(sampleInput).result).toEqual(186276);
    });
  });

  describe("partTwo", () => {
    it("returns the product of the three least common IDs in the sample", () => {
      expect(partTwo(sampleInput).result).toEqual(193050);
    });
  });
});
