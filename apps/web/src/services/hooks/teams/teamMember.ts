import { useState } from 'react'
import type { ApiResponse, SdkExceptions } from '@devopness/sdk-js'
import devopnessApi from 'src/services/devopness/api'
import type { SWRConfiguration } from 'swr'
import useSWR from 'swr'

const fetcher = async ([
  teamId,
  teamMemberId,
]: [
  number,
  number,
  string?,
]) => devopnessApi.teams.members.getTeamMember(teamId, teamMemberId)

export const useTeamMember = (
  teamId?: number,
  teamMemberId?: number,
  options: SWRConfiguration = {}
) => {
  const [
    isRemoving,
    setIsRemoving,
  ] = useState(false)

  const { data, error, isValidating } = useSWR<
    Awaited<ReturnType<typeof fetcher>>,
    SdkExceptions.ErrorResponseData
  >(
    teamId && teamMemberId
      ? [
          teamId,
          teamMemberId,
          `teams/${teamId}/member/${teamMemberId}`,
        ]
      : undefined,
    fetcher,
    options
  )

  // TODO: refactor this to use 'apiMutate' from useHandleApiMutate
  // to pick some example, see src/services/hooks/variable.ts
  const remove = async (
    data: { resourceId: number; subResourceId: number },
    callbackSuccess: (response: ApiResponse<void>) => void,
    errorCallback?: (response: SdkExceptions.ApiError<any>) => void
  ) => {
    const { resourceId: teamMemberId, subResourceId: teamId } = data
    setIsRemoving(true)

    try {
      const response = await devopnessApi.teams.members.deleteTeamMember(
        teamId,
        teamMemberId
      )

      setIsRemoving(true)

      return callbackSuccess(response as Awaited<any>)
    } catch (err: any) {
      const error = err as SdkExceptions.ApiError<any>

      setIsRemoving(false)
      errorCallback && errorCallback(error)
    }
  }

  return {
    data: data?.data.user,
    error: error,
    isError: !!error,
    isLoading: !error && !data,
    teamMember: data?.data,
    // TODO: once 'remove' is refactored to use 'apiMutate' from useHandleApiMutate, change this to use isMutating
    // to pick some example, see src/services/hooks/variable.ts
    isSubmitting: isRemoving,
    isRemoving,
    isValidating,
    remove,
  }
}
