import { useState } from 'react'

import { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import useSWR, { SWRConfiguration } from 'swr'

import { useNotifications } from 'src/hooks/notification'
import { TeamMemberData } from 'src/pages/Teams/Members/Summary'
import devopnessApi, { handleApiMutate } from 'src/services/devopness/api'
import int from 'src/utils/int'

type DataResponse = {
  data: SdkModels.Team
  status: number
  pageCount: number
  invitations: {
    status: number
    data: SdkModels.Invitation[]
    pageCount: number
  }
  members: {
    status: number
    data: TeamMemberData[]
    pageCount: number
  }
}

const fetcher = async (
  teamId: number,
  membersPage: number,
  invitationsPage: number
) => {
  return {
    ...(await devopnessApi.teams.getTeam(teamId)),
    members: {
      ...(await devopnessApi.teams.members.listTeamMembers(
        teamId,
        membersPage
      )),
    },
    invitations: {
      ...(await devopnessApi.teams.invitations.listTeamInvitations(
        teamId,
        invitationsPage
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
  const [isSendInvitation, setIsSendInvitation] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)
  const [isRemovingTeamMember, setIsRemovingTeamMember] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const { data, error, isValidating, mutate } = useSWR(
    int(teamId) ? [int(teamId), membersPage] : undefined,
    fetcher,
    options
  )
  const { notifyError } = useNotifications()

  const create = async (
    projectId: number,
    team: SdkModels.TeamProjectCreate,
    callbackSuccess?: (response: ApiResponse<SdkModels.Team>) => void,
    callbackError?: (error: Error) => void
  ) => {
    setIsCreating(true)

    handleApiMutate(
      async () => {
        await devopnessApi.projects.teams.addProjectTeam(projectId, team)
      },
      callbackSuccess!,
      callbackError!
    )

    setIsCreating(false)
  }

  const update = async (
    teamId: number,
    name: string,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    setIsUpdating(true)

    handleApiMutate(
      async () => {
        await devopnessApi.teams.updateTeam(teamId, {
          id: teamId,
          name,
        })
      },
      callbackSuccess!,
      callbackError!
    )

    setIsUpdating(false)
  }

  const remove = async (
    data: { resourceId: number },
    callback: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    try {
      const { resourceId: teamId } = data
      setIsRemoving(true)
      const response = await devopnessApi.teams.deleteTeam(teamId)
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>

      setIsRemoving(false)

      errorCallback && errorCallback(error)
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

  const invitation = async (
    teamId: number,
    invitation: SdkModels.InvitationTeamCreate,
    callback: (response: ApiResponse<SdkModels.Invitation>) => void
  ) => {
    try {
      setIsSendInvitation(true)
      const response = await devopnessApi.teams.invitations.addTeamInvitation(
        teamId,
        invitation
      )
      setIsSendInvitation(false)
      mutate()
      return callback(response)
    } catch (error) {
      setIsSendInvitation(false)
      throw error
    }
  }

  return {
    data: data as DataResponse,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isRemoving,
    isUpdating,
    isRemovingTeamMember,
    isSendInvitation,
    isCreating,
    create,
    invitation,
    fetcher,
    mutate,
    update,
    remove,
    removeTeamMember,
  }
}

export default useTeam
