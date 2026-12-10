import { defineConfig } from "vitest/config";

process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/global-setup.mjs"],
  },
});
