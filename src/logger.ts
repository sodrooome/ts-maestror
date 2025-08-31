export enum LogLevel {
  INFO = "INFO",
  ERROR = "ERROR",
  WARN = "WARN",
}

export function log(message: string, level: LogLevel = LogLevel.INFO): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${level}: ${message}`);
}

export function logError(message: unknown, context?: string): void {
  const timestamp = new Date().toISOString();

  if (message instanceof Error) {
    // WIP: add better error handling, the error message should be more detailed
    // and include the stack trace (if available)
    console.error(`[${timestamp}] ERROR: ${message}, context: ${context}`);
  } else {
    // WIP: add better error handling
    console.error();
  }
}
