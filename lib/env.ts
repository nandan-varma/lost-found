import "server-only";

import { env } from "cloudflare:workers";

export function getEnv(name: keyof Env): string {
  const value = env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return String(value);
}
