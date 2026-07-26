import { defineConfig } from "oxfmt"

export default defineConfig({
  ignorePatterns: ["**/dist/**", "apm.lock.yaml"],
  objectWrap: "collapse",
  overrides: [{ files: ["*.json"], options: { objectWrap: "preserve" } }],
  semi: false,
  sortImports: true,
})
