import { useState } from 'react'

import { ApiResponse } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import devopnessApi from 'src/services/devopness/api'

const fetcher = async (teamId: number) => {
  return devopnessApi.teams.getTeam(teamId)
}

const useTeam = (
  teamId?: number | undefined,
  options: SWRConfiguration = {}
) => {
  const [isUpdating, setIsUpdating] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    teamId?.toString(),
    fetcher,
    options
  )

  const update = async (
    teamId: number,
    name: string,
    callback: (response: ApiResponse<void>) => void
  ) => {
    try {
      setIsUpdating(true)
      const response = await devopnessApi.teams.updateTeam(teamId, {
        name,
        id: teamId,
      })
      setIsUpdating(false)
      mutate()
      return callback(response)
    } catch (error) {
      setIsUpdating(false)
      throw error
    }
  }

  return {
    team: data,
    loading: !error && !data,
    isValidating,
    isError: error,
    mutate,
    update,
    isUpdating,
  }
}

export default useTeam
