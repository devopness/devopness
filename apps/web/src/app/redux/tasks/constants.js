import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'TASKS'

// Redux Types
export const SET_TASKS = `${duckNamePrefix}/SET_TASKS`

export const FETCH_TASKS_BY_PROJECT_ID = `${duckNamePrefix}/FETCH_TASKS_BY_PROJECT_ID`
export const FETCH_TASKS_BY_PROJECT_ID_DONE = `${duckNamePrefix}/FETCH_TASKS_BY_PROJECT_ID_DONE`
export const FETCH_TASKS_BY_PROJECT_ID_ERROR = `${duckNamePrefix}/FETCH_TASKS_BY_PROJECT_ID_ERROR`

export const ADD_TASKS = `${duckNamePrefix}/ADD_TASKS`
export const ADD_TASKS_DONE = `${duckNamePrefix}/ADD_TASKS_DONE`
export const ADD_TASKS_ERROR = `${duckNamePrefix}/ADD_TASKS_ERROR`

export const DELETE_TASKS = `${duckNamePrefix}/DELETE_TASKS`
export const DELETE_TASKS_DONE = `${duckNamePrefix}/DELETE_TASKS_DONE`
export const DELETE_TASKS_ERROR = `${duckNamePrefix}/DELETE_TASKS_ERROR`

export const RESET_TASKS_ERROR = `${duckNamePrefix}/RESET_TASKS_ERROR`
export const RESET_TASKS_SUCCESS = `${duckNamePrefix}/RESET_TASKS_SUCCESS`

// Redux Actions (format: { type, payload })
export const setTasks = createAction(SET_TASKS)

export const fetchTasksByProjectId = createAction(FETCH_TASKS_BY_PROJECT_ID)
export const fetchTasksByProjectIdDone = createAction(FETCH_TASKS_BY_PROJECT_ID_DONE)
export const fetchTasksByProjectIdError = createAction(FETCH_TASKS_BY_PROJECT_ID_ERROR)

export const addTasks = createAction(ADD_TASKS)
export const addTasksDone = createAction(ADD_TASKS_DONE)
export const addTasksError = createAction(ADD_TASKS_ERROR)

export const deleteTasks = createAction(DELETE_TASKS)
export const deleteTasksDone = createAction(DELETE_TASKS_DONE)
export const deleteTasksError = createAction(DELETE_TASKS_ERROR)

export const resetTasksError = createAction(RESET_TASKS_ERROR)
export const resetTasksSuccess = createAction(RESET_TASKS_SUCCESS)
