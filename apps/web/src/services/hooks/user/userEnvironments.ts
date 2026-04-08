import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  userId,
  subscriptionId,
  page,
  perPage,
]: [
  string,
  number?,
  number?,
  number?,
]) =>
  devopnessApi.users.environments.listUserEnvironments(
    userId,
    page,
    perPage,
    subscriptionId
  )

type UseUserEnvironmentsProps = {
  userId: string | undefined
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
