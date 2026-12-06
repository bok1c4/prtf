import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests: pure functions and files on disk, no browser. Each test names
// the requirement of site/SPEC.md in the portfolio workspace that it proves.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    include: ["tests/unit/**/*.test.ts", "tests/build/**/*.test.ts"],
    environment: "node",
  },
});
