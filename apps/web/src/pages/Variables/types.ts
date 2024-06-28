import type { ResourceTypePlural } from 'src/constants/resourceTypes'

type VariablePageBaseParams = {
  projectId: string
  environmentId: string
  resourceType: Extract<ResourceTypePlural, 'services' | 'servers'>
  resourceId: string
}

export type { VariablePageBaseParams }
