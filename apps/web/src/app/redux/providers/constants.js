import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROVIDERS'

// Redux Types
export const FETCH_PROVIDERS = `${duckNamePrefix}/FETCH_PROVIDERS`
export const FETCH_PROVIDERS_DONE = `${duckNamePrefix}/FETCH_PROVIDERS_DONE`
export const FETCH_PROVIDERS_ERROR = `${duckNamePrefix}/FETCH_PROVIDERS_ERROR`

// Redux Actions (format: { type, payload })
export const fetchProviders = createAction(FETCH_PROVIDERS)
export const fetchProvidersDone = createAction(FETCH_PROVIDERS_DONE)
export const fetchProvidersError = createAction(FETCH_PROVIDERS_ERROR)
