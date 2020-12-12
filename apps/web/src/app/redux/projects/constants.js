import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'PROJECTS'

// Redux Types
export const FETCH_PROJECTS = `${duckNamePrefix}/FETCH_PROJECTS`
export const FETCH_PROJECTS_DONE = `${duckNamePrefix}/FETCH_PROJECTS_DONE`
export const FETCH_PROJECTS_ERROR = `${duckNamePrefix}/FETCH_PROJECTS_ERROR`

export const FETCH_PROJECT = `${duckNamePrefix}/FETCH_PROJECT`
export const FETCH_PROJECT_DONE = `${duckNamePrefix}/FETCH_PROJECT_DONE`
export const FETCH_PROJECT_ERROR = `${duckNamePrefix}/FETCH_PROJECT_ERROR`

export const ADD_PROJECT = `${duckNamePrefix}/ADD_PROJECT`
export const ADD_PROJECT_DONE = `${duckNamePrefix}/ADD_PROJECT_DONE`
export const ADD_PROJECT_ERROR = `${duckNamePrefix}/ADD_PROJECT_ERROR`

export const UPDATE_PROJECT = `${duckNamePrefix}/UPDATE_PROJECT`
export const UPDATE_PROJECT_DONE = `${duckNamePrefix}/UPDATE_PROJECT_DONE`
export const UPDATE_PROJECT_ERROR = `${duckNamePrefix}/UPDATE_PROJECT_ERROR`

export const RESET_PROJECTS_DONE = `${duckNamePrefix}/RESET_PROJECTS_DONE`
export const RESET_PROJECTS_ERROR = `${duckNamePrefix}/RESET_PROJECTS_ERROR`
export const RESET_PROJECTS_DATA = `${duckNamePrefix}/RESET_PROJECTS_DATA`

export const CHANGE_OPENED_PROJECT_DATA = `${duckNamePrefix}/CHANGE_OPENED_PROJECT_DATA`

export const RESET_OPENED_PROJECT_DONE = `${duckNamePrefix}/RESET_OPENED_PROJECT_DONE`
export const RESET_OPENED_PROJECT_ERROR = `${duckNamePrefix}/RESET_OPENED_PROJECT_ERROR`
export const RESET_OPENED_PROJECT_DATA = `${duckNamePrefix}/RESET_OPENED_PROJECT_DATA`

// Redux Actions (format: { type, payload })
export const addProject = createAction(ADD_PROJECT)
export const addProjectDone = createAction(ADD_PROJECT_DONE)
export const addProjectError = createAction(ADD_PROJECT_ERROR)

export const updateProject = createAction(UPDATE_PROJECT)
export const updateProjectDone = createAction(UPDATE_PROJECT_DONE)
export const updateProjectError = createAction(UPDATE_PROJECT_ERROR)

export const fetchProjects = createAction(FETCH_PROJECTS)
export const fetchProjectsDone = createAction(FETCH_PROJECTS_DONE)
export const fetchProjectsError = createAction(FETCH_PROJECTS_ERROR)

export const fetchProject = createAction(FETCH_PROJECT)
export const fetchProjectDone = createAction(FETCH_PROJECT_DONE)
export const fetchProjectError = createAction(FETCH_PROJECT_ERROR)

export const resetProjects = createAction(RESET_PROJECTS_DATA)
export const resetProjectsDone = createAction(RESET_PROJECTS_DONE)
export const resetProjectsError = createAction(RESET_PROJECTS_ERROR)

export const changeCurrentProject = createAction(CHANGE_OPENED_PROJECT_DATA)

export const resetOpenedProject = createAction(RESET_OPENED_PROJECT_DATA)
export const resetOpenedProjectDone = createAction(RESET_OPENED_PROJECT_DONE)
export const resetOpenedProjectError = createAction(RESET_OPENED_PROJECT_ERROR)
