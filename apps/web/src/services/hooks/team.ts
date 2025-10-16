import { useState } from 'react'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

import devopnessApi from 'src/services/devopness/api'
import { useHandleApiMutate } from 'src/services/hooks/handleApiMutate'
import { handleFetchSWR } from 'src/utils/handleFetchSWR'
import int from 'src/utils/int'
import { isDefined } from 'src/utils/type-guards'

const fetcher = (_key: string, teamId: number) =>
  devopnessApi.teams.getTeam(teamId)

const useTeam = (
  teamId?: number | undefined,
  options: SWRConfiguration<Awaited<ReturnType<typeof fetcher>>> = {}
) => {
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)
  const { apiMutate, isMutating } = useHandleApiMutate()

  const { data, error, isValidating, mutate } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    handleFetchSWR(isDefined(teamId), [
      `/teams/${teamId}`,
      int(teamId),
    ]),
    fetcher,
    options
  )

  interface CreateDataProps {
    projectId: number
    team: SdkModels.TeamProjectCreate
  }
  const create = async (
    { projectId, team }: CreateDataProps,
    callbackSuccess?: (
      response: Awaited<
        ReturnType<typeof devopnessApi.projects.teams.addProjectTeam>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () => devopnessApi.projects.teams.addProjectTeam(projectId, team),
      callbackSuccess,
      callbackError
    )
  }

  interface TeamUpdate {
    teamId: number
    name: string
  }
  const update = async (
    { teamId, name }: TeamUpdate,
    callbackSuccess?: (
      response: Awaited<ReturnType<typeof devopnessApi.teams.updateTeam>>
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.teams.updateTeam(teamId, {
          id: teamId,
          name,
        }),
      callbackSuccess,
      callbackError
    )
  }

  const remove = async (
    data: { resourceId: number },
    callback: (
      response: Awaited<ReturnType<typeof devopnessApi.teams.deleteTeam>>
    ) => void,
    errorCallback?: (response: SdkExceptions.ApiError<unknown>) => void
  ) => {
    try {
      const { resourceId: teamId } = data
      setIsRemoving(true)
      const response = await devopnessApi.teams.deleteTeam(teamId)
      setIsRemoving(false)
      mutate()
      return callback(response)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<unknown>
      setIsRemoving(false)
      errorCallback && errorCallback(error)
    }
  }

  const invitation = async (
    teamId: number,
    invitation: SdkModels.InvitationTeamCreate,
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.teams.invitations.addTeamInvitation>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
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
    callbackSuccess: (
      response: Awaited<
        ReturnType<
          typeof devopnessApi.environments.teams.unlinkTeamFromEnvironment
        >
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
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

  const acceptInvitation = async (
    invitationId: string,
    token: string,
    callbackSuccess: (
      response: Awaited<
        ReturnType<typeof devopnessApi.teamInvitations.acceptTeamInvitation>
      >
    ) => void,
    callbackError?: (error: SdkExceptions.ApiError<unknown>) => void
  ) => {
    apiMutate(
      () =>
        devopnessApi.teamInvitations.acceptTeamInvitation(invitationId, token),
      callbackSuccess,
      callbackError
    )
  }

  return {
    data: data?.data,
    pageCount: data?.pageCount ?? 0,
    isLoading: !error && !data,
    isError: !!error,
    error,
    isValidating,
    isRemoving,
    isUpdating: isMutating,
    isRemovingTeamMember: isMutating,
    isSendingInvitation: isMutating,
    isCreating: isMutating,
    isSubmitting: isMutating,
    create,
    invitation,
    acceptInvitation,
    mutate,
    update,
    unlinkTeam,
    isUnlinking: isMutating,
    remove,
  }
}

export { useTeam }
