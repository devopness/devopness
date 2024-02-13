import path from 'path'

import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from './resourceTypes'
import type { OPERATIONS_ON_EXISTING_INSTANCE } from 'src/helpers/pageHelpUrl'

type Params =
  | 'actionId'
  | 'credentialId'
  | 'projectId'
  | 'applicationId'
  | 'environmentId'
  | 'networkRuleId'
  | 'cronJobId'
  | 'daemonId'
  | 'serviceId'
  | 'serverId'
  | 'sshKeyId'
  | 'configFileId'
  | 'sourceProviderId'
  | 'resourceId'
  | 'pipelineId'
  | 'teamId'
  | 'teamMemberId'
  | 'roleId'
  | 'variableId'
  | 'resource'
  | 'resourceType'
  | 'collectionId'
  | 'collection'
  | 'subResourceType'
  | 'subResourceId'
  | 'childSubResourceType'
  | 'childSubResourceId'
  | 'networkId'
  | 'subnetId'
  | 'parentResourceType'
  | 'parentResourceId'

type RouteParams = {
  [param in Params]?: string
}

type ValidPathSegment =
  | `:${Params}`
  | ResourceTypePlural
  | DevopnessResourceTypePlural
  | (typeof OPERATIONS_ON_EXISTING_INSTANCE)[number]

type FullPath<Path extends string[]> = Path extends []
  ? ''
  : Path extends [infer Head extends string, ...infer Tail extends string[]]
    ? Head extends `${infer HeadWithoutTrailingSlash}/`
      ? FullPath<Tail> extends ''
        ? `${HeadWithoutTrailingSlash}`
        : `${HeadWithoutTrailingSlash}/${FullPath<Tail>}`
      : FullPath<Tail> extends ''
        ? `${Head}`
        : `${Head}/${FullPath<Tail>}`
    : never

/**
 * Join paths and enforces the usage of previously declared Params, ResourceTypes, Operations
 *
 * @example
 *
 * joinPaths([':unknownParam']) // Type '":unknownParam"' is not assignable to type 'ValidPathSegment | `${string}/${string}`'
 * joinPaths([':resourceType',':resourceId','variables']) // ok
 *
 * @example use ReadonlyArray to infer path
 *
 * joinPaths([':resourceType',':resourceId']) // => never
 * joinPaths([':resourceType',':resourceId'] as const) // => ':resourceType/:resourceId'
 *
 * @see src/constants/routes:ValidPathSegment type for available options
 */
function joinPaths<
  Segment extends ValidPathSegment | `${string}/${string}`,
  const Paths extends Array<Segment>,
>(paths: Paths): FullPath<Paths> {
  return path.join(...(paths as string[])) as FullPath<Paths>
}

const baseResourceTypePath = joinPaths([
  ':resourceType',
  ':resourceId',
])

const baseParentResourceTypePath = joinPaths([
  ':parentResourceType',
  ':parentResourceId',
  baseResourceTypePath,
])

const baseResourceTypeVariablesPath = joinPaths([
  baseResourceTypePath,
  'variables',
])

const baseResourceTypeConfigFilesPath = joinPaths([
  baseResourceTypePath,
  'files',
])

export type { RouteParams }
export {
  baseResourceTypePath,
  baseResourceTypeVariablesPath,
  baseResourceTypeConfigFilesPath,
  baseParentResourceTypePath,
}
