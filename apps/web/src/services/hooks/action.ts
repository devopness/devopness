import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const fetcher = async (actionId: number) =>
  devopnessApi.actions.getAction(actionId)

function useAction(
  actionId: string | undefined | null = null,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) {
  const resourceId = int(actionId)
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(resourceId), [
      resourceId,
    ]),
    fetcher,
    options
  )

  return {
    openedAction: data?.data,
    isLoading: !error && !data?.data,
    isValidating: isValidating,
    isError: !!error,
    error,
  }
}

export default useAction
export { useAction }
