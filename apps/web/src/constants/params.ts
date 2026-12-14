import { notFound } from '@tanstack/react-router'
import { z } from 'zod'

/**
 * Centralized param validators.
 *
 * Every supported route param MUST be declared here.
 *
 * Why?
 * - Ensures runtime validation
 * - Enables automatic type inference
 * - Prevents route drift
 * - Keeps param contracts consistent across the app
 *
 * If you need a new route param, define it here first.
 */
const paramsValidators = {
  actionId: z.coerce.number().int().positive(),
  applicationId: z.coerce.number().int().positive(),
  clientId: z.uuid(),
  credentialId: z.coerce.number().int().positive(),
  cronJobId: z.coerce.number().int().positive(),
  daemonId: z.coerce.number().int().positive(),
  environmentId: z.coerce.number().int().positive(),
  fileId: z.coerce.number().int().positive(),
  invitationId: z.uuid(),
  memberId: z.coerce.number().int().positive(),
  networkId: z.coerce.number().int().positive(),
  networkRuleId: z.coerce.number().int().positive(),
  organizationId: z.coerce.number().int().positive(),
  operationName: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/),
  ownerSlug: z
    .string()
    .min(2)
    .regex(/^@[a-zA-Z0-9-]+$/),
  parentResourceId: z.coerce.number().int().positive(),
  parentResourceType: z
    .string()
    .min(1)
    .regex(/^[a-z-]+$/),
  personalAccessTokenId: z.uuid(),
  pipelineId: z.coerce.number().int().positive(),
  pipelineStepId: z.coerce.number().int().positive(),
  projectId: z.coerce.number().int().positive(),
  resourceId: z.coerce.number().int().positive(),
  resourceType: z
    .string()
    .min(1)
    .regex(/^[a-z-]+$/),
  resourceTypeToBeLinked: z
    .string()
    .min(1)
    .regex(/^[a-z-]+$/),
  roleId: z.coerce.number().int().positive(),
  serverId: z.coerce.number().int().positive(),
  serviceId: z.coerce.number().int().positive(),
  sshKeyId: z.coerce.number().int().positive(),
  sslCertificateId: z.coerce.number().int().positive(),
  subnetId: z.coerce.number().int().positive(),
  teamId: z.coerce.number().int().positive(),
  teamMemberId: z.coerce.number().int().positive(),
  tokenId: z.uuid(),
  urlSlug: z
    .string()
    .min(1)
    .regex(/^[a-zA-Z0-9-]+$/),
  variableId: z.coerce.number().int().positive(),
  virtualHostId: z.coerce.number().int().positive(),
} as const

/**
 * Type alias of all validators.
 * Used to derive param keys and inferred types.
 */
type Validators = typeof paramsValidators

/**
 * All allowed route param keys.
 *
 * If a key is not declared in `paramsValidators`,
 * it is NOT a valid route param.
 */
type AllowedKeys = keyof Validators

/**
 * Utility type to prevent extra keys.
 *
 * Ensures that only declared param keys are accepted.
 *
 * Without this, someone could pass:
 *   { invalidKey: "123" }
 *
 * and TypeScript would allow it.
 *
 * This enforces strict key alignment at compile-time.
 */
type NoExtraKeys<T, U extends T> = U & Record<Exclude<keyof U, keyof T>, never>

/**
 * parseParams
 * -------------------------------------------------------
 *
 * Generic route param parser.
 *
 * K = subset of allowed param keys used by a specific route.
 *
 * Example:
 * If a route uses only:
 *   { roleId, urlSlug }
 *
 * Then:
 *   K = "roleId" | "urlSlug"
 *
 * Return type will be:
 *   {
 *     roleId: number
 *     urlSlug: string
 *   }
 *
 * Automatically inferred from Zod schema.
 */
export function parseParams<K extends AllowedKeys>(
  rawParams: NoExtraKeys<
    Partial<Record<AllowedKeys, string>>,
    Partial<Record<K, string>>
  >
): { [P in K]: z.infer<Validators[P]> } {
  /**
   * Build schema dynamically based on provided keys.
   *
   * Why dynamic?
   * Because different routes use different subsets of params.
   *
   * We only validate what the route actually declares.
   */
  const shape = Object.fromEntries(
    Object.keys(rawParams).map((key) => [key, paramsValidators[key as K]])
  ) as Pick<Validators, K>

  /**
   * Construct Zod object schema from selected validators.
   */
  const schema = z.object(shape)

  const result = schema.safeParse(rawParams)

  if (!result.success) {
    throw notFound({
      data: result.error,
    })
  }

  return result.data as {
    [P in K]: z.infer<Validators[P]>
  }
}
