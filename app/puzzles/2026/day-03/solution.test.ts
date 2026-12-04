import { describe, expect, it } from "vitest";
import { partOne, partTwo } from "./solution";
import { sampleInput } from ".";

describe("2026 day 3", () => {
  it("partOne returns the expected result for the sample", () => {
    expect(partOne(sampleInput).result).toEqual(1);
    expect(
      partOne(`.#..#
.....
.....
.#..#
.....`).result
    ).toEqual(1);

    expect(
      partOne(`.....
.....
.##..
.##..
.....`).result
    ).toEqual(1);

    expect(
      partOne(`#.###
.##.#
##.##
.#.#.
.##.#`).result
    ).toEqual(1);

    expect(
      partOne(`#..#
.##.
.##.
#..#`).result
    ).toEqual(2);

    expect(
      partOne(`#...#
.....
..#.#
.....
#.#.#`).result
    ).toEqual(2);

    expect(
      partOne(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`).result
    ).toEqual(2);

    expect(
      partOne(`.##..
.##.#
.....
#.##.
..##.`).result
    ).toEqual(2);

    expect(
      partOne(`#.#.#
.....
#.#.#
.....
#.#.#`).result
    ).toEqual(5);

    expect(
      partOne(`#####
#####
#####
#####
#####`).result
    ).toEqual(30);
  });

  it.only("partTwo returns the expected result for the sample", () => {
    expect(partTwo(sampleInput).result).toEqual(1);

    expect(
      partTwo(`#...#
.....
.....
.....
#...#`).result
    ).toEqual(1);

    expect(
      partTwo(`.#...
....#
.....
#....
...#.`).result
    ).toEqual(1);

    expect(
      partTwo(`..#..
.....
#...#
.....
..#..`).result
    ).toEqual(1);

    expect(
      partTwo(`....#..
.......
#......
.......
......#
.......
..#....`).result
    ).toEqual(1);

    expect(
      partTwo(`#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`).result
    ).toEqual(6);

    expect(
      partTwo(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`).result
    ).toEqual(6);

    expect(
      partTwo(`#.###
.##.#
##.##
.#.#.
.##.#`).result
    ).toEqual(5);

    expect(
      partTwo(`#######
#######
#######
#######
#######
#######
#######`).result
    ).toEqual(196);
  });
});
