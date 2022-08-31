import * as constants from './constants'
import { CrumbProps } from 'src/components/BreadCrumbs'
import { NavigateOptionProps } from 'src/components/SubMenu/Navigate'
import { SubMenuButtonProps } from 'src/components/SubMenu'
import { CreateActionProps } from 'src/helpers/redux'

import { DeleteDialogProps } from 'src/utils/DeleteDialogUtils'

type BreadcrumbStyle = {
  borderColor: string
  backgroundColor: string
}

export interface BreadcrumbDataType {
  /**
   * Breadcrumbs settings
   */
  breadcrumbs: CrumbProps[]
  /**
   * Subcrumbs settings
   */
  subcrumbs: NavigateOptionProps[]
  /**
   * Button settings in the submenu
   */
  submenuButtons: SubMenuButtonProps[]
  /**
   * Dialog box setting to remove records
   */
  deleteDialog?: DeleteDialogProps
  /**
   * Breadcrumb style manually
   */
  breadcrumbsStyle: BreadcrumbStyle
}
export interface BreadcrumbStateType {
  regex: string
  meta: BreadcrumbDataType
  path: string
  isValidating: boolean
  isLoading: boolean
}

export const initialState: BreadcrumbStateType = {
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
