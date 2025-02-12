import type {
  DevopnessResourceType,
  DevopnessResourceTypePlural,
  ResourceType,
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
import {
  isResourceId as isModelId,
  isResourceId,
  singularizeResourceType as singularizeModelName,
} from 'src/helpers/pageTitle'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

const NON_RESOURCE_ROUTES = [
  ...PUBLIC_ROUTES,
  '404',
  'billing',
] as const

const PROFILE_RESOURCE_TYPES = [
  'invitation',
] as const satisfies DevopnessResourceType[]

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
  'run-pipeline',
]

function getResourceTypeFromUrl(pageUrl: string = location.pathname) {
  const currentPathSegments = pageUrl.substring(1).split('/')

  // strip blank segments at the end
  while (currentPathSegments[currentPathSegments.length - 1] === '') {
    currentPathSegments.pop()
  }

  if (currentPathSegments.length === 0) return undefined

  let lastSegment = currentPathSegments.pop()

  if (!isDefined(lastSegment)) return undefined

  if (
    NON_RESOURCE_ROUTES.includes(
      lastSegment as (typeof NON_RESOURCE_ROUTES)[number]
    )
  )
    return undefined

  let model = currentPathSegments.pop() ?? lastSegment

  // handle action routes
  if (ACTION_SUFFIXES.includes(model)) {
    lastSegment = currentPathSegments.pop() ?? model
    model = currentPathSegments.pop() ?? ''
  }

  // handle action details route e.g: /actions/123
  if (model === '') return undefined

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
  )
    model = currentPathSegments.pop() ?? ''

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
  if (isModelId(model)) model = lastSegment

  while (
    isDefined(model) &&
    (isModelId(model) || RESOURCE_SETTINGS_SUFFIXES.includes(model))
  )
    model = currentPathSegments.pop() ?? ''

  if (
    CHILD_MODELS.includes(lastSegment as (typeof CHILD_MODELS)[number]) ||
    PROFILE_RESOURCE_TYPES.includes(
      singularizeModelName(
        lastSegment
      ) as (typeof PROFILE_RESOURCE_TYPES)[number]
    )
  )
    return singularizeModelName(lastSegment) as DevopnessResourceType

  return singularizeModelName(model) as ResourceType | DevopnessResourceType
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
  getResourceTypeFromUrl,
  getLastResourceTypeFromUrl,
  getResourceIdFromUrl,
}
