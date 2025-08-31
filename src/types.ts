export interface TestCase {
  id: string;
  name: string;
  className: string;
  time: string;
  status: string;
  failureMessage?: string;
}

export interface TestSuite {
  build: string;
  name: string;
  buildVersion: string;
  environment: string;
  device: string;
  tests: number;
  failures: number;
  time: string;
  testCases: TestCase[];
}
