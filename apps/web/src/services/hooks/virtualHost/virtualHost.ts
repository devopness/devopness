import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (_key: string, resourceId: number) =>
  devopnessApi.virtualHosts.getVirtualHost(resourceId)

function useVirtualHost(
  virtualHostId: number | null | undefined,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const { apiMutate, isMutating } = useHandleApiMutate()
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(virtualHostId), [
      `/virtual-hosts/${virtualHostId}`,
      virtualHostId,
    ]),
    fetcher,
    options
  )

  const create = async (
    {
      environmentId,
      ...data
      /**
       * TODO: remove explicit application_id after DVN-14330 is completed
       * @see {@link https://devopness.atlassian.net/browse/DVN-14330 | DVN-14330}
       */
    }: { environmentId?: number; application_id?: number | null } & Parameters<
      typeof devopnessApi.environments.virtualHosts.addEnvironmentVirtualHost
    >[1],
    callbackSuccess?: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.virtualHosts.addEnvironmentVirtualHost
        >
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(environmentId)) return

    apiMutate(
      () =>
        devopnessApi.environments.virtualHosts.addEnvironmentVirtualHost(
          environmentId,
          data
        ),
      callbackSuccess,
      callbackError
    )
  }

  const update = async (
    {
      resourceId,
      ...data
      /**
       * TODO: remove explicit application_id after DVN-14330 is completed
       * @see {@link https://devopness.atlassian.net/browse/DVN-14330 | DVN-14330}
       */
    }: { resourceId?: number; application_id?: number | null } & Omit<
      Parameters<typeof devopnessApi.virtualHosts.updateVirtualHost>[1],
      'id'
    >,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.virtualHosts.updateVirtualHost>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    if (!isDefined(resourceId)) return

    apiMutate(
      () =>
        devopnessApi.virtualHosts.updateVirtualHost(resourceId, {
          ...data,
          id: resourceId,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const remove = async (
    data: { resourceId: number },
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.virtualHosts.deleteVirtualHost>
      >
    ) => void,
    callbackError?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.virtualHosts.deleteVirtualHost(data.resourceId),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    isLoading: !error && !data,
    isSubmitting: isMutating,
    isValidating,
    isError: !!error,
    error,
    create,
    update,
    remove,
  }
}

export { useVirtualHost }
