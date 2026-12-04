import { describe, expect, it } from "vitest";
import { partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("2026 day 4", () => {
  it("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(16);
  });

  it.todo("partTwo returns the expected result for the sample", () => {
    expect(partTwo(sampleInput).result).toEqual(undefined);
  });
});
