const BASELINE_PROJECTS = Object.freeze(['chromium-1280x800', 'chromium-1024x768']);
const BASELINE_CASES = Object.freeze(['default', 'nelem-custom-invalid', 'truncation', 'long-name']);
const EXPECTED_BASELINE_COUNT = BASELINE_PROJECTS.length * BASELINE_CASES.length;
const EXPECTED_BASELINE_PATHS = Object.freeze(
  BASELINE_PROJECTS.flatMap(project => BASELINE_CASES.map(name => `${project}/${name}.png`))
);

module.exports = Object.freeze({
  BASELINE_PROJECTS,
  BASELINE_CASES,
  EXPECTED_BASELINE_COUNT,
  EXPECTED_BASELINE_PATHS
});
