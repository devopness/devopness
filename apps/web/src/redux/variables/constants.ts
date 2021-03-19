import { createAction } from 'src/helpers/redux'

const duckNamePrefix = 'APPLICATION_VARIABLE'

export const FETCH_APPLICATION_VARIABLE = `${duckNamePrefix}/FETCH_APPLICATION_VARIABLE`
export const FETCH_APPLICATION_VARIABLE_DONE = `${duckNamePrefix}/FETCH_APPLICATION_VARIABLE_DONE`
export const FETCH_APPLICATION_VARIABLE_ERROR = `${duckNamePrefix}/FETCH_APPLICATION_VARIABLE_ERROR`

export const FETCH_VARIABLE = `${duckNamePrefix}/FETCH_VARIABLE`
export const FETCH_VARIABLE_DONE = `${duckNamePrefix}/FETCH_VARIABLE_DONE`
export const FETCH_VARIABLE_ERROR = `${duckNamePrefix}/FETCH_VARIABLE_ERROR`

export const ADD_VARIABLE_APPLICATION = `${duckNamePrefix}/ADD_VARIABLE_APPLICATION`
export const ADD_VARIABLE_APPLICATION_DONE = `${duckNamePrefix}/ADD_VARIABLE_APPLICATION_DONE`
export const ADD_VARIABLE_APPLICATION_ERROR = `${duckNamePrefix}/ADD_VARIABLE_APPLICATION_ERROR`

export const DELETE_APPLICATION_VARIABLE = `${duckNamePrefix}/DELETE_APPLICATION_VARIABLE`
export const DELETE_APPLICATION_VARIABLE_DONE = `${duckNamePrefix}/DELETE_APPLICATION_VARIABLE_DONE`
export const DELETE_APPLICATION_VARIABLE_ERROR = `${duckNamePrefix}/DELETE_APPLICATION_VARIABLE_ERROR`

export const UPDATE_APPLICATION_VARIABLE = `${duckNamePrefix}/UPDATE_APPLICATION_VARIABLE`
export const UPDATE_APPLICATION_VARIABLE_DONE = `${duckNamePrefix}/UPDATE_APPLICATION_VARIABLE_DONE`
export const UPDATE_APPLICATION_VARIABLE_ERROR = `${duckNamePrefix}/UPDATE_APPLICATION_VARIABLE_ERROR`

export const RESET_VARIABLES_ERROR = `${duckNamePrefix}/RESET_VARIABLES_ERROR`
export const RESET_VARIABLES_SUCCESS = `${duckNamePrefix}/RESET_VARIABLES_SUCCESS`
export const RESET_VARIABLES_DATA = `${duckNamePrefix}/RESET_VARIABLES_DATA`

export const RESET_OPENED_VARIABLE_ERROR = `${duckNamePrefix}/RESET_OPENED_VARIABLE_ERROR`
export const RESET_OPENED_VARIABLE_SUCCESS = `${duckNamePrefix}/RESET_OPENED_VARIABLE_SUCCESS`
export const RESET_OPENED_VARIABLE_DATA = `${duckNamePrefix}/RESET_OPENED_VARIABLE_DATA`

export const fetchApplicationVariables = createAction(FETCH_APPLICATION_VARIABLE)
export const fetchApplicationVariablesDone = createAction(FETCH_APPLICATION_VARIABLE_DONE)
export const fetchApplicationVariablesError = createAction(FETCH_APPLICATION_VARIABLE_ERROR)

export const fetchVariable = createAction(FETCH_VARIABLE)
export const fetchVariableDone = createAction(FETCH_VARIABLE_DONE)
export const fetchVariableError = createAction(FETCH_VARIABLE_ERROR)

export const addVariableToApplication = createAction(ADD_VARIABLE_APPLICATION)
export const addVariableToApplicationDone = createAction(ADD_VARIABLE_APPLICATION_DONE)
export const addVariableToApplicationError = createAction(ADD_VARIABLE_APPLICATION_ERROR)

export const deleteApplicationVariables = createAction(DELETE_APPLICATION_VARIABLE)
export const deleteApplicationVariablesDone = createAction(DELETE_APPLICATION_VARIABLE_DONE)
export const deleteApplicationVariablesError = createAction(DELETE_APPLICATION_VARIABLE_ERROR)

export const updateApplicationVariable = createAction(UPDATE_APPLICATION_VARIABLE)
export const updateApplicationVariableDone = createAction(UPDATE_APPLICATION_VARIABLE_DONE)
export const updateApplicationVariableError = createAction(UPDATE_APPLICATION_VARIABLE_ERROR)

export const resetVariableStateSuccess = createAction(RESET_VARIABLES_SUCCESS)
export const resetVariableStateError = createAction(RESET_VARIABLES_ERROR)
export const resetVariablesData = createAction(RESET_VARIABLES_DATA)

export const resetOpenedVariableError = createAction(RESET_OPENED_VARIABLE_ERROR)
export const resetOpenedVariableSuccess = createAction(RESET_OPENED_VARIABLE_SUCCESS)
export const resetOpenedVariableData = createAction(RESET_OPENED_VARIABLE_DATA)
