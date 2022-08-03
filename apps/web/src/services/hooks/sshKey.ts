import useSWR, { SWRConfiguration } from 'swr'
import devopnessApi from '../devopness/api'

const fetcher = async (sshKeyId: number) =>
  devopnessApi.sshKeys.getSshKey(sshKeyId)

function useSshKey(sshKeyId: number, options: SWRConfiguration = {}) {
  const { data, error, isValidating } = useSWR(
    sshKeyId ? [sshKeyId, `/sshKey/${sshKeyId}`] : undefined,
    fetcher,
    options
  )

  return {
    sshKey: data?.data,
    isLoading: !error && !data,
    isError: error,
    isValidating,
  }
}

export default useSshKey
