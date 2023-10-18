import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = async (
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

type RequestParams = {
  userId: number | null | undefined
}
type QueryParams = {
  subscriptionId: number | null
  page: number | null
  perPage: number | null
}
export const useUserEnvironment = (
  { userId }: RequestParams,
  { subscriptionId, page, perPage }: Partial<QueryParams> = {},
  options: SWRConfiguration = {}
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
    data: data,
    isLoading: !error && !data,
    isError: !!error,
    isValidating,
  }
}
