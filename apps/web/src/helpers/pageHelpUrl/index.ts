import path from 'path'

import {
  isResourceId as isModelId,
  singularizeResourceType as singularizeModelName,
} from '../pageTitle'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

type MODEL_TYPES =
  | ResourceTypesInApp
  | 'profile'
  | 'actions'
  | 'linked-resources'
  | 'steps'
  | 'credentials'
  | 'subscriptions'
  | 'invitations'

const DOCS_DEFAULT_PATH = ''

const PUBLIC_ROUTES = [
  'sign-in',
  'sign-up',
]

const ROUTES_REDIRECT_TO_DOCS_HOME = PUBLIC_ROUTES.concat([
  '404',
])

const MODEL_TO_FIXED_ROUTE_MAPPER = {
  actions: path.join('actions', 'list-actions'),
} as const

const MODELS_TO_INCLUDE_PARENT_MODEL: readonly MODEL_TYPES[] = [
  'steps',
  'members',
  'credentials',
  'subscriptions',
  'invitations',
] as const

const SUPPORTED_OPERATIONS = [
  'list',
  'view',
  'edit',
  'add',
  'remove',
  'archive',
  'unarchive',
  'link',
  'unlink',
] as const

type MODEL_OPERATIONS = (typeof SUPPORTED_OPERATIONS)[number]

// handle routes with operations separated from model by id
// e.g: model/:id/edit
const OPERATIONS_ON_EXISTING_INSTANCE: readonly MODEL_OPERATIONS[] = [
  'edit',
  'remove',
  'archive',
  'unarchive',
] as const

const MODEL_TO_DOC_SECTION_MAPPER = {
  profile: 'users',
} as const

// handle routes with child models,
// e.g: parentModel/model/childModel -> (parentModel + model)/childModel
// e.g: teams/:id/members/invitations -> teams/members/invitations, parentModel is 'teams/members'
// e.g: profile/teams/invitations -> users/teams/invitations, parentModel is 'users/teams'
const CHILD_MODELS: readonly MODEL_TYPES[] = [
  'invitations',
] as const

function isModelOperation(
  modelOperation: MODEL_OPERATIONS | Omit<string, MODEL_OPERATIONS>
): modelOperation is MODEL_OPERATIONS {
  return SUPPORTED_OPERATIONS.includes(modelOperation as MODEL_OPERATIONS)
}

function hasMapping<T extends string>(
  mapper: Record<T, string>,
  model: string
): model is T {
  const doesMapperIncludes = isObjectKeyValidator(mapper)
  return doesMapperIncludes(model)
}

function formatDocFilename({
  model,
  operation,
}: {
  model: MODEL_TYPES | Omit<string, MODEL_TYPES>
  operation: MODEL_OPERATIONS
}) {
  if (operation === 'list') return `${operation}-${model}`
  if (operation === 'link') operation = 'add'
  if (operation === 'unlink') operation = 'remove'

  return `${operation}-${singularizeModelName(model as string)}`
}

/**
 * The `urlResolve()` method resolves a target URL relative to a base URL in a
 * manner similar to that of a web browser resolving an anchor tag.
 *
 * Examples:
 *
 * urlResolve('http://example.com/', '/one');    // 'http://example.com/one'
 * urlResolve('http://example.com/one', '/two'); // 'http://example.com/two'
 *
 * Code obtained from NodeJS documentation @ GitHub: https://github.com/nodejs/node/blob/48345d0f6212d0c21922b5119c43c035013b7c5e/doc/api/url.md?plain=1#L1695-LL1711
 *
 * @param from The base URL to use if `to` is a relative URL
 * @param to The target URL to resolve
 */
function urlResolve(from: string, to: string) {
  const resolvedUrl = new URL(to, new URL(from, 'resolve://'))
  if (resolvedUrl.protocol === 'resolve:') {
    // `from` is a relative URL.
    const { pathname, search, hash } = resolvedUrl
    return pathname + search + hash
  }
  return resolvedUrl.toString()
}

function buildHelpLinkFromUrl(pageUrl: string = location.pathname) {
  const docsBaseUrl = urlResolve(process.env.SITE_URL, '/docs')
  return urlResolve(docsBaseUrl, buildHelpPathname(pageUrl))
}

function buildHelpPathname(pageUrl: string = location.pathname) {
  const currentPathSegments = pageUrl.substring(1).split('/')

  // strip blank segments at the end
  while (currentPathSegments[currentPathSegments.length - 1] === '') {
    currentPathSegments.pop()
  }

  if (currentPathSegments.length === 0) return DOCS_DEFAULT_PATH

  const lastSegment = currentPathSegments.pop()

  if (!isDefined(lastSegment)) return DOCS_DEFAULT_PATH

  if (ROUTES_REDIRECT_TO_DOCS_HOME.includes(lastSegment))
    return DOCS_DEFAULT_PATH

  if (hasMapping(MODEL_TO_FIXED_ROUTE_MAPPER, lastSegment))
    return MODEL_TO_FIXED_ROUTE_MAPPER[lastSegment]

  let model = currentPathSegments.pop() ?? lastSegment

  let operation: MODEL_OPERATIONS = 'list'
  if (isModelId(lastSegment)) operation = 'view'
  if (isModelOperation(lastSegment)) operation = lastSegment

  if (OPERATIONS_ON_EXISTING_INSTANCE.includes(operation))
    model = currentPathSegments.pop() ?? ''

  // handle routes with parent models, e.g: parentModel/:id/model
  if (isModelId(model)) model = lastSegment

  let parentModel = currentPathSegments.pop()

  // loop until next model
  while (isDefined(parentModel) && isModelId(parentModel)) {
    parentModel = currentPathSegments.pop()
  }

  if (isDefined(model) && hasMapping(MODEL_TO_DOC_SECTION_MAPPER, model)) {
    parentModel = MODEL_TO_DOC_SECTION_MAPPER[model]
    model = lastSegment
  }

  if (
    isDefined(parentModel) &&
    hasMapping(MODEL_TO_DOC_SECTION_MAPPER, parentModel)
  ) {
    parentModel = MODEL_TO_DOC_SECTION_MAPPER[parentModel]
  }

  if (CHILD_MODELS.includes(lastSegment as MODEL_TYPES)) {
    parentModel = path.join(parentModel ?? '', model)
    model = lastSegment
  }

  if (MODELS_TO_INCLUDE_PARENT_MODEL.includes(model as MODEL_TYPES))
    return path.join(
      parentModel ?? '',
      model,
      formatDocFilename({
        model,
        operation,
      })
    )

  return path.join(
    model,
    formatDocFilename({
      model: model,
      operation,
    })
  )
}

export { urlResolve, buildHelpLinkFromUrl }
