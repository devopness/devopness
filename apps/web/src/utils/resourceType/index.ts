import { resourceTypePluralOptions } from 'src/constants/resourceTypes'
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
    resourceOptions || resourceTypePluralOptions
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

function isResourceTypePlural(
  resourceTypePlural:
    | ResourceTypePlural
    | Omit<string, ResourceTypePlural>
    | undefined
): resourceTypePlural is ResourceTypePlural {
  return resourceTypePluralOptions.includes(resourceTypePlural)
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

function getResourceNameUrl(
  resourceData: UseResourceData | UseResourceListData[number]
) {
  if (!isDefined(resourceData)) return undefined

  /**
   * TODO: remove after DVN-14167 is completed
   * @see {@link https://devopness.atlassian.net/browse/DVN-14167 | DVN-14167}
   */
  if ('domain_name' in resourceData) {
    return `http://${resourceData.domain_name}`
  }

  /**
   * TODO: replace this with isValidUrl(resourceData.name) ? `http://${resourceData.name}` : undefined
   *
   * Ideal solution would validate if resourceData.name is valid URL (IP or Name based)
   *
   * For now, this condition validates if resourceData is virtual-host or ssl-certificate data and uses
   * resourceData.name without further validation
   *
   * This relies on the fact that 'application_listen_address' is a field exclusive to virtual
   * host resource type and 'issuer' is a field exclusive to ssl-certificate resource type, not found
   * in other resource types
   */
  if (
    'application_listen_address' in resourceData ||
    'issuer' in resourceData
  ) {
    return `http://${resourceData.name}`
  }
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
  isResourceTypePlural,
  getResourceName,
  getResourceNameUrl,
  getOsInfoFromVersionCode,
}
