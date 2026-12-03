import type { Config } from "@react-router/dev/config";
import { readdirSync } from "node:fs";

const PUZZLES_DIR = "app/puzzles";

/** Every `/<year>/day/<n>` URL, found from the puzzle folders on disk. */
const puzzlePaths = (): string[] =>
  readdirSync(PUZZLES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
    .flatMap((year) =>
      readdirSync(`${PUZZLES_DIR}/${year.name}`)
        .filter((name) => /^day-\d{2}$/.test(name))
        .map((name) => `/${year.name}/day/${Number(name.slice(4))}`)
    );

export default {
  // Static site: no server at runtime. Every page is pre-rendered to HTML at build time.
  ssr: false,
  prerender: () => ["/", ...puzzlePaths()],
} satisfies Config;
