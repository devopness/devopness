import "dotenv-expand/config";

import { validateEnv } from "../src/lib/env.mjs";

validateEnv();

/** Apex site URL without a trailing slash (from `DEVOPNESS_URL_SITE`). */
export function getDevopnessSiteUrl() {
  const url = process.env.DEVOPNESS_URL_SITE;
  if (!url) {
    throw new Error("DEVOPNESS_URL_SITE is not set after env validation");
  }
  return url.replace(/\/$/, "");
}

/** Canonical docs base prefix, e.g. `https://devopness.com/docs/`. */
export function getDocsCanonicalPrefix() {
  return `${getDevopnessSiteUrl()}/docs/`;
}