import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = ([
  organizationId,
]: [
  string,
  string?,
]) => devopnessApi.organizations.getOrganization(organizationId)

type UseOrganizationProps = {
  organizationId: string | number | undefined
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

type UseOrganizationCreateProps = {
  name: string
}

type UseOrganizationUpdateProps = {
  organizationId: string
  name: string
  urlSlug: string
}

export const useOrganization = (props?: UseOrganizationProps) => {
  const { organizationId, options } = props ?? {}

  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(organizationId), [
      organizationId,
      `/organizations/${organizationId}`,
    ]),
    fetcher,
    options
  )

  const create = async (
    props: UseOrganizationCreateProps,
    callbackSuccess?: (response: ApiResponse<SdkModels.Organization>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.organizations.addOrganization({
          name: props.name,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    props: UseOrganizationUpdateProps,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.organizations.updateOrganization(props.organizationId, {
          id: props.organizationId,
          name: props.name,
          url_slug: props.urlSlug,
        }),
      callbackSuccess,
      callbackError
    )
  }

  /**
   * Remove (delete) an organization
   *
   * @param data.resourceId - Uses generic `resourceId` param for consistency with RemoveResourceContent component
   * which calls remove() on any resource type. For organizations, resourceId is the URL slug (string).
   */
  const remove = async (
    data: { resourceId: string | number },
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.organizations.deleteOrganization>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    const { resourceId: organizationId } = data
    apiMutate(
      () =>
        devopnessApi.organizations.deleteOrganization(String(organizationId)),
      callbackSuccess,
      callbackError
    )
  }

  return {
    create,
    update,
    remove,
    data: data?.data,
    error,
    isError: !!error,
    isLoading: !error && !data,
    isMutating,
    isValidating,
    isSubmitting: isMutating,
  }
}
