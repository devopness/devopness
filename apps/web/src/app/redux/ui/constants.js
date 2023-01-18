import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'UI'

// Redux Types
export const SET_DELETE_DIALOG = `${duckNamePrefix}/SET_DELETE_DIALOG`

// Redux Actions (format: { type, payload })
export const setDeleteDialog = createAction(SET_DELETE_DIALOG)
