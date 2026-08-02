/**
 * Runs on staged files only, so commit time stays proportional to the size of
 * the change rather than the size of the repository.
 *
 * Type checking is intentionally absent here: `tsc` cannot be scoped to a file
 * list without losing cross-file correctness, and running a full project check
 * on every commit is too slow to survive contact with a real workflow. That
 * check belongs in CI and in the `typecheck` script.
 *
 * @type {import("lint-staged").Configuration}
 */
const config = {
  '*.{ts,tsx}': ['eslint --max-warnings=0 --fix', 'prettier --write'],
  '*.{js,mjs,cjs}': ['eslint --max-warnings=0 --fix', 'prettier --write'],
  '*.{json,css,md}': ['prettier --write'],
};

export default config;
