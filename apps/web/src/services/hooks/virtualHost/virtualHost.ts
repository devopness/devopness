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
    remove,
  }
}

export { useVirtualHost }
