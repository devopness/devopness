import { SdkModels } from '@devopness/sdk-js'

import devopnessApi, { handleApiResponse } from './api'

export default {
  addTeamProject: (
    projectId: number,
    teamCreate: SdkModels.TeamProjectCreate,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.projects.teams.addProjectTeam(projectId, teamCreate)
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  // listEnvironmentTeams: (
  //   environmentId: number,
  //   callbackSuccess: Function,
  //   callbackError: Function
  // ) => {
  //   return handleApiResponse(
  //     () => {
  //       return devopnessApi.environments.teams.listEnvironmentTeams(
  //         environmentId
  //       )
  //     },
  //     callbackSuccess,
  //     callbackError,
  //     { handleResponse: (response) => response }
  //   )
  // },
  listTeamInvitations: (
    teamId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.teams.invitations.listTeamInvitations(teamId)
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  listTeamMembers: (
    teamId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.teams.members.listTeamMembers(teamId)
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  getTeamMember: (
    teamId: number,
    memberId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.teams.members.getTeamMember(teamId, memberId)
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
  deleteTeamMember: (
    teamId: number,
    memberId: number,
    callbackSuccess: Function,
    callbackError: Function
  ) => {
    return handleApiResponse(
      () => {
        return devopnessApi.teams.members.deleteTeamMember(teamId, memberId)
      },
      callbackSuccess,
      callbackError,
      { handleResponse: (response) => response }
    )
  },
}
