import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'BREADCRUMB'

// Redux Types
export const SET_BREADCRUMB = `${duckNamePrefix}/SET_BREADCRUMB`

export const setBreadcrumb = createAction(SET_BREADCRUMB)
