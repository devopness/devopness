import type { SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'
import type { ResourceType } from 'src/constants/resourceTypes'
import type { ResourceTypesVariableSupport } from 'src/pages/Variables/utils'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

type UseVariablesProps = {
  resourceType: Extract<ResourceType, ResourceTypesVariableSupport>
  resourceId: number | undefined
  currentPage: number | null | undefined
}

const fetcher = async (
  _key: string,
  resourceType: UseVariablesProps['resourceType'],
  resourceId: NonNullable<UseVariablesProps['resourceId']>,
  currentPage: NonNullable<UseVariablesProps['currentPage']>
) =>
  await devopnessApi.variables.listVariablesByResourceType(
    resourceId,
    resourceType,
    currentPage
  )

function useVariables(
  fetchParams: UseVariablesProps | undefined,
  shouldFetch = true,
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
) {
  const { resourceType, resourceId, currentPage } = fetchParams || {}
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(Boolean(resourceId && currentPage && shouldFetch), [
      `variables?/${resourceType}/${resourceId}page=${currentPage}`,
      resourceType,
      resourceId,
      currentPage,
    ]),
    fetcher,
    options
  )

  type AddVariableFunction = (
    variable: SdkModels.VariableCreate & {
      resourceId: UseVariablesProps['resourceId']
      resourceType: UseVariablesProps['resourceType']
    },
    callbackSuccess: Parameters<typeof apiMutate>[1],
    callbackError: Parameters<typeof apiMutate>[2]
  ) => Promise<void>
  // TODO: add some default comportment to callbacks
  const add: AddVariableFunction = async (
    variable,
    callbackSuccess = () => {},
    callbackError = () => {}
  ) => {
    const localResourceId = fetchParams?.resourceId || variable.resourceId
    const localResourceType = fetchParams?.resourceType || variable.resourceType

    if (!localResourceId || !localResourceType) return

    await apiMutate(
      () =>
        devopnessApi.variables.addVariable(
          localResourceId,
          localResourceType,
          variable
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    add,
    isSubmitting: isMutating,
    isLoading: !error && !data,
    isValidating,
    isError: error,
  }
}

export { useVariables }
