import devopnessApi from 'src/services/devopness/api'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  _key,
  applicationId,
  currentPage,
]: [
  string,
  number,
  number,
]) =>
  await devopnessApi.applications.listApplicationVariables(
    applicationId,
    currentPage
  )

function useConfigFilesByApplication(
  applicationId: number | undefined,
  currentPage: number | null | undefined,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    applicationId && currentPage
      ? [
          `applications/${applicationId}/variables?page=${currentPage}`,
          applicationId,
          currentPage,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    data: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    mutate,
  }
}

export default useConfigFilesByApplication
