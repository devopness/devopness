import useSWR from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async () => devopnessApi.users.getCurrentUser()
function useProfile (options = {}) {
  const { data, error } = useSWR(`profile`, fetcher, options)

  return {
    profile: data?.data,
    isLoading: !error && !data,
    isError: error
  }
}

export default useProfile
