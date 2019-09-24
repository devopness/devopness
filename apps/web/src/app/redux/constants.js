import { createAction } from 'app/helpers/redux'

// Redux Types
export const RESET_STATE = 'RESET_STATE'

// Redux Actions (format: { type, payload })
export const resetState = createAction(RESET_STATE)
