import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { comparePaths } from 'src/helpers/comparePaths'
import type { MODEL_OPERATIONS } from 'src/helpers/pageHelpUrl'
import {
  CHILD_MODELS,
  OPERATIONS_ON_EXISTING_INSTANCE,
  PUBLIC_ROUTES,
  SUPPORTED_OPERATIONS,
} from 'src/helpers/pageHelpUrl'
import { isResourceId as isModelId, isResourceId } from 'src/utils/isResourceId'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

const NON_RESOURCE_ROUTES = [
  ...PUBLIC_ROUTES,
] as const

const PROFILE_RESOURCE_TYPES = [
  'invitations',
] satisfies DevopnessResourceTypePlural[] as unknown as TypeGuardReadonlyArray<'invitations'>

const ACTION_SUFFIXES = [
  'actions',
  'targets',
]

const LINKED_RESOURCES_OPERATIONS = [
  'link',
  'unlink',
] as const satisfies MODEL_OPERATIONS[]

const RESOURCE_SETTINGS_SUFFIXES = [
  'linked-resources',
  'files',
  'pipelines',
  'steps',
  'deployments',
  'variables',
]

/**
 * Analyzes URL segments to detect organization slug-based route patterns.
 *
 * ARCHITECTURAL EXCEPTION: Organizations use `/@{urlSlug}` instead of `/<collection>/{id}`
 *
 * Standard pattern: /projects/123, .../servers/456, .../teams/789
 * Organization pattern: /@myorg, /@devopness, /@company-name
 *
 * WHY: Direct slug URLs avoid redirect layers (/organizations/123 → /@slug) that cause
 * browser cache issues when the slug changes.
 *
 * PATTERNS DETECTED:
 * 1. Direct org:      /@myorg           → isOrganizationRoute=true, shouldStripSlugPrefix=false
 * 2. Org operation:   /@myorg/edit      → isOrganizationRoute=true, shouldStripSlugPrefix=false
 * 3. Nested resource: /@myorg/teams/123 → isOrganizationRoute=false, shouldStripSlugPrefix=true (process as /teams/123)
 *
 * @param lastSegment - Last URL segment after pop (e.g., '@myorg', 'edit', '123')
 * @param remainingSegments - Segments remaining after pop (e.g., [], ['@myorg'], ['@myorg', 'teams'])
 * @returns Route classification for decision-making by consuming functions
 *
 * @example
 * ```ts
 * parseOrganizationSlugPattern('@myorg', [])               // → { isOrganizationRoute: true,  shouldStripSlugPrefix: false }
 * parseOrganizationSlugPattern('edit', ['@myorg'])         // → { isOrganizationRoute: true,  shouldStripSlugPrefix: false }
 * parseOrganizationSlugPattern('123', ['@myorg', 'teams']) // → { isOrganizationRoute: false, shouldStripSlugPrefix: true  }
 * parseOrganizationSlugPattern('123', ['projects'])        // → { isOrganizationRoute: false, shouldStripSlugPrefix: false }
 * ```
 */
function parseOrganizationSlugPattern(
  lastSegment: string,
  remainingSegments: string[]
): {
  /** True if route represents an organization (/@myorg or /@myorg/edit) */
  isOrganizationRoute: boolean
  /** True if @slug prefix should be stripped to process nested resources (/@myorg/teams/123) */
  shouldStripSlugPrefix: boolean
} {
  // Pattern 1: Direct organization route (/@myorg)
  const isDirectOrganization = lastSegment.startsWith('@')

  // Pattern 2: Organization operation (/@myorg/edit or /@myorg/remove)
  const isOrganizationOperation =
    remainingSegments.length === 1 &&
    remainingSegments[0].startsWith('@') &&
    OPERATIONS_ON_EXISTING_INSTANCE.includes(
      lastSegment as (typeof OPERATIONS_ON_EXISTING_INSTANCE)[number]
    )

  // Combine: both patterns lead to 'organizations' resource type
  const isOrganizationRoute = isDirectOrganization || isOrganizationOperation

  // Pattern 3: Nested resource under organization (/@myorg/teams/123)
  // First remaining segment starts with @, but not an organization route itself
  const shouldStripSlugPrefix =
    !isOrganizationRoute && (remainingSegments[0]?.startsWith('@') ?? false)

  return {
    isOrganizationRoute,
    shouldStripSlugPrefix,
  }
}

/**
 * Extracts the plural form of the resource type from a URL path.
 *
 * This function analyzes a URL path and determines the resource type by:
 * - Removing trailing slashes
 * - Handling special routes (404, billing, etc.)
 * - Handling organization slug routes (/@{urlSlug})
 * - Processing action routes (e.g., /actions/123)
 * - Managing linked resources
 * - Supporting nested resources
 *
 * @param pageUrl - The URL path to analyze. Defaults to current location pathname
 * @returns The plural form of the resource type, or undefined if not found
 *
 * @example
 * ```ts
 * // Basic resource routes
 * getResourceTypePluralFromUrl('/projects/123') // returns 'projects'
 * getResourceTypePluralFromUrl('/servers/456/actions') // returns 'servers'
 *
 * // Organization slug routes
 * getResourceTypePluralFromUrl('/@myorg') // returns 'organizations'
 * getResourceTypePluralFromUrl('/@myorg/edit') // returns 'organizations'
 * getResourceTypePluralFromUrl('/@myorg/teams/123') // returns 'teams'
 *
 * // Nested resource routes
 * getResourceTypePluralFromUrl('/projects/123/environments/456') // returns 'environments'
 *
 * // Special routes
 * getResourceTypePluralFromUrl('/404') // returns undefined
 * getResourceTypePluralFromUrl('/billing') // returns undefined
 *
 * // Action routes
 * getResourceTypePluralFromUrl('/actions/123') // returns undefined
 * getResourceTypePluralFromUrl('/projects/123/actions/targets') // returns 'projects'
 * ```
 */
function getResourceTypePluralFromUrl(pageUrl: string = location.pathname) {
  const currentPathSegments = pageUrl.substring(1).split('/')

  // strip blank segments at the end
  while (currentPathSegments[currentPathSegments.length - 1] === '') {
    currentPathSegments.pop()
  }

  if (currentPathSegments.length === 0) return undefined

  let lastSegment = currentPathSegments.pop()

  if (!isDefined(lastSegment)) {
    return undefined
  }

  // Detect organization slug-based route patterns
  const { isOrganizationRoute, shouldStripSlugPrefix } =
    parseOrganizationSlugPattern(lastSegment, currentPathSegments)

  // Pattern 1 & 2: Organization route (/@myorg or /@myorg/edit) → 'organizations'
  if (isOrganizationRoute) {
    return 'organizations'
  }

  // Pattern 3: Nested resource (/@myorg/teams/123) → strip @slug, process /teams/123
  if (shouldStripSlugPrefix) {
    currentPathSegments.shift()
  }

  if (
    NON_RESOURCE_ROUTES.includes(
      lastSegment as (typeof NON_RESOURCE_ROUTES)[number]
    )
  ) {
    return undefined
  }

  let model = currentPathSegments.pop() ?? lastSegment

  // handle profile routes
  if (model === 'profile') {
    return lastSegment as 'billing'
  }

  // handle action routes
  if (ACTION_SUFFIXES.includes(model)) {
    lastSegment = currentPathSegments.pop() ?? model
    model = currentPathSegments.pop() ?? ''
  }

  // handle action details route e.g: /actions/123
  if (model === '') {
    return undefined
  }

  // handle resource action list route e.g: /:resourceType/:resourceId/actions
  if (lastSegment === 'actions' && isModelId(model)) {
    lastSegment = currentPathSegments.pop() ?? model
    model = currentPathSegments.pop() ?? ''
  }

  /**
   * TODO: refactor this to avoid the need to keep OPERATIONS_ON_EXISTING_INSTANCE updated
   * @see https://devopness.atlassian.net/browse/DVN-17628
   */
  if (
    OPERATIONS_ON_EXISTING_INSTANCE.includes(
      lastSegment as (typeof OPERATIONS_ON_EXISTING_INSTANCE)[number]
    )
  ) {
    model = currentPathSegments.pop() ?? ''
  }

  // Handle linked-resources operations (link/unlink)
  // Supports two URL patterns:
  // 1. /model/:id/linked-resources/:resource/:resourceId/link (with 'linked-resources' segment)
  // 2. /model/:id/:resource/link (direct linking pattern, e.g., /teams/860/projects/link)
  if (
    LINKED_RESOURCES_OPERATIONS.includes(
      model as (typeof LINKED_RESOURCES_OPERATIONS)[number]
    ) ||
    LINKED_RESOURCES_OPERATIONS.includes(
      lastSegment as (typeof LINKED_RESOURCES_OPERATIONS)[number]
    )
  ) {
    // Check if 'linked-resources' segment exists in the path
    const hasLinkedResourcesSegment =
      currentPathSegments.includes('linked-resources')

    if (hasLinkedResourcesSegment) {
      // Pattern 1: /model/:id/linked-resources/:resource/:resourceId/link
      while (model !== 'linked-resources') {
        model = currentPathSegments.pop() ?? 'linked-resources'
      }
      lastSegment = currentPathSegments.pop() ?? ''
      model = currentPathSegments.pop() ?? ''
    } else {
      // Pattern 2: /model/:id/:resource/link (e.g., /teams/860/projects/link)
      // Get the parent resource by popping the resource ID
      const lastItem = currentPathSegments[currentPathSegments.length - 1]
      if (lastItem && isModelId(lastItem)) {
        currentPathSegments.pop() // Remove the parent resource ID
      }
      model = currentPathSegments.pop() ?? model // Get the parent resource type
    }
  }

  // handle routes with parent models, e.g: parentModel/:id/model
  if (isModelId(model)) {
    model = lastSegment
  }

  while (
    isDefined(model) &&
    (isModelId(model) || RESOURCE_SETTINGS_SUFFIXES.includes(model))
  ) {
    model = currentPathSegments.pop() ?? ''
  }

  if (
    CHILD_MODELS.includes(lastSegment) ||
    PROFILE_RESOURCE_TYPES.includes(lastSegment)
  ) {
    if (pageUrl.startsWith('/profile')) {
      return 'user-team-invitations'
    }

    return 'invitations'
  }

  return model as
    | ResourceTypePlural
    | Exclude<DevopnessResourceTypePlural, 'children'>
}

const STATIC_URL_TO_RESOURCE_TYPE = {
  '/profile/teams/invitations': 'user-team-invitations',
} as const

function getLastResourceTypeFromUrl(pageUrl: string = location.pathname) {
  const fixedPath = Object.keys(STATIC_URL_TO_RESOURCE_TYPE).find((paths) =>
    comparePaths(paths, pageUrl)
  )

  if (
    isDefined(fixedPath) &&
    isObjectKeyValidator(STATIC_URL_TO_RESOURCE_TYPE)(fixedPath)
  )
    return STATIC_URL_TO_RESOURCE_TYPE[fixedPath]

  const currentPathSegments = pageUrl.substring(1).split('/')

  // strip blank segments at the end
  while (currentPathSegments[currentPathSegments.length - 1] === '') {
    currentPathSegments.pop()
  }

  if (currentPathSegments.length === 0) return undefined

  let lastSegment = currentPathSegments.pop()

  if (!isDefined(lastSegment)) return undefined

  // Detect organization slug-based route patterns
  const { isOrganizationRoute } = parseOrganizationSlugPattern(
    lastSegment,
    currentPathSegments
  )

  // Pattern 1 & 2: Organization route (/@myorg or /@myorg/edit) → 'organizations'
  if (isOrganizationRoute) {
    return 'organizations'
  }

  while (
    isDefined(lastSegment) &&
    (isModelId(lastSegment) ||
      SUPPORTED_OPERATIONS.includes(
        lastSegment as (typeof SUPPORTED_OPERATIONS)[number]
      ))
  )
    lastSegment = currentPathSegments.pop()

  return lastSegment as
    | DevopnessResourceTypePlural
    | ResourceTypePlural
    | undefined
}

function getResourceIdFromUrl(
  resourceTypePlural:
    | DevopnessResourceTypePlural
    | ResourceTypePlural
    | Omit<string, DevopnessResourceTypePlural | ResourceTypePlural>
    | undefined,
  pathname: string = location.pathname
) {
  if (!resourceTypePlural) return undefined

  if (resourceTypePlural === 'organizations') {
    const urlSlug = pathname.split('/@').at(1)?.split('/').at(0)

    return urlSlug
  }

  const resourceId = pathname
    .split(resourceTypePlural as string)
    .at(1)
    ?.split('/')
    .at(1)

  return resourceId && isResourceId(resourceId) ? resourceId : undefined
}

export {
  getResourceTypePluralFromUrl,
  getLastResourceTypeFromUrl,
  getResourceIdFromUrl,
}
