import { createAction, CreateActionProps } from '../../helpers/redux'

const duckNamePrefix = 'APPLICATION_VARIABLE'

export const FETCH_APPLICATION_VARIABLE = `${duckNamePrefix}/FETCH_APPLICATION_VARIABLE`
export const FETCH_APPLICATION_VARIABLE_DONE = `${duckNamePrefix}/FETCH_APPLICATION_VARIABLE_DONE`
export const FETCH_APPLICATION_VARIABLE_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_VARIABLE_ERROR`

export const ADD_VARIABLE_APPLICATION = `${duckNamePrefix}/ADD_VARIABLE_APPLICATION`
export const ADD_VARIABLE_APPLICATION_DONE = `${duckNamePrefix}/ADD_VARIABLE_APPLICATION_DONE`
export const ADD_VARIABLE_APPLICATION_ERROR = `${duckNamePrefix}/ADD_VARIABLE_APPLICATION_ERROR`

export const RESET_APPLICATION_VARIABLE_ERROR = `${duckNamePrefix}/RESET_APPLICATION_VARIABLE_ERROR`
export const RESET_APPLICATION_VARIABLE_SUCCESS = `${duckNamePrefix}/RESET_APPLICATION_VARIABLE_SUCCESS`

export const DELETE_APPLICATION_VARIABLE = `${duckNamePrefix}/DELETE_APPLICATION_VARIABLE`
export const DELETE_APPLICATION_VARIABLE_DONE = `${duckNamePrefix}/DELETE_APPLICATION_VARIABLE_DONE`
export const DELETE_APPLICATION_VARIABLE_ERROR = `${duckNamePrefix}/DELETE_APPLICATION_VARIABLE_ERROR`

export const fetchApplicationVariables = createAction(FETCH_APPLICATION_VARIABLE)
export const fetchApplicationVariablesDone = createAction(FETCH_APPLICATION_VARIABLE_DONE)
export const fetchApplicationVariablesError = createAction(FETCH_APPLICATION_VARIABLE_ERROR)

export const addVariableToApplication = createAction(ADD_VARIABLE_APPLICATION)
export const addVariableToApplicationDone = createAction(ADD_VARIABLE_APPLICATION_DONE)
export const addVariableToApplicationError = createAction(ADD_VARIABLE_APPLICATION_ERROR)

export const resetApplicationVariablesDone = createAction(RESET_APPLICATION_VARIABLE_ERROR)
export const resetApplicationVariablesError = createAction(RESET_APPLICATION_VARIABLE_SUCCESS)

export const deleteApplicationVariables = createAction(DELETE_APPLICATION_VARIABLE)
export const deleteApplicationVariablesDone = createAction(DELETE_APPLICATION_VARIABLE_DONE)
export const deleteApplicationVariablesError = createAction(DELETE_APPLICATION_VARIABLE_ERROR)

export type Actions = CreateActionProps
