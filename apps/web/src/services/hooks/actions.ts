import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async () => {
  const actions = await devopnessApi.actions.listActions()
  return { actions }
}

const useAction = () => {
  const { data, error, isValidating } = useSWR('actions', fetcher, {
    refreshInterval: 10000,
    refreshWhenHidden: true,
  })
  return {
    actions: data?.actions,
    isLoading: !error && !data?.actions,
    isValidating: isValidating,
    isError: error,
  }
}

export default useAction
