import { resourceTypePluralToSdkModel } from 'src/constants/resourceTypes'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import type { UseResourceData } from 'src/hooks/useResource'
import type { UseResourceListData } from 'src/hooks/useResourceList'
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

function getResourceName(
  resourceData: UseResourceData | UseResourceListData[number]
) {
  if (!isDefined(resourceData)) return undefined
  if ('name' in resourceData) return resourceData.name
  if ('key' in resourceData) return resourceData.key
  if ('provider_user_nickname' in resourceData)
    return resourceData.provider_user_nickname
  if ('user' in resourceData) return resourceData.user.name
  return undefined
}

function getOsInfoFromVersionCode<
  Name extends string,
  Major extends string,
  Minor extends string,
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
