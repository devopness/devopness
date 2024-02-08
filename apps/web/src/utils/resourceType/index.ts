import { resourceTypePluralToSdkModel } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { UseResourceData } from 'src/hooks/useResource'
import { isDefined } from 'src/utils/type-guards'

type Resource = ResourceTypePlural | DevopnessResourceTypePlural

function isValidResourceType(resourceOptions: Array<Resource>) {
  const validResourceTypes: string[] =
    resourceOptions || Object.keys(resourceTypePluralToSdkModel)
  return (
    resourceType: Resource | Omit<string, Resource>
  ): resourceType is Resource =>
    validResourceTypes.includes(resourceType as string)
}

function isResourceType<T extends Resource>(resourceName: T) {
  return (resourceType: string): resourceType is T =>
    isValidResourceType([
      resourceName,
    ])(resourceType)
}

function getResourceName(resourceData: UseResourceData) {
  if (!isDefined(resourceData)) return undefined
  if ('name' in resourceData) return resourceData.name
  if ('key' in resourceData) return resourceData.key
  return resourceData.data.name
}

function getOsInfoFromVersionCode<
  Name extends string,
  Major extends string,
  Minor extends string
>(code: `${Name}_${Major}_${Minor}`) {
  const [
    name,
    versionMajor,
    versionMinor,
  ] = code.split('_')

  return {
    name: name as Name,
    version: {
      major: versionMajor as Major,
      minor: versionMinor as Minor,
    },
  }
}

export {
  isValidResourceType,
  isResourceType,
  getResourceName,
  getOsInfoFromVersionCode,
}
