/**
 * Prettier owns formatting; ESLint owns correctness.
 *
 * Keeping the two separated (via `eslint-config-prettier`) avoids the classic
 * setup where the formatter and the linter disagree and every save toggles the
 * same line back and forth.
 *
 * @type {import("prettier").Config}
 */
const config = {
  semi: true,
  singleQuote: true,
  jsxSingleQuote: false,
  trailingComma: 'all',
  printWidth: 90,
  tabWidth: 2,
  useTabs: false,
  arrowParens: 'always',
  bracketSpacing: true,
  endOfLine: 'lf',

  /**
   * Sorts Tailwind classes into the framework's canonical order. This is not
   * cosmetic: a consistent order makes duplicate and conflicting utilities
   * visible in review instead of hiding at opposite ends of a long class list.
   *
   * `tailwindStylesheet` points the plugin at the theme so it can sort the
   * project's custom tokens (`text-body-md`, `px-gutter-lg`) correctly.
   */
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/globals.css',
  tailwindFunctions: ['cn', 'cva'],
};

export default config;
