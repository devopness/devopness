import { resourceTypeMapper } from 'src/constants/resourceTypes'
import type { ResourceTypesInApp } from 'src/constants/resourceTypes'
import type { UseResourceData } from 'src/hooks/useResource'
import type { StringUnion } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

export function isValidResourceType(resourceOptions: ResourceTypesInApp[]) {
  const validResourceTypes: string[] =
    resourceOptions || Object.keys(resourceTypeMapper)
  return (
    resourceType: StringUnion<ResourceTypesInApp>
  ): resourceType is ResourceTypesInApp =>
    validResourceTypes.includes(resourceType as string)
}

export function isResourceType<T extends ResourceTypesInApp>(resourceName: T) {
  return (resourceType: string): resourceType is T =>
    isValidResourceType([resourceName])(resourceType)
}

export function getResourceName(resourceData: UseResourceData) {
  if (!isDefined(resourceData)) return undefined
  if ('name' in resourceData) return resourceData.name
  if ('key' in resourceData) return resourceData.key
  return resourceData.data.name
}
