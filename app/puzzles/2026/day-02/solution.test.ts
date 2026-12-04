import { describe, expect, it } from "vitest";
import { calculateSteps, partOne, partTwo } from "./solution";
import { sampleInput } from ".";

// Change `it.todo` to `it` and fill in the expected answer once a part is solved.
describe("2026 day 2", () => {
  describe("calculateSteps", () => {
    it("returns the proper number of steps", () => {
      expect(calculateSteps(0, "o")).toEqual(1);
      expect(calculateSteps(1, "b")).toEqual(3);
      expect(calculateSteps(4, "b")).toEqual(6);
      expect(calculateSteps(10, "v")).toEqual(1);
      expect(calculateSteps(11, "b")).toEqual(5);
    });
  });
  it("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(16);
    expect(partOne("roygbv").result).toEqual(11);
    expect(partOne("vbgyor").result).toEqual(30);
    expect(partOne("vvvvvv").result).toEqual(35);
  });

  it("partTwo returns the expected result for the sample", () => {
    expect(partTwo("rybryb").result).toEqual(32);
    expect(partTwo("vrvbvg").result).toEqual(33);
    expect(partTwo("groovyyoyo").result).toEqual(55);
    expect(partTwo("roygbvroygbvroygbv").result).toEqual(103);
  });
});
