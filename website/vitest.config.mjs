import { defineConfig } from "vitest/config";

const alias = { "@": import.meta.dirname + "/src" };

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["src/tests/unit/**/*.test.{ts,tsx}"],
    coverage: {
      reporter: ["text", "html"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/tests/**", "src/**/*.d.ts"],
    },
  },
  resolve: { alias },
});
