import "server-only";

import { getEnv } from "./env";

export function getSiteUrl() {
  const url = getEnv("APP_URL").trim();
  return url.endsWith("/") ? url.slice(0, -1) : url;
}
