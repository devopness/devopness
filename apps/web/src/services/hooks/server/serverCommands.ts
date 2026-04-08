import devopnessApi from 'src/services/devopness/api'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import { isDefined } from 'src/utils/type-guards'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = ([
  serverId,
]: [
  number,
  string,
]) => devopnessApi.servers.getServerCommands(serverId)

type UseServerCommandsProps = {
  serverId: number | undefined
  options?: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>>
}

export function useServerCommands({
  serverId,
  options = {},
}: UseServerCommandsProps) {
  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>
  >(
    handleFetchSWR(isDefined(serverId), [
      serverId,
      `/servers/${serverId}/commands`,
    ]),
    fetcher,
    options
  )

  return {
    data: data?.data,
    error,
    isError: !!error,
    isLoading: !error && !data && isValidating,
    isValidating,
  }
}
