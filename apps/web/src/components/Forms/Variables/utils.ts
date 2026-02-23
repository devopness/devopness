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

const SUCCESS_MESSAGE = {
  'virtual-host':
    'A new deployment is required for your changes to take effect.',
  service:
    'You need to restart or reload the service for your changes to take effect.',
  server:
    'You need to restart or reload the server for your changes to take effect.',
} as const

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
export { getTargetOption, SUCCESS_MESSAGE, SUPPORTED_RESOURCE_TYPES }
