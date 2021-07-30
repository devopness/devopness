import { createAction, CreateActionProps } from '../../helpers/redux'
import { SendEnvironmentInvitation } from './types'

const duckNamePrefix = 'INVITATIONS'

// Redux Types
export const FETCH_ENVIRONMENT_INVITATIONS = `${duckNamePrefix}/FETCH_ENVIRONMENT_INVITATIONS`
export const FETCH_ENVIRONMENT_INVITATIONS_DONE = `${duckNamePrefix}/FETCH_ENVIRONMENT_INVITATIONS_DONE`
export const FETCH_ENVIRONMENT_INVITATIONS_ERROR = `${duckNamePrefix}/FETCH_ENVIRONMENT_INVITATIONS_ERROR`
export const RESET_ENVIRONMENT_INVITATIONS_DATA = `${duckNamePrefix}/RESET_ENVIRONMENT_INVITATIONS_DATA`

export const SEND_ENVIRONMENT_INVITATION = `${duckNamePrefix}/SEND_ENVIRONMENT_INVITATION`
export const SEND_ENVIRONMENT_INVITATION_DONE = `${duckNamePrefix}/SEND_ENVIRONMENT_INVITATION_DONE`
export const SEND_ENVIRONMENT_INVITATION_ERROR = `${duckNamePrefix}/SEND_ENVIRONMENT_INVITATION_ERROR`
export const RESET_ENVIRONMENT_INVITATION_DATA = `${duckNamePrefix}/RESET_ENVIRONMENT_INVITATION_DATA`
export const RESET_ENVIRONMENT_INVITATION_ERROR = `${duckNamePrefix}/RESET_ENVIRONMENT_INVITATION_ERROR`
export const RESET_ENVIRONMENT_INVITATION_SUCCESS = `${duckNamePrefix}/RESET_ENVIRONMENT_INVITATION_SUCCESS`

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
export const sendEnvironmentInvitation = createAction<SendEnvironmentInvitation>(
  SEND_ENVIRONMENT_INVITATION
)
export const sendEnvironmentInvitationDone = createAction(
  SEND_ENVIRONMENT_INVITATION_DONE
)
export const sendEnvironmentInvitationError = createAction(
  SEND_ENVIRONMENT_INVITATION_ERROR
)
export const resetEnvironmentInvitationsData = createAction(
  RESET_ENVIRONMENT_INVITATIONS_DATA
)

export const resetEnvironmentInvitationData = createAction(
  RESET_ENVIRONMENT_INVITATION_DATA
)

export const resetEnvironmentInvitationError = createAction(
  RESET_ENVIRONMENT_INVITATION_ERROR
)

export const resetEnvironmentInvitationSuccess = createAction(
  RESET_ENVIRONMENT_INVITATION_SUCCESS
)

export type Actions = CreateActionProps
