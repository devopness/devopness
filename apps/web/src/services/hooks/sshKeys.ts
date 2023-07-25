import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from '../devopness/api'

const fetcher = async (environmentId: number, page: number) =>
  devopnessApi.environments.sshKeys.listEnvironmentSshKeys(environmentId, page)

function useSshKeys(
  environmentId: number,
  page: number | null,
  options: SWRConfiguration = {}
) {
  const { data, error, isValidating } = useSWR(
    page && environmentId
      ? [
          environmentId,
          page,
          `${environmentId}/sshKeys/?page=${page}`,
        ]
      : undefined,
    fetcher,
    options
  )

  return {
    sshKeys: data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useSshKeys
