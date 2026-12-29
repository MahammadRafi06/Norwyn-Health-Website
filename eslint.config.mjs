import { defineConfig, globalIgnores } from "eslint/config"
import js from "@eslint/js"
import next from "@next/eslint-plugin-next"
import reactHooks from "eslint-plugin-react-hooks"
import ts from "typescript-eslint"
import globals from "globals"

export default defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "artifacts/**",
    "review/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
  js.configs.recommended,
  { files: ["**/*.mjs"], languageOptions: { globals: globals.node } },
  { files: ["scripts/review.mjs", "review-edition/navigation.mjs"], languageOptions: { globals: globals.browser } },
  { files: ["**/*.{ts,tsx}"], extends: [ts.configs.recommended] },
  {
    files: ["src/**/*.{ts,tsx}", "scripts/offline/*.tsx"],
    extends: [reactHooks.configs.flat.recommended, next.configs["core-web-vitals"]],
  },
])
