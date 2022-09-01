import { useSelector, useDispatch } from 'react-redux'

import * as breadcrumbCreators from './constants'
import reducer, { BreadcrumbStateType, initialState } from './reducer'
import { InitialStateRoot } from 'src/redux/type'

export { reducer, initialState }

export const useBreadcrumb = () => {
  const dispatch = useDispatch()
  const state = useSelector<InitialStateRoot, BreadcrumbStateType>(
    (state) => state.breadcrumb
  )

  return {
    setBreadcrumb: (data: Partial<BreadcrumbStateType>) => {
      return dispatch(breadcrumbCreators.setBreadcrumb(data))
    },
    setBreadcrumbLoading: (isLoading: boolean) => {
      return dispatch(breadcrumbCreators.setBreadcrumbLoading(isLoading))
    },
    setBreadcrumbError: (isError: boolean | Error) => {
      return dispatch(breadcrumbCreators.setBreadcrumbError(isError))
    },
    setBreadcrumbValidating: (isValidationg: boolean) => {
      return dispatch(breadcrumbCreators.setBreadcrumbValidating(isValidationg))
    },
    currentBreadcrumb: state,
  }
}
