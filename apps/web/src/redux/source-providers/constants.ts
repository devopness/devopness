import { createAction } from '../../helpers/redux'

const duckNamePrefix = 'SOURCE_PROVIDER'

// Redux Types
export const FETCH_SOURCE_PROVIDERS = `${duckNamePrefix}/FETCH_SOURCE_PROVIDERS`
export const FETCH_SOURCE_PROVIDERS_DONE = `${duckNamePrefix}/FETCH_SOURCE_PROVIDERS_DONE`
export const FETCH_SOURCE_PROVIDERS_ERROR = `${duckNamePrefix}/FETCH_SOURCE_PROVIDERS_ERROR`

export const FETCH_SOURCE_PROVIDER_BY_ID = `${duckNamePrefix}/FETCH_SOURCE_PROVIDER_BY_ID`
export const FETCH_SOURCE_PROVIDER_BY_ID_DONE = `${duckNamePrefix}/FETCH_SOURCE_PROVIDER_BY_ID_DONE`
export const FETCH_SOURCE_PROVIDER_BY_ID_ERROR = `${duckNamePrefix}/FETCH_SOURCE_PROVIDER_BY_ID_ERROR`

export const DELETE_SOURCE_PROVIDER_BY_ID = `${duckNamePrefix}/DELETE_SOURCE_PROVIDER_BY_ID`
export const DELETE_SOURCE_PROVIDER_BY_ID_DONE = `${duckNamePrefix}/DELETE_SOURCE_PROVIDER_BY_ID_DONE`
export const DELETE_SOURCE_PROVIDER_BY_ID_ERROR = `${duckNamePrefix}/DELETE_SOURCE_PROVIDER_BY_ID_ERROR`

export const FETCH_SOURCE_PROVIDERS_LINKS = `${duckNamePrefix}/FETCH_SOURCE_PROVIDERS_LINKS`
export const FETCH_SOURCE_PROVIDERS_LINKS_DONE = `${duckNamePrefix}/FETCH_SOURCE_PROVIDERS_LINKS_DONE`
export const FETCH_SOURCE_PROVIDERS_LINKS_ERROR = `${duckNamePrefix}/FETCH_SOURCE_PROVIDERS_LINKS_ERROR`

export const ADD_SOCIAL_SOURCE_PROVIDER = `${duckNamePrefix}/ADD_SOCIAL_SOURCE_PROVIDER`
export const ADD_SOCIAL_SOURCE_PROVIDER_DONE = `${duckNamePrefix}/ADD_SOCIAL_SOURCE_PROVIDER_DONE`
export const ADD_SOCIAL_SOURCE_PROVIDER_ERROR = `${duckNamePrefix}/ADD_SOCIAL_SOURCE_PROVIDER_ERROR`

export const RESET_SOURCE_PROVIDERS_DATA = `${duckNamePrefix}/RESET_SOURCE_PROVIDERS_DATA`
export const RESET_SOURCE_PROVIDERS_ERROR = `${duckNamePrefix}/RESET_SOURCE_PROVIDERS_ERROR`
export const RESET_SOURCE_PROVIDERS_SUCCESS = `${duckNamePrefix}/RESET_SOURCE_PROVIDERS_SUCCESS`

export const RESET_OPENED_SOURCE_PROVIDER_DATA = `${duckNamePrefix}/RESET_OPENED_SOURCE_PROVIDER_DATA`
export const RESET_OPENED_SOURCE_PROVIDER_ERROR = `${duckNamePrefix}/RESET_OPENED_SOURCE_PROVIDER_ERROR`
export const RESET_OPENED_SOURCE_PROVIDER_SUCCESS = `${duckNamePrefix}/RESET_OPENED_SOURCE_PROVIDER_SUCCESS`

export const RESET_LINKS_DATA = `${duckNamePrefix}/RESET_LINKS_DATA`
export const RESET_LINKS_SUCCESS = `${duckNamePrefix}/RESET_LINKS_SUCCESS`
export const RESET_LINKS_ERROR = `${duckNamePrefix}/RESET_LINKS_ERROR`

export const SET_PROVIDERS = `${duckNamePrefix}/SET_PROVIDERS`
export const SELECT_PROVIDER = `${duckNamePrefix}/SELECT_PROVIDER`

// Redux Actions (format: { type, payload })
export const fetchProviders = createAction(FETCH_SOURCE_PROVIDERS)
export const fetchProvidersDone = createAction(FETCH_SOURCE_PROVIDERS_DONE)
export const fetchProvidersError = createAction(FETCH_SOURCE_PROVIDERS_ERROR)

export const fetchProviderById = createAction(FETCH_SOURCE_PROVIDER_BY_ID)
export const fetchProviderByIdDone = createAction(
  FETCH_SOURCE_PROVIDER_BY_ID_DONE,
)
export const fetchProviderByIdError = createAction(
  FETCH_SOURCE_PROVIDER_BY_ID_ERROR,
)

export const deleteProviderById = createAction(DELETE_SOURCE_PROVIDER_BY_ID)
export const deleteProviderByIdDone = createAction(
  DELETE_SOURCE_PROVIDER_BY_ID_DONE,
)
export const deleteProviderByIdError = createAction(
  DELETE_SOURCE_PROVIDER_BY_ID_ERROR,
)

export const fetchProviderLink = createAction(FETCH_SOURCE_PROVIDERS_LINKS)
export const fetchProviderLinkDone = createAction(
  FETCH_SOURCE_PROVIDERS_LINKS_DONE,
)
export const fetchProviderLinkError = createAction(
  FETCH_SOURCE_PROVIDERS_LINKS_ERROR,
)

export const addSourceProvider = createAction(ADD_SOCIAL_SOURCE_PROVIDER)
export const addSourceProviderDone = createAction(
  ADD_SOCIAL_SOURCE_PROVIDER_DONE,
)
export const addSourceProviderError = createAction(
  ADD_SOCIAL_SOURCE_PROVIDER_ERROR,
)

export const resetProvidersData = createAction(RESET_SOURCE_PROVIDERS_DATA)
export const resetProvidersError = createAction(RESET_SOURCE_PROVIDERS_ERROR)
export const resetProvidersSuccess = createAction(
  RESET_SOURCE_PROVIDERS_SUCCESS,
)

export const resetOpenedProviderData = createAction(
  RESET_OPENED_SOURCE_PROVIDER_DATA,
)
export const resetOpenedProviderError = createAction(
  RESET_OPENED_SOURCE_PROVIDER_ERROR,
)
export const resetOpenedProviderSuccess = createAction(
  RESET_OPENED_SOURCE_PROVIDER_SUCCESS,
)

export const resetLinksData = createAction(RESET_LINKS_DATA)
export const resetLinksSuccess = createAction(RESET_LINKS_SUCCESS)
export const resetLinksError = createAction(RESET_LINKS_ERROR)

export const setProviders = createAction(SET_PROVIDERS)
export const selectProvider = createAction(SELECT_PROVIDER)
