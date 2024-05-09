import { camelCase } from 'lodash'

import type { ResourceTypePlural } from 'src/constants/resourceTypes'
import { resourceTypePluralOptions } from 'src/constants/resourceTypes'
import type { Operation } from 'src/hooks/useUserPermissions'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import int from 'src/utils/int'
import type { CamelCase, Singularize } from 'src/utils/type-guards'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

function useResourceActions(props: {
  resourceTypePlural?: ResourceTypePlural | Omit<string, ResourceTypePlural>
  resourceId?: string
  environmentId?: string
}) {
  const { apiMutate } = useHandleApiMutate()
  const resourceId = int(props.resourceId)
  const environmentId = int(props.environmentId)

  return (operationParam: Operation | Omit<string, Operation>) => {
    if (
      !isDefined(resourceId) ||
      !isDefined(environmentId) ||
      !resourceTypePluralOptions.includes(props.resourceTypePlural)
    )
      return

    const operation = camelCase(
      operationParam as string
    ) as CamelCase<Operation>

    const resourceTypePlural = camelCase(props.resourceTypePlural) as CamelCase<
      typeof props.resourceTypePlural
    >

    const resourceOperations = devopnessApi[resourceTypePlural]

    const resourceTypeHumanReadable =
      `${resourceTypePlural[0].toUpperCase()}${resourceTypePlural.slice(1, -1)}` as Singularize<
        Capitalize<typeof resourceTypePlural>
      >

    const resourceOperationUnmapped =
      `${operation}${resourceTypeHumanReadable}` as const

    /**
     * TODO: remove override after SDK update in DVN-14605
     *
     * @link {https://devopness.atlassian.net/browse/DVN-14605 | DVN-14605}
     */
    const resourceOperation =
      resourceOperationUnmapped === 'getStatusService'
        ? ('updateStatusService' as const)
        : resourceOperationUnmapped

    if (!isObjectKeyValidator(resourceOperations)(resourceOperation)) {
      console.error(
        `devopnessApi.${resourceTypePlural}.${resourceOperation} not found`
      )
      return
    }

    apiMutate(() =>
      (
        resourceOperations[resourceOperation] as (
          id: Number,
          params: { environment_id: Number }
        ) => Promise<unknown>
      )(resourceId, {
        environment_id: environmentId,
      })
    )
  }
}

export { useResourceActions }
