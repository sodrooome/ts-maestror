import { parseXML } from "./parser";
import { reportToLark } from "./lark";
import readline from "readline";
import { listOfCommands } from "./command";
import { fetchMaestroCommand, runAndParseMaestroCommand } from "./maestro";
import dotenv from "dotenv";

// (async () => {
//   try {
//     const parsedReport = await parseXML("reports/report.xml");
//     await reportToLark(parsedReport);
//   } catch (err) {
//     console.error(err);
//   }
// })();

dotenv.config();

const larkWebhookUrlDev = process.env.LARK_WEBHOOK_URL_DEV;
const larkWebhookUrlProd = process.env.LARK_WEBHOOK_URL_PROD;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question: string): Promise<string> {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function main() {
  const args = process.argv.slice(2);
  let environment: string | null = null;
  let command: string | null = null;

  if (args[0]) {
    if (args[0] === "dev") {
      environment = larkWebhookUrlDev;
    } else if (args[0] === "prod") {
      environment = larkWebhookUrlProd;
    } else {
      console.log("Invalid environment to send report");
      rl.close();
      return;
    }
  }

  console.log("Available environments to run: (1) Development, (2) Production");

  const environmentChoice = await ask("\nChoose an environment to run: ");
  environment =
    environmentChoice === "1"
      ? larkWebhookUrlDev
      : environmentChoice === "2"
      ? larkWebhookUrlProd
      : null;

  if (!environment) {
    console.log("Invalid environment to send report");
    rl.close();
    return;
  }

  if (args[1]) {
    command = listOfCommands[args[1]] || null;
  }

  console.log("\nAvailable maestro commands to run: ");
  for (const [key, value] of Object.entries(listOfCommands)) {
    console.log(`${key}. ${value}`);
  }

  const commandChoice = await ask("\nChoose a maestro command to run: ");
  command = listOfCommands[commandChoice];

  if (!command) {
    console.log("Invalid command to run");
    rl.close();
    return;
  }

  console.log(`Running command: ${command}`);
  const fetchCommand = await fetchMaestroCommand(command);
  if (!fetchCommand) {
    console.log("Failed to fetch the Maestro report");
    rl.close();
    return;
  }

  const runAndParse = await runAndParseMaestroCommand(
    "reports/report.xml",
    command
  );

  if (!runAndParse) {
    console.log("Failed to run and generate the Maestro report as XML");
    rl.close();
    return;
  }

  const parseReport = await parseXML("reports/report.xml");

  if (!parseReport) {
    console.log("Failed to parse the Maestro report as XML");
    rl.close();
    return;
  }

  await reportToLark(parseReport, environment);
  console.log("Successfully sent report to lark");
  rl.close();
}

main();
