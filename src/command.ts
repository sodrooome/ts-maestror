/*
 * This file contains the list of commands to run for each test suite.
 * The key is the number of the test suite and the value is the command to run.
 * Apparently, these lists are not exhaustive, so you may need to add more commands.
 * Otherwise, you may need to modify the command to match your specific needs.
 */
export const listOfCommands: Record<string, string> = {
  "1": "maestro test --format junit production-test/auth/",
  "2": "maestro test --format junit production-test/career-tools/",
  "3": "maestro test --format junit production-test/drop-resume/",
  "4": "maestro test --format junit production-test/job-alert/",
  "5": "maestro test --format junit production-test/profile/",
  "6": "maestro test --format junit production-test/search/",
  "7": "maestro test --format junit production-test/common/",
  "8": "maestro test --include-tags=regression --format junit production-test/",
  "9": "maestro test --format junit e2e/core-function-flow.yaml",
  "10": "maestro test --format junit production-test/jobs-timeline/",
  "11": "maestro test --format junit production-test/apply/",
  "12": "maestro test --format junit production-test/report-tools/",
};
