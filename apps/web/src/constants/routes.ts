/**
 * Route parameter types used by breadcrumbs, PrivatePage, resource detail/summary pages,
 * and the `joinPaths` utility.
 *
 * - `Params`: Union type of all route parameter names
 * - `RouteParams`: Object type mapping param names to optional strings
 */

type Params =
  | 'actionId'
  | 'applicationId'
  | 'childSubResourceId'
  | 'childSubResourceType'
  | 'collection'
  | 'collectionId'
  | 'clientId'
  | 'configFileId'
  | 'credentialId'
  | 'cronJobId'
  | 'daemonId'
  | 'environmentId'
  | 'networkId'
  | 'networkRuleId'
  | 'operationName'
  | 'parentResourceId'
  | 'parentResourceType'
  | 'pipelineId'
  | 'pipelineStepId'
  | 'projectId'
  | 'resource'
  | 'resourceId'
  | 'resourceType'
  | 'resourceTypePlural'
  | 'resourceTypeToBeLinked'
  | 'roleId'
  | 'serverId'
  | 'serviceId'
  | 'sourceProviderId'
  | 'sshKeyId'
  | 'sslCertificateId'
  | 'subChildSubResourceId'
  | 'subChildSubResourceType'
  | 'subnetId'
  | 'subResourceId'
  | 'subResourceType'
  | 'teamId'
  | 'teamMemberId'
  | 'tokenId'
  | 'personalAccessTokenId'
  | 'invitationId'
  | 'variableId'
  | 'virtualHostId'
  | 'urlSlug'

type RouteParams = {
  [param in Params]?: string
}

export type { Params, RouteParams }
