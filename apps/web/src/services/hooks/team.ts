import { useState } from 'react'

import type { ApiResponse, SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import type { TeamMemberData } from 'src/pages/Teams/Members/Summary'
import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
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
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR(
    int(teamId)
      ? [
          int(teamId),
          membersPage,
        ]
      : undefined,
    fetcher,
    options
  )

  interface CreateDataProps {
    projectId: number
    team: SdkModels.TeamProjectCreate
  }
  const create = async (
    { projectId, team }: CreateDataProps,
    callbackSuccess?: (response: ApiResponse<SdkModels.Team>) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      async () => {
        await devopnessApi.projects.teams.addProjectTeam(projectId, team)
      },
      callbackSuccess!,
      callbackError!
    )
  }
  interface TeamUpdate {
    teamId: number
    name: string
  }
  const update = async (
    { teamId, name }: TeamUpdate,
    callbackSuccess?: (response: ApiResponse<void>) => void,
    callbackError?: (error: Error) => void
  ) => {
    apiMutate(
      async () => {
        await devopnessApi.teams.updateTeam(teamId, {
          id: teamId,
          name,
        })
      },
      callbackSuccess!,
      callbackError!
    )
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

  const invitation = async (
    teamId: number,
    invitation: SdkModels.InvitationTeamCreate,
    callbackSuccess: (response: ApiResponse<SdkModels.Invitation>) => void,
    callbackError?: (error: SdkExceptions.ErrorResponseData) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.teams.invitations.addTeamInvitation(teamId, invitation),
      callbackSuccess,
      callbackError
    )
  }

  const unlinkTeam = async (
    data: { environmentId: number; resourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    callbackError: (error: SdkExceptions.ApiError<any>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.environments.teams.unlinkTeamFromEnvironment(
          data.environmentId,
          data.resourceId
        ),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data as DataResponse,
    isLoading: !error && !data,
    isValidating,
    isError: error,
    isRemoving,
    isUpdating: isMutating,
    isRemovingTeamMember: isMutating,
    isSendingInvitation: isMutating,
    isCreating: isMutating,
    isSubmitting: isMutating,
    create,
    invitation,
    mutate,
    update,
    unlinkTeam,
    isUnlinking: isMutating,
    remove,
  }
}

export default useTeam
