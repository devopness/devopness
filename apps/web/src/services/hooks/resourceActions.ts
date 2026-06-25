import type { SdkExceptions } from '@devopness/sdk-js'
import { camelCase } from 'lodash'
import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { resourceTypePluralOptions } from 'src/constants/resourceTypes'
import type { Operation } from 'src/hooks/useUserPermissions'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import type { CamelCase, Singularize } from 'src/utils/type-guards'
import { isObjectKeyValidator } from 'src/utils/type-guards'

/**
 * Gets a method type from the Devopness API client by combining a resource name and operation
 *
 * For example, if you want to get the type of the "get status" operation for servers:
 * 1. Resource 'servers' + Operation 'get_status'
 * 2. Becomes devopnessApi.servers.getStatusServer
 * 3. Which has type: (serverId: number) => Promise<ApiResponse<void>>
 *
 * @example
 * // Get the type of the "get status" operation for servers
 * type ServerStatus = ApiMethod<'servers', 'get_status'>
 * // Results in: (serverId: number) => Promise<ApiResponse<void>>
 */
type ApiMethod<
  TResource extends ResourceTypePlural, // e.g. 'servers', 'applications'
  TOperation extends Operation, // e.g. 'get_status', 'restart'
> = (typeof devopnessApi)[CamelCase<TResource>][`${CamelCase<TOperation>}${Capitalize<CamelCase<Singularize<TResource>>>}` &
  keyof (typeof devopnessApi)[CamelCase<TResource>]]

/**
 * A safer version of ApiMethod that handles cases where an operation doesn't exist for a resource
 *
 * Why do we need this?
 * - Not all operations exist for every resource
 * - For example, 'get_status' exists for servers but not for applications
 * - This type will return 'never' for invalid combinations instead of causing errors
 *
 * How it works:
 * 1. Takes a resource type (like 'servers') and operation (like 'get_status')
 * 2. Checks if that operation actually exists for that resource
 * 3. If it exists: returns the method type
 * 4. If it doesn't exist: returns 'never' (which means "this combination isn't valid")
 *
 * @example
 * // Valid: servers have a get_status operation
 * type ValidCase = SafeApiMethod<'servers', 'get_status'>
 * // Returns: (serverId: number) => Promise<ApiResponse<void>>
 *
 * // Invalid: applications don't have get_status
 * type InvalidCase = SafeApiMethod<'applications', 'get_status'>
 * // Returns: never
 *
 * // Works with multiple resources - only keeps valid ones
 * type MultipleCase = SafeApiMethod<'servers' | 'applications', 'get_status'>
 * // Only keeps the servers case since applications is invalid
 */
type SafeApiMethod<
  TResource extends ResourceTypePlural,
  TOperation extends Operation,
> = TResource extends any // Process each resource type separately
  ? TOperation extends any // Process each operation separately
    ? // Check if this specific combination exists in the API
      `${CamelCase<TOperation>}${Capitalize<CamelCase<Singularize<TResource>>>}` extends keyof (typeof devopnessApi)[CamelCase<TResource>]
      ? ApiMethod<TResource, TOperation> // If it exists, return the method type
      : never // If it doesn't exist, filter it out with 'never'
    : never
  : never

type PipelineActionParams = Parameters<
  typeof devopnessApi.pipelines.actions.addPipelineAction
>[1] & {
  trigger_comment?: string
}

/**
 * Hook for handling resource actions with type-safe API operations
 * @param props Configuration for the resource action
 * @returns Object containing the create function and loading state
 *
 * @example
 * const { create, isMutating } = useResourceActions({
 *   environmentId: 123,
 *   resourceId: 456,
 *   resourceTypePlural: 'servers'
 * });
 *
 * // Type-safe operation handling
 * create({ operation: 'get_status' },
 *   (response) => {
 *     // typeof response === ReturnType<typeof devopnessApi.servers.getStatusServer>
 *   }
 * );
 */
function useResourceActions<
  TResourceType extends ResourceTypePlural,
  TOperation extends Exclude<Operation, 'connect'>,
>(props: {
  environmentId?: number
  resourceId?: number
  resourceTypePlural?: TResourceType | Omit<string, TResourceType>
}) {
  const { apiMutate, isMutating } = useHandleApiMutate()

  const create = (
    {
      operation: operationParam,
      servers,
      trigger_comment: triggerComment,
    }: {
      operation: TOperation | Omit<string, Operation>
    } & Pick<PipelineActionParams, 'servers' | 'trigger_comment'>,
    callbackSuccess?: (
      response: Awaited<ReturnType<SafeApiMethod<TResourceType, TOperation>>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!resourceTypePluralOptions.includes(props.resourceTypePlural)) {
      const error = new Error(
        `Invalid Param: ${props.resourceTypePlural} is not a valid resource type`
      )
      if (callbackError) {
        callbackError(error as SdkExceptions.ApiError<unknown>)
      } else {
        throw error
      }
      return
    }

    const operation = camelCase(
      operationParam as string
    ) as CamelCase<TOperation>

    const resourceTypePlural = camelCase(props.resourceTypePlural) as CamelCase<
      typeof props.resourceTypePlural
    >

    const resourceOperations = devopnessApi[resourceTypePlural]

    const resourceTypeHumanReadable = (
      resourceTypePlural === 'cronjobs'
        ? 'CronJob'
        : `${resourceTypePlural[0].toUpperCase()}${resourceTypePlural.slice(1, -1)}`
    ) as Singularize<Capitalize<typeof resourceTypePlural>>

    const resourceOperation =
      `${operation}${resourceTypeHumanReadable}` as const

    if (!isObjectKeyValidator(resourceOperations)(resourceOperation)) {
      const error = new Error(
        `Operation not found: 'devopnessApi.${resourceTypePlural}.${resourceOperation}' not found`
      )
      if (callbackError) {
        callbackError(error as SdkExceptions.ApiError<unknown>)
      } else {
        throw error
      }
      return
    }

    apiMutate(
      () =>
        (
          resourceOperations[resourceOperation] as (
            id: number,
            params: { environment_id: number } & Pick<
              PipelineActionParams,
              'servers' | 'trigger_comment'
            >
          ) => Promise<unknown>
        )(props.resourceId!, {
          environment_id: props.environmentId!,
          servers,
          trigger_comment: triggerComment,
        }),
      callbackSuccess,
      callbackError
    )
  }

  return {
    create,
    isMutating,
  }
}

export { useResourceActions }
