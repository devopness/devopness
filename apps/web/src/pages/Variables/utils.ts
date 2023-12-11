import { SdkModels } from '@devopness/sdk-js'

import type { useStaticResource } from 'src/services/hooks/static'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const UNTYPED_SUPPORTED_RESOURCE_TYPES = [
  'application',
  'service',
  'server',
] as const

const SUPPORTED_RESOURCE_TYPES =
  UNTYPED_SUPPORTED_RESOURCE_TYPES as unknown as TypeGuardReadonlyArray<
    typeof UNTYPED_SUPPORTED_RESOURCE_TYPES
  >

type ResourceTypesVariableSupport =
  (typeof UNTYPED_SUPPORTED_RESOURCE_TYPES)[number]

/**
 * TODO: replace this type for `keyof SdkModels.ApplicationTypes` {@link SdkModels.ApplicationTypes} when your interface is updated to have 'public' and 'private' as keys, instead of '_public' and '_private'
 * @see https://devopness.atlassian.net/browse/DVN-13118
 */
type KeyOfStaticApplicationType = 'public' | 'private'

const APPLICATION_TYPE_MAPPER: Readonly<
  Record<`${SdkModels.ApplicationType}`, KeyOfStaticApplicationType>
> = {
  web: 'public',
  'non-web': 'private',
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
      /**
       * TODO: remove the @ts-expect-error when `SdkModels.ApplicationTypes` {@link SdkModels.ApplicationTypes} interface is updated to have 'public' and 'private' as keys, instead of '_public' and '_private'
       * @see https://devopness.atlassian.net/browse/DVN-13118
       */
      // @ts-expect-error
      APPLICATION_TYPE_MAPPER[variableResourceType]
      // TODO: remove this 'as' once the code above is fixed (ensure that the type is correct)
    ].variables_targets as SdkModels.VariableTargets[] | undefined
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

  if ('variables_targets' in staticData) {
    const serverOptions = staticData.variables_targets

    return serverOptions
  }
}

export type { KeyOfStaticApplicationType, ResourceTypesVariableSupport }
export { SUPPORTED_RESOURCE_TYPES, getTargetOption }
