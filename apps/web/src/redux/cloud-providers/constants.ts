import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'CLOUD_PROVIDER'

// Redux Types
export const ADD_CREDENTIAL = `${duckNamePrefix}/ADD_CREDENTIAL`
export const ADD_CREDENTIAL_DONE = `${duckNamePrefix}/ADD_CREDENTIAL_DONE`
export const ADD_CREDENTIAL_ERROR = `${duckNamePrefix}/ADD_CREDENTIAL_ERROR`

export const RESET_CREDENTIALS_ERROR = `${duckNamePrefix}/RESET_CREDENTIALS_ERROR`
export const RESET_CREDENTIALS_SUCCESS = `${duckNamePrefix}/RESET_CREDENTIALS_SUCCESS`

export const RESET_CREDENTIAL_DATA = `${duckNamePrefix}/RESET_CREDENTIAL_DATA`

// Redux Actions (format: { type, payload })
export const addCredential = createAction(ADD_CREDENTIAL)
export const addCredentialDone = createAction(ADD_CREDENTIAL_DONE)
export const addCredentialError = createAction(ADD_CREDENTIAL_ERROR)

export const resetCredentialsError = createAction(RESET_CREDENTIALS_ERROR)
export const resetCredentialsSuccess = createAction(RESET_CREDENTIALS_SUCCESS)

export const resetCredentialData = createAction(RESET_CREDENTIAL_DATA)

export type Actions = CreateActionProps
