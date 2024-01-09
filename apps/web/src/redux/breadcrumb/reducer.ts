import * as constants from './constants'
import type { CreateActionProps } from 'src/helpers/redux'
import type { Route } from 'src/hooks/breadcrumb'

type BreadcrumbDataType = Omit<Route['meta'], 'placeholder'>

interface BreadcrumbStateType {
  regex: string
  meta: BreadcrumbDataType
  path: string
  isValidating: boolean
  isLoading: boolean
}

const initialState: BreadcrumbStateType = {
  isLoading: false,
  isValidating: false,
  regex: '',
  path: '',
  meta: {
    breadcrumbs: [],
    subcrumbs: [],
    submenuButtons: [],
    breadcrumbsStyle: {
      borderColor: '#dfe6ff',
      backgroundColor: '#FFF',
    },
  },
}

export type { BreadcrumbDataType, BreadcrumbStateType }
export { initialState }
export default (state = initialState, action: CreateActionProps) => {
  switch (action.type) {
    case constants.SET_BREADCRUMB:
      return { ...state, ...action.payload }
    case constants.SET_BREADCRUMB_LOADING:
      return { ...state, isLoading: action.payload }
    case constants.SET_BREADCRUMB_ERROR:
      return { ...state, isError: action.payload }
    case constants.SET_BREADCRUMB_VALIDATING:
      return { ...state, isValidating: action.payload }
    default:
      return state
  }
}
