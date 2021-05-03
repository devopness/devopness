import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'CLOUD_PROVIDER'

// Redux Types
export const ADD_CREDENTIAL = `${duckNamePrefix}/ADD_CREDENTIAL`
export const ADD_CREDENTIAL_DONE = `${duckNamePrefix}/ADD_CREDENTIAL_DONE`
export const ADD_CREDENTIAL_ERROR = `${duckNamePrefix}/ADD_CREDENTIAL_ERROR`

export const FETCH_CREDENTIALS = `${duckNamePrefix}/FETCH_CREDENTIALS`
export const FETCH_CREDENTIALS_DONE = `${duckNamePrefix}/FETCH_CREDENTIALS_DONE`
export const FETCH_CREDENTIALS_ERROR = `${duckNamePrefix}/FETCH_CREDENTIALS_ERROR`

export const FETCH_CREDENTIAL_BY_ID = `${duckNamePrefix}/FETCH_CREDENTIAL_BY_ID`
export const FETCH_CREDENTIAL_BY_ID_DONE = `${duckNamePrefix}/FETCH_CREDENTIAL_BY_ID_DONE`
export const FETCH_CREDENTIAL_BY_ID_ERROR = `${duckNamePrefix}/FETCH_CREDENTIAL_BY_ID_ERROR`

export const DELETE_CREDENTIAL_BY_ID = `${duckNamePrefix}/DELETE_CREDENTIAL_BY_ID`
export const DELETE_CREDENTIAL_BY_ID_DONE = `${duckNamePrefix}/DELETE_CREDENTIAL_BY_ID_DONE`
export const DELETE_CREDENTIAL_BY_ID_ERROR = `${duckNamePrefix}/DELETE_CREDENTIAL_BY_ID_ERROR`

export const RESET_OPENED_CREDENTIAL_DATA = `${duckNamePrefix}/RESET_OPENED_CREDENTIAL_DATA`
export const RESET_OPENED_CREDENTIAL_ERROR = `${duckNamePrefix}/RESET_OPENED_CREDENTIAL_ERROR`
export const RESET_OPENED_CREDENTIAL_SUCCESS = `${duckNamePrefix}/RESET_OPENED_CREDENTIAL_SUCCESS`

export const RESET_CREDENTIALS_ERROR = `${duckNamePrefix}/RESET_CREDENTIALS_ERROR`
export const RESET_CREDENTIALS_SUCCESS = `${duckNamePrefix}/RESET_CREDENTIALS_SUCCESS`

export const RESET_CREDENTIAL_DATA = `${duckNamePrefix}/RESET_CREDENTIAL_DATA`

// Redux Actions (format: { type, payload })
export const addCredential = createAction(ADD_CREDENTIAL)
export const addCredentialDone = createAction(ADD_CREDENTIAL_DONE)
export const addCredentialError = createAction(ADD_CREDENTIAL_ERROR)

export const fetchCredentials = createAction(FETCH_CREDENTIALS)
export const fetchCredentialsDone = createAction(FETCH_CREDENTIALS_DONE)
export const fetchCredentialsError = createAction(FETCH_CREDENTIALS_ERROR)

export const fetchCredentialById = createAction(FETCH_CREDENTIAL_BY_ID)
export const fetchCredentialByIdDone = createAction(FETCH_CREDENTIAL_BY_ID_DONE)
export const fetchCredentialByIdError = createAction(
  FETCH_CREDENTIAL_BY_ID_ERROR
)

export const deleteCredentialById = createAction(DELETE_CREDENTIAL_BY_ID)
export const deleteCredentialByIdDone = createAction(
  DELETE_CREDENTIAL_BY_ID_DONE
)
export const deleteCredentialByIdError = createAction(
  DELETE_CREDENTIAL_BY_ID_ERROR
)

export const resetOpenedCredentialData = createAction(
  RESET_OPENED_CREDENTIAL_DATA
)
export const resetOpenedCredentialError = createAction(
  RESET_OPENED_CREDENTIAL_ERROR
)
export const resetOpenedCredentialsSuccess = createAction(
  RESET_OPENED_CREDENTIAL_SUCCESS
)

export const resetCredentialsError = createAction(RESET_CREDENTIALS_ERROR)
export const resetCredentialsSuccess = createAction(RESET_CREDENTIALS_SUCCESS)

export const resetCredentialData = createAction(RESET_CREDENTIAL_DATA)

export type Actions = CreateActionProps
