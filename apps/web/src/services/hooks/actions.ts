import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (actionId: number) =>
  devopnessApi.actions.getAction(actionId)

const useAction = (actionId: any) => {
  const { data, error, isValidating } = useSWR(
    actionId,
    fetcher,
    {
      refreshInterval: 10000,
    }
  )
  return {
    openedAction: data,
    isLoading: !error && !data,
    isValidating: isValidating,
    isError: error,
  }
}

export default useAction
