import { createAction, CreateActionProps } from '../../app/helpers/redux'

const duckNamePrefix = 'SERVICES'

export const ADD_SERVICES_TO_PROJECT = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT`
export const ADD_SERVICES_TO_PROJECT_ERROR = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT_ERROR`
export const ADD_SERVICES_TO_PROJECT_DONE = `${duckNamePrefix}/ADD_SERVICES_TO_PROJECT_DONE`

export const RESET_SERVICES_DATA = `${duckNamePrefix}/RESET_SERVICES_DATA`

export const addServiceToProject = createAction(ADD_SERVICES_TO_PROJECT)
export const addServiceToProjectError = createAction(ADD_SERVICES_TO_PROJECT_ERROR)
export const addServiceToProjectDone = createAction(ADD_SERVICES_TO_PROJECT_DONE)

export const resetServicesData = createAction(RESET_SERVICES_DATA)

export type Actions = CreateActionProps
