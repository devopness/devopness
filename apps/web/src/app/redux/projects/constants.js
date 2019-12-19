import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'PROJECTS'

// Redux Types
export const SELECT_PROJECT = `${duckNamePrefix}/SELECT_PROJECT`
export const CHANGE_CURRENT_PROJECT = `${duckNamePrefix}/CHANGE_CURRENT_PROJECT`
export const RESET_CURRENT_PROJECT = `${duckNamePrefix}/RESET_CURRENT_PROJECT`

export const FETCH_PROJECTS_LIST = `${duckNamePrefix}/FETCH_PROJECTS_LIST`
export const FETCH_PROJECTS_LIST_DONE = `${duckNamePrefix}/FETCH_PROJECTS_LIST_DONE`
export const UPSERT_PROJECT = `${duckNamePrefix}/UPSERT_PROJECT`
export const UPSERT_PROJECT_DONE = `${duckNamePrefix}/UPSERT_PROJECT_DONE`
export const FETCH_APPLICATIONS_LIST = `${duckNamePrefix}/FETCH_APPLICATIONS_LIST`
export const FETCH_APPLICATIONS_LIST_DONE = `${duckNamePrefix}/FETCH_APPLICATIONS_LIST_DONE`
export const UPSERT_APPLICATION = `${duckNamePrefix}/UPSERT_APPLICATION`
export const UPSERT_APPLICATION_DONE = `${duckNamePrefix}/UPSERT_APPLICATION_DONE`
export const RESET_PROJECTS = `${duckNamePrefix}/RESET_PROJECTS`

export const SET_ERRORS = `${duckNamePrefix}/SET_ERRORS`

// Redux Actions (format: { type, payload })
export const upsertProject = createAction(UPSERT_PROJECT)
export const upsertProjectDone = createAction(UPSERT_PROJECT_DONE)
export const changeCurrentProject = createAction(CHANGE_CURRENT_PROJECT)
export const resetCurrentProject = createAction(RESET_CURRENT_PROJECT)
export const selectProject = createAction(SELECT_PROJECT)
export const fetchProjectsList = createAction(FETCH_PROJECTS_LIST)
export const fetchProjectsListDone = createAction(FETCH_PROJECTS_LIST_DONE)
export const upsertApplication = createAction(UPSERT_APPLICATION)
export const upsertApplicationDone = createAction(UPSERT_APPLICATION_DONE)
export const fetchApplicationsList = createAction(FETCH_APPLICATIONS_LIST)
export const fetchApplicationsListDone = createAction(FETCH_APPLICATIONS_LIST_DONE)
export const setRequestErrors = createAction(SET_ERRORS)
export const resetProjects = createAction(RESET_PROJECTS)
