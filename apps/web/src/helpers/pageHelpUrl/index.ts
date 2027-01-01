import path from 'path'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { singularizeResourceType as singularizeModelName } from 'src/helpers/pageTitle'
import { isResourceId as isModelId } from 'src/utils/isResourceId'
import type { TypeGuardReadonlyArray } from 'src/utils/typeGuards'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

import { DOCS_PAGE_PATHS } from './docsPages'

type MODEL_TYPES =
  | ResourceTypePlural
  | Extract<DevopnessResourceTypePlural, 'members' | 'invitations' | 'steps'>
  | 'profile'
  | 'actions'
  | 'linked-resources'
  | 'credentials'
  | 'subscriptions'

const DOCS_DEFAULT_PATH = ''

const PUBLIC_ROUTES = ['sign-in', 'sign-up'] as const

const ROUTES_REDIRECT_TO_DOCS_HOME = [...PUBLIC_ROUTES, '404']

const MODEL_TO_FIXED_ROUTE_MAPPER = {
  actions: path.join('actions', 'list-actions'),
  unlink: path.join('linked-resources', 'remove-linked-resource'),
} as const

const MODELS_TO_INCLUDE_PARENT_MODEL: readonly MODEL_TYPES[] = [
  'steps',
  'members',
  'subscriptions',
  'invitations',
] as const

const SUPPORTED_OPERATIONS = [
  'accept',
  'list',
  'view',
  'edit',
  'add',
  'remove',
  'revoke',
  'rotate',
  'archive',
  'unarchive',
  'link',
  'unlink',
  'connect',
  'deploy',
  'reject',
  'restart',
  'reload',
  'start',
  'stop',
  'get-status',
  'provision',
  'check-provisioned',
  'configure',
  'pipeline-change-step-user',
  'rotate-key',
  'retry',
  'run-command',
] as const

type MODEL_OPERATIONS = (typeof SUPPORTED_OPERATIONS)[number]

// handle routes with operations separated from model by id
// e.g: model/:id/edit
const OPERATIONS_ON_EXISTING_INSTANCE = [
  'edit',
  'remove',
  'revoke',
  'rotate',
  'archive',
  'unarchive',
  'connect',
  'restart',
  'reload',
  'deploy',
  'start',
  'stop',
  'get-status',
  'provision',
  'check-provisioned',
  'configure',
  'pipeline-change-step-user',
  'rotate-key',
  'retry',
  'run-command',
] as const satisfies MODEL_OPERATIONS[]

const MODEL_TO_DOC_SECTION_MAPPER = {
  profile: 'users',
} as const

// handle routes with child models,
// e.g: parentModel/model/childModel -> (parentModel + model)/childModel
// e.g: teams/:id/members/invitations -> teams/members/invitations, parentModel is 'teams/members'
// e.g: profile/teams/invitations -> users/teams/invitations, parentModel is 'users/teams'
const CHILD_MODELS = [
  'invitations',
] satisfies MODEL_TYPES[] as unknown as TypeGuardReadonlyArray<'invitations'>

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

// A built page that does not exist falls back to its section page, one level
// up, so the help center shows related docs instead of a "not found" page.
// When the section is missing too, the built path is kept so the gap stays
// visible instead of sending users to an unrelated page.
function resolveExistingDocsPathname(docsPathname: string) {
  if (DOCS_PAGE_PATHS.has(docsPathname)) return docsPathname

  const sectionPathname = path.dirname(docsPathname)
  return DOCS_PAGE_PATHS.has(sectionPathname) ? sectionPathname : docsPathname
}

function buildHelpLinkFromUrl(pageUrl: string = location.pathname) {
  const docsUrl = new URL(import.meta.env.VITE_DEVOPNESS_URL_DOCS)
  const postUrl = new URL(
    path.join(
      docsUrl.pathname,
      resolveExistingDocsPathname(buildHelpPathname(pageUrl))
    ),
    docsUrl.origin
  )
  return postUrl.href + '/?docusaurus-data-embed&docusaurus-data-theme="light"'
}

function buildHelpPathname(pageUrl: string = location.pathname) {
  const currentPathSegments = pageUrl.substring(1).split('/')

  // strip blank segments at the end
  while (currentPathSegments[currentPathSegments.length - 1] === '') {
    currentPathSegments.pop()
  }

  if (currentPathSegments.length === 0) return DOCS_DEFAULT_PATH

  // Ignore slug segment (e.g., /@my-slug)
  // The slug must be ignored because in routes like /@slug/projects,
  // it was mistakenly treated as the resourceTypePlural, generating
  // documentation links that did not correspond to the actual resource
  // (e.g., ${DOCS_URL}/@johnDoe/list-@johnDoe).
  if (currentPathSegments[0]?.startsWith('@')) {
    currentPathSegments.shift()
  }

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

  if (
    OPERATIONS_ON_EXISTING_INSTANCE.includes(
      operation as (typeof OPERATIONS_ON_EXISTING_INSTANCE)[number]
    )
  )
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

  if (CHILD_MODELS.includes(lastSegment)) {
    parentModel = path.join(parentModel ?? '', model)
    model = lastSegment
  }

  // Added explicit handling for "personal-access-tokens" and "api-tokens" routes
  // to ensure correct mapping to their respective documentation paths.
  // This change guarantees that links for these resources point to their
  // intended sections in the docs, maintaining consistency and avoiding broken
  // or ambiguous paths for these token-related pages.
  let helpLinkPath = model
  let helpLinkModel = model

  if (model === 'personal-access-tokens') {
    helpLinkPath = path.join('api-tokens', 'personal-access-tokens')
  }

  if (model === 'api-tokens') {
    helpLinkPath = path.join('api-tokens', 'project-api-tokens')
    helpLinkModel = 'project-api-tokens'
  }

  if (MODELS_TO_INCLUDE_PARENT_MODEL.includes(model as MODEL_TYPES)) {
    return path.join(
      parentModel ?? '',
      model,
      formatDocFilename({
        model,
        operation,
      })
    )
  }

  return path.join(
    helpLinkPath,
    formatDocFilename({
      model: helpLinkModel,
      operation,
    })
  )
}

export {
  buildHelpLinkFromUrl,
  CHILD_MODELS,
  OPERATIONS_ON_EXISTING_INSTANCE,
  PUBLIC_ROUTES,
  SUPPORTED_OPERATIONS,
}
export type { MODEL_OPERATIONS }
