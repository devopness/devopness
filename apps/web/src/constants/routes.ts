import { joinPaths } from 'src/utils/joinPaths'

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
  | 'pipelineStepId'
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
  | 'resourceTypeToBeLinked'

type RouteParams = {
  [param in Params]?: string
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

export type { Params, RouteParams }
export {
  baseResourceTypePath,
  baseResourceTypeVariablesPath,
  baseResourceTypeConfigFilesPath,
  baseParentResourceTypePath,
}
