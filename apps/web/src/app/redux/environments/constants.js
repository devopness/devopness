import { createAction } from 'app/helpers/redux'

const duckNamePrefix = 'ENVIRONMENTS'

// Redux Types
export const SET_ENVIRONMENTS = `${duckNamePrefix}/SET_ENVIRONMENTS`

// Redux Actions (format: { type, payload })
export const setEnvironments = createAction(SET_ENVIRONMENTS)
