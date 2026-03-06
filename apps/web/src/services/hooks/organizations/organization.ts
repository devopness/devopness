import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import { useHandleApiMutate } from '../handleApiMutate'

const fetcher = (organizationId: string) =>
  devopnessApi.organizations.getOrganization(organizationId)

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

  return {
    create,
    update,
    data: data?.data,
    error,
    isError: !!error,
    isLoading: !error && !data,
    isMutating,
    isValidating,
    isSubmitting: isMutating,
  }
}
