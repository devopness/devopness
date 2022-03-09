import { createAction } from '../../../helpers/redux'

const duckNamePrefix = 'BREADCRUMB'

// Redux Types
export const SET_BREADCRUMB = `${duckNamePrefix}/SET_BREADCRUMB`

export const SET_BREADCRUMB_LOADING = `${duckNamePrefix}/SET_BREADCRUMB_LOADING`
export const SET_BREADCRUMB_ERROR = `${duckNamePrefix}/SET_BREADCRUMB_ERROR`
export const SET_BREADCRUMB_VALIDATING = `${duckNamePrefix}/SET_BREADCRUMB_VALIDATING`

export const setBreadcrumb = createAction(SET_BREADCRUMB)
export const setBreadcrumbLoading = createAction(SET_BREADCRUMB_LOADING)
export const setBreadcrumbError = createAction(SET_BREADCRUMB_ERROR)
export const setBreadcrumbValidating = createAction(SET_BREADCRUMB_VALIDATING)
