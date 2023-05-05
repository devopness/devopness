import { z } from "zod";

export const envVariables = z.object({
  API_BASE_URL: z.string().url(),
  SITE_URL: z.string().url(),
  PRIVACY_POLICY_URL: z.string().url(),
  TERMS_OF_SERVICE_URL: z.string().url(),
  ANALYTICS_SEGMENT_WRITE_KEY: z.string().optional(),
  ASSETS_BASE_URL: z.string().url().optional()
});

const shouldSkipValidation = !!process.env.SKIP_ENV_VALIDATION &&
  process.env.SKIP_ENV_VALIDATION !== "false" &&
  process.env.SKIP_ENV_VALIDATION !== "0"

if (!shouldSkipValidation) {
  const parsed = envVariables.safeParse(process.env);
  if (parsed.success === false) {
    console.error(
      "❌ Invalid environment variables:",
      parsed.error.flatten().fieldErrors
    );
    throw new Error("Invalid environment variables");
  }
}
