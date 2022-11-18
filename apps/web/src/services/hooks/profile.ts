import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async () => devopnessApi.users.getUserCurrent()
function useProfile(options: SWRConfiguration = {}) {
  const { data, error } = useSWR(`profile`, fetcher, options)

  return {
    profile: data?.data,
    isLoading: !error && !data,
    isError: error,
  }
}

export default useProfile
