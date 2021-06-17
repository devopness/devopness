import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'TEAMS'

// Redux Types
export const DELETE_TEAM_MEMBER = `${duckNamePrefix}/DELETE_TEAM_MEMBER`
export const DELETE_TEAM_MEMBER_DONE = `${duckNamePrefix}/DELETE_TEAM_MEMBER_DONE`
export const DELETE_TEAM_MEMBER_ERROR = `${duckNamePrefix}/DELETE_TEAM_MEMBER_ERROR`
export const RESET_TEAMS_SUCCESS = `${duckNamePrefix}/RESET_TEAMS_SUCCESS`
export const RESET_TEAMS_ERROR = `${duckNamePrefix}/RESET_TEAMS_ERROR`
export const RESET_TEAMS_DATA = `${duckNamePrefix}/RESET_TEAMS_DATA`

// Redux Actions (format: { type, payload })
export const deleteTeamMember = createAction(DELETE_TEAM_MEMBER)
export const deleteTeamMemberDone = createAction(DELETE_TEAM_MEMBER_DONE)
export const deleteTeamMemberError = createAction(DELETE_TEAM_MEMBER_ERROR)
export const resetEnvironmentTeamsSuccess = createAction(RESET_TEAMS_SUCCESS)
export const resetEnvironmentTeamsError = createAction(RESET_TEAMS_ERROR)
export const resetEnvironmentTeamsData = createAction(RESET_TEAMS_DATA)

export type Actions = CreateActionProps
