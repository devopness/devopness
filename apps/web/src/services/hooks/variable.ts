import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (variableId: number) => {
  return devopnessApi.variables.getVariable(variableId)
}

const useVariable = (variableId: number, options: SWRConfiguration = {}) => {
  const { data, error, isValidating } = useSWR(
    variableId ? [variableId, `/variable/${variableId}`] : undefined,
    fetcher,
    options
  )
  return {
    variable: data?.data,
    pageCount: data?.pageCount,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useVariable
