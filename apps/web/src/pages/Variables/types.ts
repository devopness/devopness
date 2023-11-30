import type { ResourceTypePlural } from 'src/constants/resourceTypes'

type VariablePageBaseParams = {
  projectId: string
  environmentId: string
  resourceType: Extract<
    ResourceTypePlural,
    'services' | 'applications' | 'servers'
  >
  resourceId: string
}

export type { VariablePageBaseParams }
