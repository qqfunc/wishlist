import { defineConfig } from "oxlint"

export default defineConfig({
  categories: { correctness: "error" },
  jsPlugins: ["@stylexjs/eslint-plugin"],
  options: { typeAware: true },
  overrides: [{ files: ["*.config.ts"], rules: { "import/no-default-export": "off" } }],
  plugins: ["react", "react-perf", "import", "jsx-a11y"],
})
