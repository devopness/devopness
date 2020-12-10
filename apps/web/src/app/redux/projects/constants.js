import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'PROJECTS'

// Redux Types
export const CHANGE_CURRENT_PROJECT = `${duckNamePrefix}/CHANGE_CURRENT_PROJECT`
export const RESET_CURRENT_PROJECT = `${duckNamePrefix}/RESET_CURRENT_PROJECT`

export const FETCH_PROJECTS_LIST = `${duckNamePrefix}/FETCH_PROJECTS_LIST`
export const FETCH_PROJECTS_LIST_DONE = `${duckNamePrefix}/FETCH_PROJECTS_LIST_DONE`
export const FETCH_PROJECTS_LIST_ERROR = `${duckNamePrefix}/FETCH_PROJECTS_LIST_ERROR`

export const FETCH_PROJECT = `${duckNamePrefix}/FETCH_PROJECT`
export const FETCH_PROJECT_DONE = `${duckNamePrefix}/FETCH_PROJECT_DONE`
export const FETCH_PROJECT_ERROR = `${duckNamePrefix}/FETCH_PROJECT_ERROR`

export const ADD_PROJECT = `${duckNamePrefix}/ADD_PROJECT`
export const ADD_PROJECT_DONE = `${duckNamePrefix}/ADD_PROJECT_DONE`
export const ADD_PROJECT_ERROR = `${duckNamePrefix}/ADD_PROJECT_ERROR`

export const UPDATE_PROJECT = `${duckNamePrefix}/UPDATE_PROJECT`
export const UPDATE_PROJECT_DONE = `${duckNamePrefix}/UPDATE_PROJECT_DONE`
export const UPDATE_PROJECT_ERROR = `${duckNamePrefix}/UPDATE_PROJECT_ERROR`

export const RESET_PROJECTS = `${duckNamePrefix}/RESET_PROJECTS`

export const SET_SUCCESS = `${duckNamePrefix}/SET_SUCCESS`
export const SET_PROJECT_ERRORS = `${duckNamePrefix}/SET_PROJECT_ERRORS`
export const SET_PROJECT_LIST_ERRORS = `${duckNamePrefix}/SET_PROJECT_LIST_ERRORS`

export const RESET_PROJECTS_ERROR = `${duckNamePrefix}/RESET_PROJECTS_ERROR`

// Redux Actions (format: { type, payload })
export const addProject = createAction(ADD_PROJECT)
export const addProjectDone = createAction(ADD_PROJECT_DONE)
export const addProjectError = createAction(ADD_PROJECT_ERROR)

export const updateProject = createAction(UPDATE_PROJECT)
export const updateProjectDone = createAction(UPDATE_PROJECT_DONE)
export const updateProjectError = createAction(UPDATE_PROJECT_ERROR)

export const changeCurrentProject = createAction(CHANGE_CURRENT_PROJECT)

export const resetCurrentProject = createAction(RESET_CURRENT_PROJECT)

export const fetchProjectsList = createAction(FETCH_PROJECTS_LIST)
export const fetchProjectsListDone = createAction(FETCH_PROJECTS_LIST_DONE)
export const fetchProjectsListError = createAction(FETCH_PROJECTS_LIST_ERROR)

export const fetchProject = createAction(FETCH_PROJECT)
export const fetchProjectDone = createAction(FETCH_PROJECT_DONE)
export const fetchProjectError = createAction(FETCH_PROJECT_ERROR)

export const resetProjects = createAction(RESET_PROJECTS)
export const setRequestSuccess = createAction(SET_SUCCESS)
export const setProjectError = createAction(SET_PROJECT_ERRORS)
export const setProjectListErrors = createAction(SET_PROJECT_LIST_ERRORS)

export const resetProjectsError = createAction(RESET_PROJECTS_ERROR)
