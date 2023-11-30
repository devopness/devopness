import type { ResourceTypePlural } from 'src/constants/resourceTypes'

type ResourceTypeConfigFileSupport = 'services' | 'applications'
type ConfigFilesPageBaseParams = {
  projectId: string
  environmentId: string
  // // This is a dynamic route, but Devopness API only gives support to selected resource types below
  resourceType: Extract<ResourceTypePlural, ResourceTypeConfigFileSupport>
  resourceId: string
}

export type { ConfigFilesPageBaseParams }
