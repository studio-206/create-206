import studio206 from "eslint-config-studio-206";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["apps/cms/**"]),
  ...studio206,
  {
    settings: {
      next: {
        rootDir: ["apps/*/"],
      },
    },
  },
]);
