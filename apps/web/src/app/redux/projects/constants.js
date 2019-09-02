import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROJECTS'

// Redux Types
export const FETCH_PROJECTS_LIST = `${duckNamePrefix}/FETCH_PROJECTS_LIST`
export const SET_PROJECTS_LIST = `${duckNamePrefix}/SET_PROJECTS_LIST`
export const SET_ERRORS = `${duckNamePrefix}/SET_ERRORS`

// Redux Actions (format: { type, payload })
export const fetchProjectsList = createAction(FETCH_PROJECTS_LIST)
export const setProjectsList = createAction(SET_PROJECTS_LIST)
export const setRequestErrors = createAction(SET_ERRORS)
