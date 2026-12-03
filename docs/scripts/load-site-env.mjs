import "dotenv-expand/config";

import { validateEnv } from "../src/lib/env.mjs";

// Post-build and smoke scripts run outside Next.js; load env the same way as next.config.mjs.
validateEnv();

export function getDevopnessSiteUrl() {
  const url = process.env.DEVOPNESS_URL_SITE;
  if (!url) {
    throw new Error("DEVOPNESS_URL_SITE is not set after env validation");
  }
  return url.replace(/\/$/, "");
}

export function getDocsCanonicalPrefix() {
  return `${getDevopnessSiteUrl()}/docs/`;
}
