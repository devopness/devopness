import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useNotifications } from 'src/hooks/notification'
import devopnessApi from 'src/services/devopness/api'

const fetcher = async (teamId: number, membersPage: number) => {
  return {
    ...(await devopnessApi.teams.getTeam(teamId)),
    members: {
      ...(await devopnessApi.teams.members.listTeamMembers(
        teamId,
        membersPage
      )),
    },
  }
}

const useTeam = (
  teamId?: number | undefined,
  options: SWRConfiguration = {},
  membersPage: number | null = 1
) => {
  const [isUpdating, setIsUpdating] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)
  const [isRemovingTeamMember, setIsRemovingTeamMember] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    [teamId?.toString(), membersPage],
    fetcher,
    options
  )
  const { notifyError } = useNotifications()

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

  const remove = async (
    teamId: number,
    callback: (response: ApiResponse<void>) => void
  ) => {
    try {
      setIsRemoving(true)
      const response = await devopnessApi.teams.deleteTeam(teamId)
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(
        error.message +
          ' Members:' +
          data.data.project.os_users.map((user: any) => ` ${user.name}`) +
          '.'
      )
      setIsRemoving(false)
    }
  }

  const removeTeamMember = async (
    teamId: number,
    memberId: number,
    callback: (response: ApiResponse<void>) => void
  ) => {
    try {
      setIsRemovingTeamMember(true)
      const response = await devopnessApi.teams.members.deleteTeamMember(
        teamId,
        memberId
      )
      setIsRemovingTeamMember(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<SdkModels.SourceProvider>

      notifyError(error.message)
      setIsRemovingTeamMember(false)
    }
  }

  return {
    team: data,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isRemoving,
    isUpdating,
    isRemovingTeamMember,
    fetcher,
    mutate,
    update,
    remove,
    removeTeamMember,
  }
}

export default useTeam
