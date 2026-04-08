import type { SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  projectId,
  page,
  perPage,
]: [
  number,
  number?,
  number?,
  string?,
]) => devopnessApi.apiTokens.listProjectApiTokens(projectId, page, perPage)

interface UseProjectAPITokensProps {
  projectId: number | undefined
  page?: number | null
  perPage?: number
  options?: SWRConfiguration<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >
}

export const useProjectAPITokens = ({
  projectId,
  page,
  perPage,
  options = {},
}: UseProjectAPITokensProps) => {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(projectId), [
      projectId,
      page,
      perPage,
      `projects/${projectId}/tokens?page=${page}&perPage=${perPage}`,
    ]),
    fetcher,
    options
  )

  return {
    error,
    isError: !!error,
    isLoading: !error && !data,
    data: data?.data ?? [],
    isValidating,
    pageCount: data?.pageCount ?? 0,
  }
}
