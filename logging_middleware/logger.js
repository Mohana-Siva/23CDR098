const LOG_API_URL =
  process.env.LOG_API_URL || "http://4.224.186.213/evaluation-service/logs";
const ACCESS_TOKEN = process.env.LOG_ACCESS_TOKEN;

const ALLOWED = {
  stack: new Set(["backend", "frontend"]),
  level: new Set(["debug", "info", "warn", "error", "fatal"]),
  package: new Set([
    "cache",
    "controller",
    "cron_job",
    "db",
    "domain",
    "handler",
    "repository",
    "route",
    "service",
    "api",
    "component",
    "hook",
    "page",
    "state",
    "style",
    "auth",
    "config",
    "middleware",
    "utils",
  ]),
};

export async function Log(stack, level, packageName, message) {
  if (!ACCESS_TOKEN) {
    throw new Error("Missing LOG_ACCESS_TOKEN in environment");
  }
  if (!ALLOWED.stack.has(stack)) throw new Error("Invalid stack");
  if (!ALLOWED.level.has(level)) throw new Error("Invalid level");
  if (!ALLOWED.package.has(packageName)) throw new Error("Invalid package");
  if (typeof message !== "string" || message.trim() === "") {
    throw new Error("Invalid message");
  }

  const response = await fetch(LOG_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      stack,
      level,
      package: packageName,
      message: message.trim(),
    }),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Log API failed (${response.status}): ${JSON.stringify(result)}`);
  }

  return result;
}
