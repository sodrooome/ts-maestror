import { exec } from "child_process";
import { stderr, stdout } from "process";
import { parseStringPromise } from "xml2js";
import { TestCase, TestSuite } from "./types";
import fs from "fs";
import { secondsToMinutes } from "./utils";

export async function fetchMaestroCommand(command: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error(`Maestro command failed: ${error}`);
        reject(false);
      } else {
        console.log("Maestro command executed successfully");
        resolve(true);
      }
    });
  });
}

export async function runAndParseMaestroCommand(
  filepath: string,
  command: string
): Promise<TestSuite | null> {
  try {
    const xmlContent = fs.readFileSync(filepath, "utf8");
    const result = await parseStringPromise(xmlContent, {
      explicitArray: false,
    });
    const suite = result.testsuites.testsuite[0]["$"];

    const testCases: TestCase[] = result.testsuites.testsuite[0].testcase.map(
      (tc: any) => ({
        id: tc["$"].id || "Unknown ID",
        name: tc["$"].name || "Unknown Name",
        className: tc["$"].classname || "Unknown Class Name",
        time: `${Number(tc["$"].time)} s`,
        status: (tc["$"].status || "UNKNOWN").toUpperCase(),
        failureMessage: tc.failure ? tc.failure[0]._ : "None",
      })
    );

    const totalTests = Number(suite.tests || 0);
    const failedTests = Number(suite.failures || 0);

    /*
     * The `build` attribute is used to differentiate between production and regression tests.
     * At the moment, Maestro does not provide a way to differentiate between these two types of tests.
     * Thus, we are using the suite name to differentiate between them.
     * On the other hand, the `buildVersion` is used to identify the version of the application.
     * This attribute also does not generated from Maestro.
     * Typically, the `buildVersion` is based on the version that is on Firebase App Distribution.
     */
    return {
      build: command === "9" ? "Production (Regression)" : "Production (E2E)",
      buildVersion: suite.buildversion || "Unknown Build Version",
      name: suite.name || "Unknown Name",
      environment: suite.environment || "Unknown Environment",
      device: suite.device || "Unknown Device",
      tests: totalTests,
      failures: failedTests,
      time: `${secondsToMinutes(suite.time)} minutes`,
      testCases,
    };
  } catch (err) {
    console.error(`Error when parsing XML file: ${err}`);
    return null;
  }
}
