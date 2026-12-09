import studio206 from "eslint-config-studio-206";
import { defineConfig } from "eslint/config";

export default defineConfig([
  ...studio206,
  {
    settings: {
      next: {
        rootDir: ["apps/*/"],
      },
    },
  },
]);
