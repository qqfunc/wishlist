import { defineConfig } from "oxlint"

export default defineConfig({
  overrides: [
    {
      files: ["src/**/*.ts", "src/**/*.tsx"],
      jsPlugins: [{ name: "stylex", specifier: "@stylexjs/eslint-plugin" }],
      plugins: [
        "eslint",
        "typescript",
        "unicorn",
        "react",
        "react-perf",
        "oxc",
        "import",
        "jsx-a11y",
        "promise",
      ],
    },
    {
      files: ["tests/**/*.test.ts"],
      plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "vitest"],
    },
  ],
})
