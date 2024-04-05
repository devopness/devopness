import { SdkModels } from '@devopness/sdk-js'

import type { ResourceType } from 'src/constants/resourceTypes'
import type { useStaticResource } from 'src/services/hooks/static'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const UNTYPED_SUPPORTED_RESOURCE_TYPES = [
  'application',
  'service',
  'server',
  'virtual-host',
] as const satisfies ResourceType[]

const SUPPORTED_RESOURCE_TYPES =
  UNTYPED_SUPPORTED_RESOURCE_TYPES as unknown as TypeGuardReadonlyArray<
    (typeof UNTYPED_SUPPORTED_RESOURCE_TYPES)[number]
  >

type ResourceTypesVariableSupport =
  (typeof UNTYPED_SUPPORTED_RESOURCE_TYPES)[number]

type KeyOfStaticApplicationType = keyof SdkModels.ApplicationTypes

const APPLICATION_TYPE_MAPPER: Readonly<
  Record<`${SdkModels.ApplicationType}`, KeyOfStaticApplicationType>
> = {
  web: 'public_application',
  'non-web': 'private_application',
}

function getTargetOption({
  staticData,
  variableResourceType,
  variableResourceVersion,
}: {
  staticData: Exclude<ReturnType<typeof useStaticResource>['data'], undefined>
  variableResourceType:
    | `${SdkModels.ApplicationType}`
    | Omit<string, `${SdkModels.ApplicationType}`>
  variableResourceVersion: string | undefined
}) {
  if ('application_types' in staticData) {
    const supportedApplicationTypes = Object.values(
      SdkModels.ApplicationType
    ) as unknown as TypeGuardReadonlyArray<`${SdkModels.ApplicationType}`>

    if (!supportedApplicationTypes.includes(variableResourceType))
      return undefined

    return staticData.application_types[
      APPLICATION_TYPE_MAPPER[variableResourceType]
    ].variable_targets
  }

  if ('types' in staticData) {
    const serviceOptions = staticData.types.find(
      (serviceOption) => serviceOption.value === variableResourceType
    )
    if (!isDefined(serviceOptions)) return undefined

    const serviceVersionOptions = serviceOptions.supported_versions.find(
      (version) => version.version === variableResourceVersion
    )
    if (!isDefined(serviceVersionOptions)) return undefined

    return serviceVersionOptions.variable_targets
  }

  return staticData.variable_targets
}

export type { KeyOfStaticApplicationType, ResourceTypesVariableSupport }
export { SUPPORTED_RESOURCE_TYPES, getTargetOption }
