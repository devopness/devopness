import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'STATIC'

// Redux Types
export const FETCH_STATIC_DATA = `${duckNamePrefix}/FETCH_STATIC_DATA`
export const FETCH_STATIC_DATA_SUCCESS = `${duckNamePrefix}/FETCH_STATIC_DATA_SUCCESS`
export const FETCH_STATIC_DATA_ERROR = `${duckNamePrefix}/FETCH_STATIC_DATA_ERROR`

export const fetchStaticData = createAction(FETCH_STATIC_DATA)
export const fetchStaticDataSuccess = createAction(FETCH_STATIC_DATA_SUCCESS)
export const fetchStaticDataError = createAction(FETCH_STATIC_DATA_ERROR)
