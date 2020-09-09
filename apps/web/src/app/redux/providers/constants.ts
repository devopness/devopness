import { createAction, CreateActionProps } from '../../../app/helpers/redux'

const duckNamePrefix = 'PROVIDERS'

// Redux Types
export const FETCH_PROVIDERS = `${duckNamePrefix}/FETCH_PROVIDERS`
export const FETCH_PROVIDERS_DONE = `${duckNamePrefix}/FETCH_PROVIDERS_DONE`
export const FETCH_PROVIDERS_ERROR = `${duckNamePrefix}/FETCH_PROVIDERS_ERROR`

export const FETCH_PROVIDER_BY_ID = `${duckNamePrefix}/FETCH_PROVIDER_BY_ID`
export const FETCH_PROVIDER_BY_ID_DONE = `${duckNamePrefix}/FETCH_PROVIDER_BY_ID_DONE`
export const FETCH_PROVIDER_BY_ID_ERROR = `${duckNamePrefix}/FETCH_PROVIDER_BY_ID_ERROR`

export const DELETE_PROVIDER_BY_ID = `${duckNamePrefix}/DELETE_PROVIDER_BY_ID`
export const DELETE_PROVIDER_BY_ID_DONE = `${duckNamePrefix}/DELETE_PROVIDER_BY_ID_DONE`
export const DELETE_PROVIDER_BY_ID_ERROR = `${duckNamePrefix}/DELETE_PROVIDER_BY_ID_ERROR`

export const FETCH_PROVIDERS_LINKS = `${duckNamePrefix}/FETCH_PROVIDERS_LINKS`
export const FETCH_PROVIDERS_LINKS_DONE = `${duckNamePrefix}/FETCH_PROVIDERS_LINKS_DONE`
export const FETCH_PROVIDERS_LINKS_ERROR = `${duckNamePrefix}/FETCH_PROVIDERS_LINKS_ERROR`

export const ADD_SOCIAL_PROVIDER = `${duckNamePrefix}/ADD_SOCIAL_PROVIDER`
export const ADD_SOCIAL_PROVIDER_DONE = `${duckNamePrefix}/ADD_SOCIAL_PROVIDER_DONE`
export const ADD_SOCIAL_PROVIDER_ERROR = `${duckNamePrefix}/ADD_SOCIAL_PROVIDER_ERROR`

export const RESET_PROVIDER_DATA = `${duckNamePrefix}/RESET_PROVIDER_DATA`

export const RESET_PROVIDER_ERROR = `${duckNamePrefix}/RESET_PROVIDER_ERROR`
export const RESET_PROVIDER_SUCCESS = `${duckNamePrefix}/RESET_PROVIDER_SUCCESS`

export const RESET_LINK_SUCCESS = `${duckNamePrefix}/RESET_LINK_SUCCESS`
export const RESET_LINK_ERROR = `${duckNamePrefix}/RESET_LINK_SUCCESS`

export const SET_PROVIDERS = `${duckNamePrefix}/SET_PROVIDERS`
export const SELECT_PROVIDER = `${duckNamePrefix}/SELECT_PROVIDER`
export const RESET_OPENED_PROVIDER = `${duckNamePrefix}/RESET_OPENED_PROVIDER`

// Redux Actions (format: { type, payload })
export const fetchProviders = createAction(FETCH_PROVIDERS)
export const fetchProvidersDone = createAction(FETCH_PROVIDERS_DONE)
export const fetchProvidersError = createAction(FETCH_PROVIDERS_ERROR)

export const fetchProviderById = createAction(FETCH_PROVIDER_BY_ID)
export const fetchProviderByIdDone = createAction(FETCH_PROVIDER_BY_ID_DONE)
export const fetchProviderByIdError = createAction(FETCH_PROVIDER_BY_ID_ERROR)

export const deleteProviderById = createAction(DELETE_PROVIDER_BY_ID)
export const deleteProviderByIdDone = createAction(DELETE_PROVIDER_BY_ID_DONE)
export const deleteProviderByIdError = createAction(DELETE_PROVIDER_BY_ID_ERROR)

export const fetchProviderLink = createAction(FETCH_PROVIDERS_LINKS)
export const fetchProviderLinkDone = createAction(FETCH_PROVIDERS_LINKS_DONE)
export const fetchProviderLinkError = createAction(FETCH_PROVIDERS_LINKS_ERROR)

export const addSourceProvider = createAction(ADD_SOCIAL_PROVIDER)
export const addSourceProviderDone = createAction(ADD_SOCIAL_PROVIDER_DONE)
export const addSourceProviderError = createAction(ADD_SOCIAL_PROVIDER_ERROR)

export const resetProviderData = createAction(RESET_PROVIDER_DATA)

export const resetProviderError = createAction(RESET_PROVIDER_ERROR)
export const resetProviderSuccess = createAction(RESET_PROVIDER_SUCCESS)

export const resetLinkSuccess = createAction(RESET_LINK_SUCCESS)
export const resetLinkError = createAction(RESET_LINK_ERROR)

export const setProviders = createAction(SET_PROVIDERS)
export const selectProvider = createAction(SELECT_PROVIDER)
export const resetOpenedProvider = createAction(RESET_OPENED_PROVIDER)

export type Actions = CreateActionProps
