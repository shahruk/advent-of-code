import { describe, expect, it } from "vitest";
import { findKnownLetters, findMinimumToComplete, isRepeatingFragment, partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("2026 day 4", () => {
  describe("isRepeatingFragment", () => {
    it("returns true when a repeating fragment is valid ", () => {
      expect(isRepeatingFragment("rgb", "rgbrgbrgbr")).toEqual(true);
      expect(isRepeatingFragment("rgbrgbrgbr", "rgbrgbrgbr")).toEqual(true);
      expect(isRepeatingFragment("rgb", "?gbrg?rgb?")).toEqual(true);
      expect(isRepeatingFragment("rg", "?gbrg?rgb?")).toEqual(false);
      expect(isRepeatingFragment("v", "?rv")).toEqual(false);
      expect(isRepeatingFragment("vr", "?rv")).toEqual(true);
      expect(isRepeatingFragment("r?r", "?x?")).toEqual(true);
      expect(
        isRepeatingFragment(
          "r?ovbrgogryybvro",
          "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r"
        )
      ).toEqual(true);
    });
  });

  describe("findKnownLetters", () => {
    it("returns known letters ", () => {
      expect(findKnownLetters("rgbrgbrgbr")).toEqual(["r", "g", "b"]);
    });
  });

  describe("findMinimumToComplete", () => {
    it("returns known letters ", () => {
      expect(findMinimumToComplete("?rv")[0].length).toEqual(2);
      expect(findMinimumToComplete("o??v???y")[0].length).toEqual(5);
      expect(findMinimumToComplete("??bg?v??")[0].length).toEqual(4);
      expect(findMinimumToComplete("??b?????")[0].length).toEqual(1);
      expect(findMinimumToComplete("???")[0].length).toEqual(1);
    });
  });
  it("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(16);
  });

  it("partTwo returns the expected result for the sample", () => {
    expect(
      partTwo(`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`).result
    ).toEqual(16);
  });
});
