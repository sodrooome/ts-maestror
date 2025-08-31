import { TestSuite } from "./types";
import { secondsToMinutes, secondsToMinuteSeconds } from "./utils";

export async function reportToLark(
  parsedReport: TestSuite,
  environment: string
) {
  const passed = parsedReport.tests - parsedReport.failures;

  const totalMinutes = secondsToMinutes(parsedReport.time, 2);
  const totalMinuteSeconds = secondsToMinuteSeconds(parsedReport.time);

  const summary =
    `**Build Version:** ${parsedReport.buildVersion}\n` +
    `**Environment:** ${parsedReport.environment}\n` +
    `**Device:** ${parsedReport.device}\n` +
    `**Tests:** ${parsedReport.tests}\n` +
    `**Passed:** ${passed}\n` +
    `**Failed:** ${parsedReport.failures}\n` +
    `**Execution Time:** ${totalMinutes} min (${totalMinuteSeconds})`;

  const messageCard = {
    msg_type: "interactive",
    update_multi: false,
    card: {
      config: { wide_screen: true },
      header: {
        title: {
          tag: "plain_text",
          content: "Mobile Automation Testing Report",
        },
        template: parsedReport.failures > 0 ? "red" : "green",
      },
      elements: [
        {
          tag: "div",
          text: { tag: "lark_md", content: summary },
        },
        { tag: "hr" },
        {
          tag: "div",
          text: {
            tag: "lark_md",
            content:
              "**Test Cases Details:**\n" +
              parsedReport.testCases
                .map(
                  (tc) =>
                    `- **${tc.name}**: ${tc.status} in ${tc.time}\n` +
                    `Failure Message: **${
                      tc.failureMessage === "Error" ? tc.failureMessage : "-"
                    }**`
                )
                .join("\n"),
          },
        },
      ],
    },
  };

  const response = await fetch(environment, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(messageCard),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(
      `Failed to sent message to Lark with error: ${err.msg} - ${response.status}`
    );
  } else {
    console.log("Successfully sent message to Lark");
  }
}
