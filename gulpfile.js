import gulp from "gulp";
import shell from "gulp-shell";

const { series } = gulp;

// Parcel build task
const buildSite = shell.task(["npx parcel build index.html --dist-dir dist --no-source-maps"]);

// Mocha test task
const runSpecs = shell.task(["npx mocha test/**/*.test.js"]);

// Cypress test task
const runE2E = shell.task(["npx cypress run"]);

// Default task runs build then tests
export default series(buildSite, runSpecs);
export { buildSite, runSpecs, runE2E };
