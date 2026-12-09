# Advent of Code

My [Advent of Code](https://adventofcode.com/) solutions, starting with 2025, as a website where you can run each solution in your browser with your own puzzle input.

I was greatly inspired by [Fredrik Fornwall's](https://aoc.fornwall.net/) online solutions that let you plug in your input to get the answer.

## Code Architecture

The website is built with [React Router and shadcn](https://ui.shadcn.com/docs/installation/react-router). Each puzzle lives in `app/puzzles/<year>/day-<NN>/`, for example `app/puzzles/2025/day-01/`. Each folder contains:

- `index.ts`: the puzzle metadata (title, write-up, puzzle link and sample input) shown on the website
- `solution.ts`: the solution code
- `solution.test.ts`: the tests for the solution code

Puzzle folders are discovered automatically. Adding a folder adds the day to the sidebar, the home page and the build. There is no list to update.

Each `solution.ts` exports a `partOne` and `partTwo` function that takes the puzzle input as a string and returns:

- `result`: the answer to enter on the Advent of Code website
- `messages` (optional): log lines that walk through the solution step by step
- `benchmark`: how long the solution took in milliseconds, which the website displays

Solutions run directly in the page when you press Run, so `console.log` output appears in the browser console.

## Commands

| Command                                | What it does                                   |
| -------------------------------------- | ---------------------------------------------- |
| `npm run dev`                          | Start the development server                   |
| `npm run new-day 3`                    | Create the files for day 3 of the current year |
| `npm run new-day 2026 3`               | Create the files for day 3 of a specific year  |
| `npm run test app/puzzles/2026/day-01` | Run the tests for one day in watch mode        |
| `npm run test:run`                     | Run every test once                            |
| `npm run format`                       | Run Prettier and ESLint fixes                  |
| `npm run lint:fix`                     | Fix ESLint issues                              |
| `npm run typecheck`                    | Check TypeScript types                         |
| `npm run build`                        | Build the static site into `build/client`      |

## Adding a day

1. Run `npm run new-day <day>`.
2. Paste the example input into `sampleInput` in `index.ts` and replace the title and write-up placeholders.
3. Write `partOne` and `partTwo` in `solution.ts`.
4. In `solution.test.ts`, change `it.todo` to `it` and fill in the expected answers from the puzzle text.

## Deployment

The site is hosted on Cloudflare as a static-assets Worker, connected directly to this GitHub repository. Every push to the `release` branch triggers a production deploy.

Cloudflare build settings:

- Production branch: `release`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

`wrangler.jsonc` tells Cloudflare to upload `build/client` as static files. Without it, `wrangler deploy` auto-detects React Router and tries to build a server-rendered app, which fails because this site is static.

Every page (the home page and each year/day) is pre-rendered to its own HTML file at build time, so puzzle URLs like `/2025/day/1` load directly and work on refresh. Unknown URLs fall back to `404.html`, which shows the site's "not found" page.

## AI Usage

The initial 2025 application was completely written by hand. This year (2026) I used AI to update the website so there's less boilerplate when implementing each day's puzzles. The solutions continue to be written 100% by hand.
