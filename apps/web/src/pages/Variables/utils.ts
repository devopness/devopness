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

function getTargetOption({
  staticData,
  variableResourceType,
  variableResourceVersion,
}: {
  staticData: Exclude<ReturnType<typeof useStaticResource>['data'], undefined>
  variableResourceType: string
  variableResourceVersion: string | undefined
}) {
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

  if ('variable_targets' in staticData) {
    return staticData.variable_targets
  }
}

export type { ResourceTypesVariableSupport }
export { SUPPORTED_RESOURCE_TYPES, getTargetOption }
