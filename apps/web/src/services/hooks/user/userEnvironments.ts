import type { SdkExceptions } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = (
  userId: number,
  subscriptionId?: number,
  page?: number,
  perPage?: number
) =>
  devopnessApi.users.environments.listUserEnvironments(
    userId,
    page,
    perPage,
    subscriptionId
  )

type UseUserEnvironmentsProps = {
  userId: number | undefined
  subscriptionId?: number
  page?: number | null
  perPage?: number
}

const useUserEnvironments = (
  { userId, subscriptionId, page, perPage }: UseUserEnvironmentsProps,
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(!!userId, [
      userId,
      subscriptionId,
      page,
      perPage,
      `users/${userId}/environments`,
    ]),
    fetcher,
    options
  )

  return {
    ...data,
    pageCount: data?.pageCount ?? 0,
    data: data?.data ?? [],
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
    error,
  }
}

export { useUserEnvironments }
