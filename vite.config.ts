import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  worker: {
    // ES module workers so the solver can lazy-load each day's solution.
    format: "es",
    plugins: () => [tsconfigPaths()],
  },
});
