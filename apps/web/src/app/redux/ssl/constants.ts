import { createAction, CreateActionProps } from '../../../app/helpers/redux'

const duckNamePrefix = 'SSL'

export const ADD_SSL = `${duckNamePrefix}/ADD_SSL`
export const ADD_SSL_DONE = `${duckNamePrefix}/ADD_SSL_DONE`
export const ADD_SSL_ERROR = `${duckNamePrefix}/ADD_SSL_ERROR`

export const RESET_SSL_ERROR = `${duckNamePrefix}/RESET_SSL_ERROR`
export const RESET_SSL_SUCCESS = `${duckNamePrefix}/RESET_SSL_SUCCESS`

export const addSSL = createAction(ADD_SSL)
export const addSSLDone = createAction(ADD_SSL_DONE)
export const addSSLError = createAction(ADD_SSL_ERROR)

export const resetSSLDone = createAction(RESET_SSL_ERROR)
export const resetSSLError = createAction(RESET_SSL_SUCCESS)

export type Actions = CreateActionProps
