import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => devopnessApi.users.getUserMe()

function useProfile(options: SWRConfiguration = {}) {
  const { data, error } = useSWR<Awaited<ReturnType<typeof fetcher>>>(
    `profile`,
    fetcher,
    options
  )

  return {
    data: data?.data,
    profile: data?.data,
    isLoading: !error && !data,
    isError: error,
  }
}

export default useProfile
export { useProfile }
