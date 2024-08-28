import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'

const fetcher = (_key: string) =>
  devopnessApi.static.credentialOptions.getStaticCredentialOptions()

type UseStaticCredentialProps = {
  shouldFetch?: boolean
  key?: string
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

function useStaticCredential(props?: UseStaticCredentialProps) {
  const {
    shouldFetch = true,
    key = 'static/credentialOptions',
    options = {},
  } = props ?? {}
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(handleFetchSWR(shouldFetch, key), fetcher, options)

  return {
    data: data?.data,
    isLoading: !error && !data && isValidating,
    isError: error,
    isValidating,
  }
}

export { useStaticCredential }
