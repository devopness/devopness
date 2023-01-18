import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'TEAMS'

// Redux Types

export const LIST_TEAM_MEMBERS = `${duckNamePrefix}/LIST_TEAM_MEMBERS`
export const LIST_TEAM_MEMBERS_DONE = `${duckNamePrefix}/LIST_TEAM_MEMBERS_DONE`
export const LIST_TEAM_MEMBERS_ERROR = `${duckNamePrefix}/LIST_TEAM_MEMBERS_ERROR`

export const DELETE_TEAM_MEMBER = `${duckNamePrefix}/DELETE_TEAM_MEMBER`
export const DELETE_TEAM_MEMBER_DONE = `${duckNamePrefix}/DELETE_TEAM_MEMBER_DONE`
export const DELETE_TEAM_MEMBER_ERROR = `${duckNamePrefix}/DELETE_TEAM_MEMBER_ERROR`

export const RESET_TEAM_MEMBER_SUCCESS = `${duckNamePrefix}/RESET_TEAM_MEMBER_SUCCESS`
export const RESET_TEAM_MEMBER_ERROR = `${duckNamePrefix}/RESET_TEAM_MEMBER_ERROR`
export const RESET_TEAM_MEMBER_DATA = `${duckNamePrefix}/RESET_TEAM_MEMBER_DATA`

// Redux Actions (format: { type, payload })

export const listTeamMembers = createAction(LIST_TEAM_MEMBERS)
export const listTeamMembersDone = createAction(LIST_TEAM_MEMBERS_DONE)
export const listTeamMembersError = createAction(LIST_TEAM_MEMBERS_ERROR)

export const deleteTeamMember = createAction(DELETE_TEAM_MEMBER)
export const deleteTeamMemberDone = createAction(DELETE_TEAM_MEMBER_DONE)
export const deleteTeamMemberError = createAction(DELETE_TEAM_MEMBER_ERROR)

export const resetTeamMemberSuccess = createAction(RESET_TEAM_MEMBER_SUCCESS)
export const resetTeamMemberError = createAction(RESET_TEAM_MEMBER_ERROR)
export const resetTeamMemberData = createAction(RESET_TEAM_MEMBER_DATA)

export type Actions = CreateActionProps
