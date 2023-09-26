import { SdkModels } from '@devopness/sdk-js'

import type { useStaticResource } from 'src/hooks/useStaticResource'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

const UNTYPED_SUPPORTED_RESOURCE_TYPES = [
  'application',
  'service',
] as const

const SUPPORTED_RESOURCE_TYPES =
  UNTYPED_SUPPORTED_RESOURCE_TYPES as unknown as TypeGuardReadonlyArray<
    typeof UNTYPED_SUPPORTED_RESOURCE_TYPES
  >

/**
 * TODO: replace this type for `keyof SdkModels.StaticApplicationType` when SDK is updated
 */
type KeyOfStaticApplicationType = 'public' | 'private'

const APPLICATION_TYPE_MAPPER: Readonly<
  Record<`${SdkModels.ApplicationType}`, KeyOfStaticApplicationType>
> = {
  web: 'public',
  'non-web': 'private',
}

/**
 * The target defining how the variable key/value pair will be deployed
 *
 * TODO: delete this type when `StaticApplicationType.*.variable_targets`
 *       type is updated, instead using `Array<object>`
 */
interface VariableTargetList {
  /** The variable target name */
  name:
    | 'resource-config-file'
    | 'nginx-http-server'
    | 'my-cnf'
    | 'newrelic-infra-yml'
    | 'nginx-conf'
    | 'nginx-main'
    | 'nginx-http'
    | 'os-env-var'
    | 'php-cli_php-ini'
    | 'php-fpm_php-fpm-conf'
    | 'php-fpm_php-ini'
    | 'php-fpm_pool-d-www-conf'
    | 'redis-conf'
    | 'supervisord-conf'
  /** Human readable version of the variable target name */
  name_human_readable: string
  /** Text describing what is the variable target */
  hint: string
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
       * TODO: remove ts comment when SdkModels.StaticApplicationType keys are updated to match API response
       @ts-expect-error*/
      APPLICATION_TYPE_MAPPER[variableResourceType]
    ].variables_targets as VariableTargetList[]
  }

  const serviceOptions = staticData.types.find(
    (serviceOption) => serviceOption.value === variableResourceType
  )
  if (!isDefined(serviceOptions)) return undefined

  const serviceVersionOptions = serviceOptions.supported_versions.find(
    (version) => version.version === variableResourceVersion
  )
  if (!isDefined(serviceVersionOptions)) return undefined

  return serviceVersionOptions.variable_targets as VariableTargetList[]
}

export type { KeyOfStaticApplicationType }
export { SUPPORTED_RESOURCE_TYPES, getTargetOption }
