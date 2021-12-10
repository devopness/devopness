import { useSelector, useDispatch } from 'react-redux'
import * as breadcrumbCreators from './constants'

import reducer, { initialState } from './reducer'

export {
  reducer,
  initialState,
}

export const useBreadcrumb = () => {
  const dispatch = useDispatch()
  const state = useSelector(state => state.breadcrumb)

  return { setBreadcrumb: (data) => {
    return dispatch(breadcrumbCreators.setBreadcrumb(data))
  },
  currentBreadcrumb: state
  }
}
