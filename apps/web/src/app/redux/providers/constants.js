import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROVIDERS'

// Redux Types
export const SET_PROVIDERS = `${duckNamePrefix}/SET_PROVIDERS`

export const SELECT_PROVIDER = `${duckNamePrefix}/SELECT_PROVIDER`

// Redux Actions (format: { type, payload })
export const setProviders = createAction(SET_PROVIDERS)

export const selectProvider = createAction(SELECT_PROVIDER)
