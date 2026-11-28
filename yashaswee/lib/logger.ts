import pino, { type Bindings, type Level, type Logger } from "pino";

const development = process.env.NODE_ENV !== "production";
const configuredLevel =
  process.env.NEXT_PUBLIC_LOG_LEVEL ?? process.env.LOG_LEVEL;

const levels: ReadonlySet<string> = new Set([
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
  "silent",
]);

function resolveLevel(): Level {
  if (configuredLevel && levels.has(configuredLevel)) {
    return configuredLevel as Level;
  }

  return development ? "debug" : "info";
}

const rootLogger = pino({
  level: resolveLevel(),
  base: {
    environment: process.env.NODE_ENV,
  },
  browser: {
    asObject: true,
  },
  redact: {
    paths: [
      "authorization",
      "cookie",
      "password",
      "token",
      "*.authorization",
      "*.cookie",
      "*.password",
      "*.token",
      "req.headers.authorization",
      "req.headers.cookie",
    ],
    censor: "[REDACTED]",
  },
});

export function createLogger(bindings: Bindings): Logger {
  return rootLogger.child(bindings);
}
