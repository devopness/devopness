import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { comparePaths } from 'src/helpers/comparePaths'
import type { MODEL_OPERATIONS } from 'src/helpers/pageHelpUrl'
import {
  PUBLIC_ROUTES,
  SUPPORTED_OPERATIONS,
  OPERATIONS_ON_EXISTING_INSTANCE,
  CHILD_MODELS,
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
 * Extracts the plural form of the resource type from a URL path.
 *
 * This function analyzes a URL path and determines the resource type by:
 * - Removing trailing slashes
 * - Handling special routes (404, billing, etc.)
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

  // Ignore slug segment (e.g., /@my-slug)
  // The slug must be ignored because in routes like /@slug/projects,
  // it was mistakenly treated as the resourceTypePlural, breaking permission
  // checks (e.g., for showing the “Add Project” button) that rely on the correct resource type.
  if (currentPathSegments[0]?.startsWith('@')) {
    currentPathSegments.shift()
  }

  let lastSegment = currentPathSegments.pop()

  if (!isDefined(lastSegment)) {
    return undefined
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

  // remove linked-resources data from URL: e.g model/:id/linked-resources/servers/123/unlink
  if (
    LINKED_RESOURCES_OPERATIONS.includes(
      model as (typeof LINKED_RESOURCES_OPERATIONS)[number]
    ) ||
    LINKED_RESOURCES_OPERATIONS.includes(
      lastSegment as (typeof LINKED_RESOURCES_OPERATIONS)[number]
    )
  ) {
    while (model !== 'linked-resources') {
      model = currentPathSegments.pop() ?? 'linked-resources'
    }
    lastSegment = currentPathSegments.pop() ?? ''
    model = currentPathSegments.pop() ?? ''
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
