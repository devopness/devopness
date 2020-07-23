import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'UI'

// Redux Types
export const SET_APP_DEPLOY_DIALOG = `${duckNamePrefix}/SET_APP_DEPLOY_DIALOG`
export const SET_DELETE_DIALOG = `${duckNamePrefix}/SET_DELETE_DIALOG`

// Redux Actions (format: { type, payload })
export const setAppDeployDialog = createAction(SET_APP_DEPLOY_DIALOG)
export const setDeleteDialog = createAction(SET_DELETE_DIALOG)
