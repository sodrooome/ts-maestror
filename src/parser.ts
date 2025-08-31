import { TestSuite, TestCase } from "./types";
import { parseStringPromise } from "xml2js";
import fs from "fs";

export async function parseXML(xmlFilePath: string): Promise<TestSuite> {
  const xmlData = fs.readFileSync(xmlFilePath, "utf8");
  const result = await parseStringPromise(xmlData, { explicitArray: false });
  const suite = result.testsuites.testsuite;
  const testCases: TestCase[] = (
    Array.isArray(suite.testcase) ? suite.testcase : [suite.testcase]
  ).map((tc: any) => ({
    id: tc.$.id,
    name: tc.$.name,
    className: tc.$.classname,
    time: tc.$.time + " s",
    status: tc.$.status === "SUCCESS" ? "success" : "failed",
    failureMessage: tc.failure ? (tc.failure._ || tc.failure).trim() : "-",
  }));

  const testSuite: TestSuite = {
    name: suite.$.name,
    buildVersion: suite.$.buildVersion,
    environment: suite.$.environment,
    device: suite.$.device,
    tests: parseInt(suite.$.tests, 10),
    failures: parseInt(suite.$.failures, 10),
    time: suite.$.time,
    testCases,
    build: null,
  };

  return testSuite;
}
