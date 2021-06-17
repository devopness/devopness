import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'INVITATIONS'

// Redux Types
export const FETCH_ENVIRONMENT_INVITATIONS = `${duckNamePrefix}/FETCH_ENVIRONMENT_INVITATIONS`
export const FETCH_ENVIRONMENT_INVITATIONS_DONE = `${duckNamePrefix}/FETCH_ENVIRONMENT_INVITATIONS_DONE`
export const FETCH_ENVIRONMENT_INVITATIONS_ERROR = `${duckNamePrefix}/FETCH_ENVIRONMENT_INVITATIONS_ERROR`
export const RESET_ENVIRONMENT_INVITATIONS_DATA = `${duckNamePrefix}/RESET_ENVIRONMENT_INVITATIONS_DATA`

// Redux Actions (format: { type, payload })
export const fetchEnvironmentInvitations = createAction(
  FETCH_ENVIRONMENT_INVITATIONS
)
export const fetchEnvironmentInvitationsDone = createAction(
  FETCH_ENVIRONMENT_INVITATIONS_DONE
)
export const fetchEnvironmentInvitationsError = createAction(
  FETCH_ENVIRONMENT_INVITATIONS_ERROR
)
export const resetEnvironmentInvitationsData = createAction(
  RESET_ENVIRONMENT_INVITATIONS_DATA
)

export type Actions = CreateActionProps
