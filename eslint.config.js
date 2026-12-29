const js = require("@eslint/js");
const ts = require("typescript-eslint");
const svelte = require("eslint-plugin-svelte");
const globals = require("globals");

module.exports = [
  { ignores: ["public/**", "node_modules/**"] },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...svelte.configs["flat/recommended"],
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  {
    files: ["**/*.svelte"],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },
  {
    files: ["**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
];
