"use server";

export async function logClientError(message: string, stack: string) {
  // Production-grade implementations stream this telemetry to external services 
  // (e.g. Sentry, Datadog) to prevent browser logs from containing sensitive traces.
  console.error("===== CLIENT ERROR SECURELY LOGGED ON SERVER =====");
  console.error(`Message: ${message}`);
  console.error(`Stack: \n${stack}`);
  console.error("==================================================");
}
