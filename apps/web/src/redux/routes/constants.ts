import { createAction } from 'src/helpers/redux'

const duckNamePrefix = 'ROUTES'

// Redux Types
export const SET_PATH = `${duckNamePrefix}/SET_PATH`

// Redux Actions (format: { type, payload })
export const setPath = createAction(SET_PATH)
